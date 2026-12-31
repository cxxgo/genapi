import { createApiBody, defineConfig } from '../index'
import type { IApiBodyContext, UserConfig } from '../index'

const stubRequestTpl = 'const myRequest: any = () => {}'

const customHttpTpl = `
type CustomRequestConfig = { headers?: Record<string, string> }
${stubRequestTpl}
`

const useFetchHttpTpl = `
type MaybeRef<T> = T | { value: T }
type UseFetchOptions = { immediate?: boolean }
const useGet = <T>(_url: string, _data?: unknown, _options?: UseFetchOptions): Promise<T> => Promise.resolve({} as T)
const usePost = <T>(_url: string, _data?: unknown, _options?: UseFetchOptions): Promise<T> => Promise.resolve({} as T)
const usePut = <T>(_url: string, _data?: unknown, _options?: UseFetchOptions): Promise<T> => Promise.resolve({} as T)
const useDelete = <T>(_url: string, _data?: unknown, _options?: UseFetchOptions): Promise<T> => Promise.resolve({} as T)
const usePatch = <T>(_url: string, _data?: unknown, _options?: UseFetchOptions): Promise<T> => Promise.resolve({} as T)
const useHead = <T>(_url: string, _data?: unknown, _options?: UseFetchOptions): Promise<T> => Promise.resolve({} as T)
const useOptions = <T>(_url: string, _data?: unknown, _options?: UseFetchOptions): Promise<T> => Promise.resolve({} as T)
const useTrace = <T>(_url: string, _data?: unknown, _options?: UseFetchOptions): Promise<T> => Promise.resolve({} as T)
`

/** 只替换默认 renderCall 的请求对象 */
function myRequestCall({ method, rendered, configArg }: IApiBodyContext) {
  const dataArg = rendered.requestData || (configArg ? 'undefined' : '')
  return `myRequest.${method}(${[rendered.urlLiteral, dataArg, configArg].filter(Boolean).join(', ')})`
}

/** axios 风格：具名 config 类型 + paramGroups.header / originName 还原 HTTP 头名 */
const axiosApiBody = createApiBody({
  configParam: { name: 'config', type: 'CustomRequestConfig' },
  renderCall: ({ method, rendered, configArg, paramGroups, requestContentType }) => {
    const headerEntries = [
      ...(requestContentType ? [`'Content-Type': ${JSON.stringify(requestContentType)}`] : []),
      ...paramGroups.header.map(p => `${JSON.stringify(p.originName)}: ${configArg}?.headers?.[${JSON.stringify(p.name)}]`),
    ]
    const headers = headerEntries.length
      ? `{ ...${configArg}, headers: { ${headerEntries.join(', ')}, ...${configArg}?.headers } }`
      : configArg
    const dataArg = rendered.requestData || (headers ? 'undefined' : '')
    return `myRequest.${method}(${[rendered.urlLiteral, dataArg, headers].filter(Boolean).join(', ')})`
  },
})

/** 纯手写 apiBody：直接拼装完整函数模板，不调用 createApiBody（useFetch 风格） */
function handwrittenApiBody({ name, summary, method, rendered, returnType, paramGroups }: IApiBodyContext) {
  const callee = `use${method[0].toUpperCase()}${method.slice(1)}`
  const url = `\`${rendered.urlLiteral.replace(/^['`]|['`]$/g, '')}\``
  const signature = paramGroups.mode === 'single-body'
    ? rendered.signature.replace(/^data:\s*(.+)$/, 'data?: MaybeRef<$1>')
    : rendered.signature
  const params = [signature, 'useFetchOptions?: UseFetchOptions'].filter(Boolean).join(', ')
  return `
    /** ${summary || '无注释'} */
    export function ${name}(${params}) {
      ${rendered.pathVars}
      return ${callee}<${returnType}>(${url}, ${rendered.requestData || 'undefined'}, useFetchOptions)
    }`
}

type ComboStation = Pick<
  UserConfig['apiList'][number],
  'exclude' | 'include' | 'fileName' | 'apiName' | 'pathRewrite' | 'typeMap' | 'apiBody' | 'httpTpl'
> & { dirName: string }

/** 每种配置组合都会分别用 swagger2 与 openapi3 生成一份对照输出 */
const combos: ComboStation[] = [
  // 1. 默认 apiBody：request.<method>(url, data, config)（保留默认 fileName）
  { dirName: '1-default' },
  // 4. 不暴露第三参 + 自定义请求对象
  {
    dirName: '4-no-config-my-request',
    fileName: 'index',
    httpTpl: stubRequestTpl,
    apiBody: createApiBody({ configParam: false, renderCall: myRequestCall }),
  },
  // 5. axios 风格三槽位：具名 config 类型 + header / originName
  {
    dirName: '5-custom-api-body',
    fileName: 'index',
    httpTpl: customHttpTpl,
    apiBody: axiosApiBody,
  },
  // 6. 纯手写 apiBody：直接拼函数模板（useFetch 风格，不调用 createApiBody）
  {
    dirName: '6-use-fetch',
    fileName: 'index',
    httpTpl: useFetchHttpTpl,
    apiBody: handwrittenApiBody,
  },
  // 7. exclude + include + fileName + apiName + pathRewrite + typeMap 组合
  {
    dirName: '7-full-options',
    fileName: 'index',
    exclude: [/^\/api\/sample\/output-(string|number|boolean|int64|empty)$/, /^\/api\/sample\/special-comment$/],
    include: [/^\/api\/sample\//, /^\/api\/users\//],
    apiName: ({ defaultApiName }) => `api${defaultApiName[0].toUpperCase()}${defaultApiName.slice(1)}`,
    pathRewrite: ({ url }) => `/prefix${url}`,
    typeMap: { int64: 'number', int32: 'string' },
  },
]

const docs = {
  swagger2: './__test__/json/swagger2.json',
  openapi3: './__test__/json/openapi3.json',
}

export default defineConfig(() => {
  return {
    httpTpl: 'const request:any=()=>{}',
    apiList: [
      ...combos.flatMap(({ dirName, ...options }) => (Object.keys(docs) as Array<keyof typeof docs>).map((docKey) => {
        const station: UserConfig['apiList'][number] = {
          docUrl: docs[docKey],
          outputDir: `./__test__/output/${dirName}/${docKey}`,
          gen: true,
          ...options,
        }
        return station
      })),
      { docUrl: './__test__/json/openapi3.yaml', outputDir: './__test__/output/8-yaml/openapi31', gen: true },
    ],
    mock: {
      port: 8088,
      /** 自定义 mock 生成规则 */
      fieldRules: {
        'code': 200,
        'size': '20',
        'created': '@datetime',
        'total': () => {
          return +(this as any)?.size * 10 || 100
        },
        '/url/': '@url',
        '/ApplyType|applyType/': /FORWARD|REPLY|/,
      },
    },
    // formatter: ({ filePaths }) => `eslint --fix ${filePaths.map(filePath => `"${filePath}"`).join(' ')}`,
  }
})
