import type {
  ApiParamMode,
  IApiBodyContext,
  IApiBodyParam,
  IApiGroup,
  IApiParamGroups,
  ICreateApiBodyOptions,
  IInterface,
  IParams,
  IParsered,
  IRenderedApiParams,
} from '../types'

import path from 'node:path'
import { handleDescription, handleEnum, isExistInterface, sortByName, typeIsInterface, upperCaseFirstLetter, writeAndPrettify } from '../utils'

/** api 写入 */
export async function writeApi(
  apiGroup: IApiGroup[],
  allInterfaces: IInterface[],
  config: Pick<IParsered, 'outputDir' | 'apiBody' | 'httpTpl'>,
) {
  const { outputDir, apiBody, httpTpl } = config
  const files: string[] = []
  for (const item of apiGroup) {
    const tplStr = `${httpTpl || ''}`
    let apiStr = ''
    let fileUsedInterface: string[] = [] // 当前文件用到的 interface

    sortByName(item.apis, 'name').forEach((api) => {
      const { name, url, originUrl, method, summary, parameters, outputInterface, outputType, requestContentType } = api
      /** 是否是无效的 interface */
      let isInvalidInterface = false

      // interface 存在
      if (typeIsInterface(outputInterface)) {
        isExistInterface(outputInterface, allInterfaces)
          ? fileUsedInterface.push(outputInterface)
          : (isInvalidInterface = true)
      }
      // 入参需要引入的interface
      ;(parameters || []).forEach(
        item =>
          typeIsInterface(item.type)
          && isExistInterface(item.type, allInterfaces)
          && fileUsedInterface.push(item.type),
      )

      const paramGroups = buildParamGroups(parameters)
      const apiBodyStr = apiBody(createApiBodyContext({
        name,
        url,
        originUrl,
        method,
        summary,
        parameters: sortByName([...(parameters || [])], 'name'),
        outputInterface: isInvalidInterface || !outputInterface ? 'unknown' : outputInterface, // 出参不存在，处理成 unknown
        outputType,
        paramGroups,
        requestContentType,
      }))
      apiStr += `${apiBodyStr}\n`
    })

    // interface 引入
    let importStr = ''
    fileUsedInterface = sortByName([...new Set(fileUsedInterface)])
    if (fileUsedInterface.length) {
      const lineBreak = fileUsedInterface.length > 2 ? '\n' : ''
      importStr += `import type {${lineBreak}`
      fileUsedInterface.forEach((item, index) => {
        importStr += index === 0 ? `${item}` : `,${lineBreak}${item}`
      })
      importStr += `${lineBreak}} from './_interfaces.ts'`
    }
    const targetFile = path.join(outputDir, `${item.fileName}.ts`)
    await writeAndPrettify({ targetFile, content: `${tplStr}\n${importStr}\n${apiStr}` })
    files.push(targetFile)
  }
  return files
}

/** 按参数位置分组并判定拼装模式（各组按 name 排序，header / cookie 不参与默认签名） */
export function buildParamGroups(parameters: IParams[]): IApiParamGroups {
  const sorted = dedupeParamNames(sortByName([...(parameters || [])], 'name'))
  const header = sorted.filter(p => p.in === 'header')
  const cookie = sorted.filter(p => p.in === 'cookie')
  const all = sorted.filter(p => p.in !== 'header' && p.in !== 'cookie')
  const path = all.filter(p => p.in === 'path')
  const query = all.filter(p => p.in === 'query')
  const body = all.filter(p => p.in === 'body')
  const formData = all.filter(p => p.in === 'formData')

  let mode: ApiParamMode
  if (!all.length) {
    mode = 'empty'
  }
  else if (all.length === 1 && all[0].in === 'body') {
    mode = 'single-body'
  }
  else if (all.every(p => p.in === 'path')) {
    mode = 'all-path'
  }
  else if (all.every(p => p.in === 'query' || p.in === 'body' || p.in === 'formData')) {
    mode = 'query-body'
  }
  else if (path.length && all.filter(p => p.in !== 'path').every(p => p.in === 'query' || p.in === 'body' || p.in === 'formData')) {
    mode = 'mixed'
  }
  else {
    mode = 'raw'
  }

  return { mode, all, header, cookie, path, query, body, formData }
}

/** 同名参数跨位置出现时，path 保留原名（URL 模板依赖它），其余位置追加位置后缀避免重复声明 */
function dedupeParamNames(sorted: IParams[]): IParams[] {
  const used = new Set<string>()
  const pathParams = sorted.filter(p => p.in === 'path')
  const otherParams = sorted.filter(p => p.in !== 'path')
  return sortByName([...pathParams, ...otherParams].map((param) => {
    if (!used.has(param.name)) {
      used.add(param.name)
      return param
    }
    const suffix = upperCaseFirstLetter(param.in || 'param')
    let name = `${param.name}${suffix}`
    let index = 2
    while (used.has(name))
      name = `${param.name}${suffix}${index++}`
    used.add(name)
    return { ...param, name }
  }), 'name')
}

/** 将结构化参数分组渲染为默认 apiBody 所需的代码片段 */
export function renderApiParams(paramGroups: IApiParamGroups, url: string): IRenderedApiParams {
  const { mode, all } = paramGroups
  const p1Str = getP1Str(all)
  let signature = ''
  let requestData = ''
  let pathVars = ''

  switch (mode) {
    case 'single-body': {
      const onlyBody = all[0]
      signature = `data:${onlyBody.type}${onlyBody.isArray ? '[]' : ''}`
      requestData = 'data'
      break
    }
    case 'all-path': {
      signature = `data:{${p1Str}}`
      pathVars = `const {${all.map(p => p.name).join(',')}} =data`
      break
    }
    case 'query-body': {
      signature = `data:{${p1Str}}`
      requestData = 'data'
      break
    }
    case 'mixed': {
      const notInPath = all.filter(p => p.in !== 'path')
      signature = `data:{${p1Str}}`
      // 除去 in path 的参数外，只有一个 in body 的参数且是 interface 时，直接传该对象
      if (notInPath.length === 1 && notInPath[0].in === 'body' && typeIsInterface(notInPath[0].type)) {
        requestData = notInPath[0].name
      }
      else {
        requestData = ` {${notInPath.map(p => p.name === p.originName ? p.name : `${JSON.stringify(p.originName)}:${p.name}`).join(',')}} `
      }
      pathVars = `const {${all.map(p => p.name).join(',')}} =data`
      break
    }
    case 'raw': {
      signature = 'data?:unknown'
      requestData = 'data'
      break
    }
    default:
      break
  }

  const urlLiteral = url.includes('${')
    ? `\`${url.replace(/`/g, '\\`')}\``
    : `'${url.replace(/'/g, '\\\'')}'`

  return { signature, requestData, pathVars, urlLiteral }
}

const DEFAULT_CONFIG_PARAM = { name: 'config', type: 'any' }

/** 基于接口数据构建 createApiBody / apiBody 回调可用的结构化上下文 */
export function createApiBodyContext(
  data: IApiBodyParam,
  options: Pick<ICreateApiBodyOptions, 'configParam' | 'withContentTypeHeader'> = {},
): IApiBodyContext {
  const { configParam = DEFAULT_CONFIG_PARAM, withContentTypeHeader = false } = options
  const rendered = renderApiParams(data.paramGroups, data.url)
  const returnType = `${data.outputInterface || 'unknown'}${data.outputType === 'array' ? '[]' : ''}`
  // 第三参需透传给用户的请求封装（如 AxiosRequestConfig）并支持展开，默认 any 作为透传位
  const configParamStr = configParam ? `${configParam.name}?: ${configParam.type}` : ''
  const hasContentTypeHeader = withContentTypeHeader && data.requestContentType === 'multipart/form-data'
  const contentType = JSON.stringify(data.requestContentType)
  const configArg = hasContentTypeHeader
    ? (configParam
        ? `{ ...${configParam.name}, headers: { 'Content-Type': ${contentType}, ...${configParam.name}?.headers } }`
        : `{ headers: { 'Content-Type': ${contentType} } }`)
    : (configParam ? configParam.name : '')
  return { ...data, returnType, rendered, configParam: configParamStr, configArg }
}

function defaultRenderSignature({ rendered }: IApiBodyContext) {
  return rendered.signature
}
function defaultRenderReturnType({ returnType }: IApiBodyContext) {
  return `: Promise<${returnType}>`
}
function defaultRenderCall({ method, rendered, configArg }: IApiBodyContext) {
  const dataArg = rendered.requestData || (configArg ? 'undefined' : '')
  return `request.${method}(${[rendered.urlLiteral, dataArg, configArg].filter(Boolean).join(', ')})`
}

/** 创建 apiBody 生成函数：默认 request.<method>(url, data, config)，可按三个槽位定制 */
export function createApiBody(options: ICreateApiBodyOptions = {}) {
  const {
    configParam,
    withContentTypeHeader = false,
    renderSignature = defaultRenderSignature,
    renderReturnType = defaultRenderReturnType,
    renderCall = defaultRenderCall,
  } = options
  return (data: IApiBodyParam) => {
    const ctx = createApiBodyContext(data, { configParam, withContentTypeHeader })
    const dataParams = renderSignature(ctx)
    const params = [dataParams, ctx.configParam].filter(Boolean).join(', ')
    return `
      /** ${ctx.summary || '无注释'} */
      export function ${ctx.name}(${params})${renderReturnType(ctx)} {
        ${ctx.rendered.pathVars}
        return ${renderCall(ctx)}
      }`
  }
}

/** 默认 apiBody 实现（使用 request 作为请求客户端） */
export const defaultApiBody = createApiBody()

function getP1Str(avaliableParam: IParams[]) {
  return avaliableParam.reduce((pre, cur) => {
    let desc = handleDescription(cur.description)
    desc = desc && desc !== cur.name.trim() ? `\n// ${desc}\n` : '' // 有注释且和名字不一样
    const curType = cur?.enums?.length ? handleEnum(cur.enums) : cur.type
    return `${pre}${desc}${cur.name}?:${curType}${cur.isArray ? '[]' : ''},`
  }, '')
}
