import type { IApiModel, IApiStation, IInterface, IParams } from '../types'
import {
  getApiName,
  getFileName,
  getUrl,
  handleDescription,
  handleWeirdName,
  isExistInterface,
  typeIsInterface,
} from '../utils'
import { resolveTypeExpr } from '../utils/typeExpr'
import { getSchemaRefName, selectContent } from './normalize/ref'
import { SchemaResolver } from './normalize/schema'

const HTTP_METHODS = ['get', 'post', 'put', 'delete', 'patch', 'head', 'options', 'trace']

type TypeMap = Record<string, string>

/** 生成 api 数据模型（统一基于 OpenAPI 3 结构） */
export function handleApiModel(
  doc: any,
  allInterfaces: IInterface[],
  {
    exclude,
    include,
    fileName,
    apiName,
    pathRewrite,
    typeMap,
  }: Pick<IApiStation, 'exclude' | 'include' | 'fileName' | 'apiName' | 'pathRewrite' | 'typeMap'>,
) {
  const paths: Record<string, any> = doc?.paths || {}
  const resolver = new SchemaResolver(doc, typeMap)
  const validNames = new Set(allInterfaces.map(item => item.name))
  const apis: IApiModel[] = []
  for (const key in paths) {
    const _needGen = needGen({ exclude, include, apiPath: key })
    if (_needGen) {
      const objs = paths[key] || {}
      const methods = HTTP_METHODS.filter(method => objs[method] || objs[method.toUpperCase()])
      methods.forEach((methodKey) => {
        const obj = objs[methodKey] || objs[methodKey.toUpperCase()]
        const method = methodKey.toLowerCase()
        const theUrl = getUrl(key)
        const url = pathRewrite ? pathRewrite({ url: theUrl }) : theUrl // 经用户 pathRewrite() 函数处理过后的 url
        const defaultApiName = getApiName(theUrl, method) // 内置生成的接口名称，统一拼接 method
        // 优先使用用户传入的 apiName 生成规则
        const name = apiName ? apiName({ url, originUrl: theUrl, method, defaultApiName }) : defaultApiName
        const theFileName = getFileName({ url, originUrl: theUrl, userFileName: fileName })
        const summary = handleDescription(obj.summary) // 接口注释
        const pathLevelParameters = Array.isArray(objs.parameters) ? objs.parameters : []
        const parameters = getParameters(mergeParameters(pathLevelParameters, obj.parameters), allInterfaces, typeMap, resolver, validNames) // 入参
        const requestBodyInfo = getRequestBodyParams(obj.requestBody, obj, allInterfaces, typeMap, resolver, validNames) // requestBody 入参
        const allParameters = [...parameters, ...requestBodyInfo.params]
        const resScheme = getResponseSchema(obj.responses) // 出参模型
        const requestContentType = obj['x-genapi-consumes']?.[0] || requestBodyInfo.contentType || obj.consumes?.[0]

        let outputInterface = '' // 出参 interface
        let outputType: 'object' | 'array' = 'object' // 出参类型
        if (resScheme) {
          const resolved = resolver.resolve(resScheme)
          const type = resolveTypeExpr(resolved.type, validNames)
          outputType = resolved.isArray ? 'array' : 'object'
          outputInterface = type
        }
        apis.push({
          name,
          url,
          originUrl: theUrl,
          method,
          summary,
          parameters: allParameters,
          outputInterface: outputInterface || 'any',
          outputType,
          fileName: theFileName,
          requestContentType,
        })
      })
    }
  }
  return apis
}

/** 按 (name, in) 合并 path 级与 operation 级参数，操作级覆盖路径级 */
function mergeParameters(pathLevel: any[], operationLevel: any[]): any[] {
  const result = [...(Array.isArray(pathLevel) ? pathLevel : [])]
  const indexMap = new Map<string, number>()
  result.forEach((item, index) => {
    if (item && typeof item === 'object')
      indexMap.set(`${item.name}|${item.in}`, index)
  })
  ;(Array.isArray(operationLevel) ? operationLevel : []).forEach((item) => {
    if (!item || typeof item !== 'object')
      return
    const key = `${item.name}|${item.in}`
    if (indexMap.has(key)) {
      result[indexMap.get(key)!] = item
    }
    else {
      indexMap.set(key, result.length)
      result.push(item)
    }
  })
  return result
}

/** 从 responses 中取出成功响应的 schema（优先 200，其次 2xx/2XX，再兜底 default） */
function getResponseSchema(responses: any) {
  if (!responses || typeof responses !== 'object')
    return null
  const code = responses['200']
    ? '200'
    : Object.keys(responses).find(key => /^2(\d\d|xx)$/i.test(key)) || (responses.default ? 'default' : null)
  const resp = code ? responses[code] : null
  if (!resp)
    return null
  const picked = selectContent(resp.content)
  return picked ? (picked.media?.schema || null) : (resp.schema || null)
}

/** 处理 requestBody.content，转成与现有模型一致的入参 */
function getRequestBodyParams(
  requestBody: any,
  operation: any,
  allInterfaces: IInterface[],
  typeMap: TypeMap | undefined,
  resolver: SchemaResolver,
  validNames: Set<string>,
) {
  if (!requestBody || typeof requestBody !== 'object')
    return { params: [] as IParams[], contentType: undefined as string | undefined }
  const picked = selectContent(requestBody.content)
  if (!picked)
    return { params: [] as IParams[], contentType: undefined as string | undefined }
  const { mediaType, media } = picked
  const schema = media?.schema || {}
  const isForm = mediaType === 'multipart/form-data' || mediaType === 'application/x-www-form-urlencoded'
  const rawParams = isForm && schema.properties && !getSchemaRefName(schema)
    ? Object.keys(schema.properties).map((name) => {
        const prop = schema.properties[name]
        return { name, in: 'formData', schema: prop, description: prop?.description }
      })
    : [{
        name: operation?.['x-genapi-bodyName'] || 'req',
        in: 'body',
        schema,
        description: requestBody.description || operation?.['x-genapi-bodyDesc'] || schema.description,
      }]
  return {
    params: getParameters(rawParams, allInterfaces, typeMap, resolver, validNames),
    contentType: mediaType,
  }
}

/** 判断某个接口是否需要生成 */
function needGen({ exclude, include, apiPath }: {
  exclude?: IApiStation['exclude']
  include?: IApiStation['include']
  apiPath: string
}) {
  const excludeArr = exclude ? (Array.isArray(exclude) ? exclude : [exclude]) : []
  const includeArr = include ? (Array.isArray(include) ? include : [include]) : []
  const hasExclude = excludeArr.length > 0
  const hasInclude = includeArr.length > 0
  if (!hasExclude && !hasInclude)
    return true

  const isExclude = matchExp(excludeArr, apiPath) // 该 api 不需要生成
  const isInclude = matchExp(includeArr, apiPath) // 该 api 需要生成

  // 只配置了 include 没配置 exclude
  if (hasInclude && !hasExclude)
    return isInclude
  // 只配置了 exclude 没配置 include
  else if (hasExclude && !hasInclude)
    return !isExclude
  // exclude 和 include 都配置了
  else
    return !isExclude && isInclude
}

function matchExp(expArr: any[], apiPath: string) {
  return expArr.some((exp) => {
    const expIsReg = exp && Object.prototype.toString.call(exp) === '[object RegExp]'
    const expIsString = exp && Object.prototype.toString.call(exp) === '[object String]'
    // 字符串全等或正则匹配
    return (expIsReg && exp.test(apiPath)) || (expIsString && exp === apiPath)
  })
}

/** 处理入参（OpenAPI 3 的参数结构，以及兼容 schema 形式参数） */
function getParameters(
  parameters: any[],
  allInterfaces: IInterface[],
  customerTypeMap: TypeMap | undefined,
  resolver: SchemaResolver,
  validNames: Set<string>,
): IParams[] {
  if (parameters && parameters.length) {
    return parameters.map((item) => {
      const schema = item.schema || selectContent(item.content)?.media?.schema || item
      const resolved = resolver.resolve(schema)
      let type = resolveTypeExpr(resolved.type, validNames)
      // 是 interface ，但是不存在于 interfaces.ts 中
      if (typeIsInterface(type) && !isExistInterface(type, allInterfaces))
        type = 'any'
      const enums = schema.enum && Array.isArray(schema.enum)
        ? schema.enum
        : (item.enum && Array.isArray(item.enum) ? item.enum : resolved.enums)
      return {
        name: handleWeirdName(item.name),
        originName: item.name,
        description: item.description || schema.description || '', // 注释
        in: item.in, // 可能值： body ,header, query, path, formData...
        isArray: resolved.isArray,
        type: type || 'any',
        enums,
      }
    })
  }
  return []
}
