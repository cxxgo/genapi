export interface UserConfig {
  /** 接口列表 */
  apiList: IApiStation[]
  /** 文件头部引入内容 */
  httpTpl?: string
  /** api 结构，不配置时使用内置默认实现 defaultApiBody */
  apiBody?: (data: IApiBodyContext) => string
  /** 自定义接口所属文件名称 */
  fileName?: string | ((data: FileNameFnParam) => string)
  /** 自定义接口名称 */
  apiName?: (data: ApiNameFnParam) => string
  /** 接口路径重写（如：加前缀 /abc/def => /prefix/abc/def） */
  pathRewrite?: (data: { url: string }) => string
  /** 接口出入参类型映射 */
  typeMap?: Record<string, string>
  /** 接口文档格式，默认 auto（按文档字段自动识别 Swagger 2.0 / OpenAPI 3.x） */
  docFormat?: 'auto' | 'swagger2' | 'openapi3'
  /** 请求接口文档时携带的请求头（如鉴权 token） */
  headers?: Record<string, string>
  mock?: IMock
  /**
   * 自定义格式化命令，在文件写入并完成 prettier 格式化后执行
   * filePath 为当前文件路径，filePaths 为本次生成的所有文件路径（推荐用它批量执行以提速）
   * 返回的命令会自动去重，相同命令只执行一次；可返回命令数组
   */
  formatter?: (data: { filePath: string, filePaths: string[] }) => string | string[] | void
}
export interface IApiStation {
  /** 接口文档 json 数据地址(可以是服务端地址也可以是 swagger json 本地文件路径) */
  swaggerUrl: string
  /** 生成结果的输出目录 */
  outputDir: string
  /** 是否生成(默认true, 设为false，则不生成 ) */
  gen?: boolean
  /**
   * 无需生成的接口, 支持正则匹配和字符串完全匹配
   * 注1. 匹配的是原始的 url，而非通过 pathRewrite 函数重写后的 url
   * 注2. 不判断 method，即：如果有两个接口路径相同 method 不同，两个接口都不会生成
   */
  exclude?: RegExp | string | (RegExp | string)[]
  /**
   * 只需生成的接口，支持正则匹配和字符串完全匹配
   * 注1：同 exclude 一样，只匹配原始路径，不判断 method
   * 注2：优先级比 exclude 低，即：如果一个接口同时被 exclude 和 include 规则匹配，这个接口将不会生成
   */
  include?: RegExp | string | (RegExp | string)[]
  /** 文件头部引入内容 */
  httpTpl?: string
  /** 接口所属文件名称 */
  fileName?: string | ((data: FileNameFnParam) => string)
  /** 接口名称 */
  apiName?: (data: ApiNameFnParam) => string
  /** 接口路径重写（如：加前缀 /abc/def => /prefix/abc/def） */
  pathRewrite?: (data: { url: string }) => string
  /** api 结构，不配置时使用内置默认实现 defaultApiBody */
  apiBody?: (data: IApiBodyContext) => string
  /** 接口参数类型映射 */
  typeMap?: Record<string, string>
  /** 接口文档格式，默认 auto（按文档字段自动识别 Swagger 2.0 / OpenAPI 3.x） */
  docFormat?: 'auto' | 'swagger2' | 'openapi3'
  /** 请求接口文档时携带的请求头（如鉴权 token） */
  headers?: Record<string, string>
}

export interface IApiBodyParam {
  /** 接口名称，如 getUserList */
  name: string
  /** 接口路径 */
  url: string
  /** 接口原始路径（即重写前路径） */
  originUrl: string
  /** 请求方法（小写，如 get、post） */
  method: string
  /** 后端注释 */
  summary: string
  /** 接口输出数据模型（数组出参时为 items 的元素类型） */
  outputInterface: string
  /** 接口出参类型，为 array 时返回类型追加 [] */
  outputType: 'object' | 'array'
  /** 接口所有入参（含 header / cookie，按 name 排序） */
  parameters: IParams[]
  /** 结构化的参数分组与拼装模式，供自定义 apiBody 使用 */
  paramGroups: IApiParamGroups
  /** 请求头 Content-Type 如： "application/json" ，"multipart/form-data" ，"application/x-www-form-urlencoded" 等 */
  requestContentType: string
}

/**
 * 参数拼装模式，由工具根据参数所在位置自动判定（header / cookie 不参与判定）：
 * - empty：无可用参数，无形参、无请求数据
 * - single-body：仅 1 个 body 参数，形参为 data: <Type>，请求数据为 data
 * - all-path：全部为 path 参数，形参为 data: { ... }，解构路径变量，不传请求数据
 * - query-body：全部为 query / body / formData 参数，形参为 data: { ... }，请求数据为 data
 * - mixed：含 path 参数，其余为 query / body / formData，形参为 data: { ... }，解构路径变量并传非路径参数
 * - raw：以上均不满足的兜底情况，形参为 data?: unknown，请求数据为 data
 */
export type ApiParamMode = 'empty' | 'single-body' | 'all-path' | 'query-body' | 'mixed' | 'raw'

/** 结构化参数分组（各组均按 name 排序） */
export interface IApiParamGroups {
  /** 参数拼装模式 */
  mode: ApiParamMode
  /** 全部可用参数（已过滤 header / cookie，按 name 排序） */
  all: IParams[]
  /** HTTP 请求头参数 */
  header: IParams[]
  /** Cookie 参数（OpenAPI 3） */
  cookie: IParams[]
  /** URL 路径参数 */
  path: IParams[]
  /** URL 查询参数 */
  query: IParams[]
  /** 请求体参数 */
  body: IParams[]
  /** 表单参数（Swagger 2） */
  formData: IParams[]
}

/** renderApiParams 渲染出的代码片段 */
export interface IRenderedApiParams {
  /** 函数形参列表，如 data: { id?: string }；无参数时为空字符串 */
  signature: string
  /** 传给请求方法的第二个参数，如 data、{ status }；无参数时为空字符串 */
  requestData: string
  /** 路径参数解构语句，如 const { id } = data；无路径参数时为空字符串 */
  pathVars: string
  /** 已按是否含 ${} 选好引号的 url 字面量，如 `/api/user/${id}` 或 '/api/user' */
  urlLiteral: string
}

/** createApiBody / apiBody 回调可用的结构化上下文（IApiBodyParam 的超集） */
export interface IApiBodyContext extends IApiBodyParam {
  /** 已追加 [] 的出参类型，无对应模型时为 unknown */
  returnType: string
  /** renderApiParams(paramGroups, url) 的渲染结果 */
  rendered: IRenderedApiParams
  /** 第三参声明，如 'config?: CustomRequestConfig'；configParam 为 false 时为空字符串 */
  configParam: string
  /** 第三参实参，如 'config' 或含 Content-Type 合并的对象；configParam 为 false 时仍可能为固定请求头对象 */
  configArg: string
}

export interface ICreateApiBodyOptions {
  /** 第三参来源；false 表示函数不暴露第三参，默认 { name: 'config', type: 'any' } */
  configParam?: { name: string, type: string } | false
  /** multipart/form-data 时是否把 Content-Type 合并进 configArg，默认 false */
  withContentTypeHeader?: boolean
  /** 只负责 data 形参，默认 ({ rendered }) => rendered.signature */
  renderSignature?: (ctx: IApiBodyContext) => string
  /** 只负责函数返回类型标注，默认 ({ returnType }) => `: Promise<${returnType}>` */
  renderReturnType?: (ctx: IApiBodyContext) => string
  /** 只负责调用表达式，默认 request.<method>(urlLiteral, requestData, configArg) */
  renderCall?: (ctx: IApiBodyContext) => string
}

export interface IMock {
  /** 本地启动的 mock 服务端口号 */
  port?: number
  /** 接口路径重写 */
  rewrite?: (data: { url: string }) => string
  /** 自定义 mock 生成规则 */
  fieldRules?: {
    [key: string]: any
  }
}

export interface IParams {
  /** 参数名（经 handleWeirdName 规范化，可作为合法 TS 标识符） */
  name: string
  /** 接口文档中的原始参数名（如 HTTP 头名 X-Token） */
  originName: string
  /** 参数注释 */
  description?: string
  /**
   * 参数所在位置：
   * - header：HTTP 请求头
   * - body：请求体（Swagger 2 body 参数或 OpenAPI 3 requestBody）
   * - query：URL 查询参数
   * - path：URL 路径参数
   * - formData：表单参数（Swagger 2）
   * - cookie：Cookie 参数（OpenAPI 3）
   */
  in: 'header' | 'body' | 'query' | 'path' | 'formData' | 'cookie'
  /** 是否是数组 */
  isArray: boolean
  /** 入参类型，可能值：string, number, boolean, unknown, void, File, UserInterface... */
  type: string
  /** 枚举值 */
  enums?: Array<string | number>
}

export interface IApiModel {
  /** 接口路径 */
  url: string
  /** 接口原始路径（即重写前路径） */
  originUrl: string
  /** 请求方法 */
  method: string
  /** 接口名称, 如 getUserList */
  name: string
  /** 接口注释 */
  summary: string
  /** 接口入参 */
  parameters: IParams[]
  /** 接口出参 interface（数组出参时为 items 的元素类型） */
  outputInterface: string
  /** 接口出参类型，为 array 时返回类型追加 [] */
  outputType: 'object' | 'array'
  /** 接口所属文件名称（不包含后缀，如 user） */
  fileName: string
  /** 请求头 Content-Type 如： "application/json" ，"multipart/form-data" ，"application/x-www-form-urlencoded" 等 */
  requestContentType: string
}

export interface IInterface {
  /** 原始 key 处理后结果，如： ApiResponse */
  name: string
  /** 是否是数组 */
  isArray?: boolean
  /** 如 string, number, boolean , UserInterface */
  type?: string
  /** 注释 */
  description?: string
  properties?: IInterface[]
  /** 枚举值 */
  enums?: Array<string | number>
}

export interface IParsered extends IApiStation {
  /** swagger 站点标记，由 outputDir 路径拼接而成 */
  stationFlag: string
  apis: IApiModel[]
  interfaces: IInterface[]
}

export interface IApiGroup {
  /** api 所属文件名称， 如 user */
  fileName: string
  /** 该文件名内所有的接口 */
  apis: IApiModel[]
}

export interface ApiNameFnParam {
  /** 接口路径 */
  url: string
  /** 接口原始路径（即重写前路径） */
  originUrl: string
  /** 请求方法（小写） */
  method: string
  /** 接口名称默认值 */
  defaultApiName: string
}

export interface FileNameFnParam {
  /** 接口路径 */
  url: string
  /** 接口原始路径（即重写前路径） */
  originUrl: string
  /** 文件名称默认值（内置生成规则生成的结果，如 /api/user-center/create 处理成 userCenter） */
  defaultFileName: string
}
