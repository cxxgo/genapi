import type { FileNameFnParam, IApiGroup, IApiModel, IInterface } from '../types'
import { exec } from 'node:child_process'
import fs from 'node:fs'
import net from 'node:net'
import path from 'node:path'
import pinyin from 'js-pinyin'
import prettier from 'prettier'
import { createFolder } from './file'
import { log } from './log'

export { registerBasicTypes, typeIsInterface } from './typeExpr'

/** 提取错误原因 */
export function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

/** 执行格式化命令，放宽输出缓冲上限，避免批量 eslint 输出过多时触发 ENOBUFS 中断 */
export function execAsync(cmd: string): Promise<{ stdout: string, stderr: string }> {
  return new Promise((resolve, reject) => {
    exec(cmd, { maxBuffer: 10 * 1024 * 1024 }, (err, stdout, stderr) => {
      if (err)
        reject(err)
      else
        resolve({ stdout, stderr })
    })
  })
}

/** 带并发上限地异步映射，避免大量任务同时执行导致内存或请求激增 */
export async function mapWithConcurrency<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const results = Array.from<R>({ length: items.length })
  let index = 0
  const workers = Array.from({ length: Math.min(Math.max(limit, 1), items.length) }, async () => {
    while (index < items.length) {
      const current = index++
      results[current] = await fn(items[current])
    }
  })
  await Promise.all(workers)
  return results
}

const jsKeyWords = [
  'delete',
  'break',
  'catch',
  'continue',
  'instanceof',
  'new',
  'switch',
  'throw',
  'while',
  'with',
  'finally',
  'return',
  'export',
  'enum',
  'private',
  'package',
  'public',
  'static',
  'for',
  'function',
]

/**
 * 获取接口地址
 * "/abc/def/{taskId}"   => `/abc/def/${taskId}`
 * "/api/abc-defg/v1/{type}/list/filter"  => `/api/abc-defg/v1/${type}/list/filter`
 */
export function getUrl(url: string) {
  return url.replace(/\{/g, '${')
}

/**
 * 格式化路径
 * /api/user/create-cat  =>  user/CreateCat
 */
export function formatUrl(url: string = '') {
  return url
    .replace(/\/+/g, '/') // 多个连续的斜杠转为一个斜杠
    .replace(/^\//, '') // 去除开头的 /
    .replace(/\/$/, '') // 去除结尾的 /
    .replace(/^api\//, '') // 去除开头的 api/
    .replace(/-([a-z])/g, (matched, letter) => letter.toUpperCase()) // -后字母转大写并移除短杠
    .replace(/[${}\-.]/g, '') // 去除 $、{、}、-、.
    .replace(/\/([a-z])/gi, (match, char) => `/${char.toUpperCase()}`) // 斜杠后字母转大写
    .replace(/^([a-z])/i, (match, char) => char.toLowerCase()) // 首字母小写
}

/**
 * 获取接口名称, 需要处理一些特殊的路径
 * /api/user/create-cat 处理成 userCreateCat
 * /api/handleAddress/deleteAddress/{id} 处理成  handleAddressDeleteAddressId
 */
export function getApiName(url: string, method: string) {
  let name = formatUrl(url)
    .replace(/_+([a-z])/gi, (_, char) => char.toUpperCase()) // 下划线后字母转大写并移除下划线
    .replace(/_/g, '') // 去除剩余下划线
    .replace(/\//g, '') // 去除所有斜杠

  // 路径相同的 api, 在后面拼上请求方法以做区分， 如，有两个接口处理后的接口名称都是 systemUser，则分别处理成： systemUserGet 和  systemUserPost
  if (method) {
    name += upperCaseFirstLetter(method)
  }
  // 如果处理后的接口名称正好是 js 关键字，则默认加上Fn, 如，delete 处理成 deleteFn
  name = jsKeyWords.includes(name) ? `${name}Fn` : name
  return handleWeirdName(name)
}

/** 获取接口所属文件名称 */
export function getFileName(data: { url: string, originUrl: string, userFileName?: string | ((data: FileNameFnParam) => string) }) {
  const { url, userFileName, originUrl } = data
  // 默认的文件名称生成规则, 如 /api/user-center/create 处理成 userCenter
  const defaultFileName = getDefaultFileName(originUrl)
  let theFileName = ''
  //  用户传入的 fileName 是个方法
  if (userFileName && typeof userFileName === 'function') {
    theFileName = userFileName({ url, originUrl, defaultFileName })
  }
  //  用户传入的 fileName 是个字符串
  else if (userFileName && typeof userFileName === 'string') {
    theFileName = userFileName
  }
  // 使用默认的 fileName 生成规则
  else {
    theFileName = defaultFileName
  }
  return theFileName
}

/** 默认文件名称生成规则, 如 /api/user/create 处理成 user */
export function getDefaultFileName(originUrl: string) {
  const arr = formatUrl(originUrl).split('/')
  return arr.find(item => item && item !== 'api') || 'index' // 兜底文件名 index
}

/**
 * 获取接口方法
 */
export function getMethod(obj: Record<string, any>) {
  const methods = [
    'get',
    'post',
    'put',
    'head',
    'delete',
    'connect',
    'options',
    'trace',
    'mkcol',
    'copy',
    'move',
    'lock',
    'unlock',
    'patch',
  ]
  const find = methods.find(method => !!obj[method] || !!obj[method.toUpperCase()])
  return find || 'unknow'
}

/**
 * 处理一些奇奇怪怪的 interface 或 入参 name，去除特殊字符，并将中文转英文
 * 如： ApiResponse«List«我的数据对象GroupResp«long»»»， 将被处理成 ApiResponseWoDeShuJuDuiXiangGroupRespLong
 */
export function handleWeirdName(originKey: string) {
  if (!originKey || !originKey.trim())
    return ''

  let str = originKey
    .replace(/\s/g, '') // 去除所有空格
    .replace(/«([a-z])/gi, (_match: string, char: string) => `/${char.toUpperCase()}`) // «后字母转大写

  // 汉字转拼音 历史消息=>LiShiXiaoXi
  if (hasChinese(str)) {
    str = pinyin.getFullChars(str)
  }
  return str.replace(/\W/g, '') // 去除非数字、非英文、且非下划线的字符
}

/**
 * 将定义名规范为 PascalCase 的 interface 名
 * 如：emo-Center-white-Eetail-resp => EmoCenterWhiteEetailResp
 *     ApiResponse«List«long»» => ApiResponseListLong
 */
export function toInterfaceName(originKey: string) {
  if (!originKey || !originKey.trim())
    return ''
  let str = originKey.trim()
  if (hasChinese(str))
    str = pinyin.getFullChars(str)
  str = str
    .replace(/[-/«»_.\s]+([a-z])/gi, (_, char) => char.toUpperCase()) // 分隔符后的字母转大写
    .replace(/[-/«»_.\s]+/g, '')
    .replace(/\W/g, '') // 去除非数字、非英文、且非下划线的字符
  const name = str ? upperCaseFirstLetter(str) : ''
  return /^\d/.test(name) ? `_${name}` : name // 如果首字母是数字，则加下划线前缀
}

/** 处理注释 */
export function handleDescription(desc?: string) {
  if (!desc)
    return ''
  return desc
    .trim() // 去除首尾空格
    .replace(/\n/g, ' ') // 去除换行符
    .replace(/\s+/g, ' ') // 多个空格合并成一个空格
    .replace(/(\/\*+)|(\*+\/)/g, '') // 去除 /* 和 */
}

/** 首字母大写 */
export function upperCaseFirstLetter(str: string) {
  return str.slice(0, 1).toUpperCase() + str.slice(1)
}

/** 判断字符串是否包含中文 */
export function hasChinese(str: string) {
  return /[\u4E00-\u9FA5]+/.test(str)
}

/** OpenAPI type（含 Swagger 2 的 file 与历史大小写别名）→ TS 类型 */
const BASIC_TYPE_MAP: Record<string, string> = {
  integer: 'number',
  number: 'number',
  string: 'string',
  String: 'string',
  boolean: 'boolean',
  Boolean: 'boolean',
  object: 'any',
  Object: 'any',
  file: 'File',
}

/** 会覆盖 type 的字符串/文件类 format */
const STRING_FORMAT_MAP: Record<string, string> = {
  'date': 'string',
  'Date': 'string',
  'date-time': 'string',
  'time': 'string',
  'byte': 'string',
  'binary': 'File',
  'uuid': 'string',
  'email': 'string',
  'password': 'string',
  'uri': 'string',
  'url': 'string',
  'hostname': 'string',
  'ipv4': 'string',
  'ipv6': 'string',
}

/** 数值类 format 不覆盖 type，但仍属于已知基础类型名（避免被当成 interface） */
const NUMERIC_FORMAT_NAMES = new Set([
  'int8',
  'int16',
  'int32',
  'Int32',
  'int64',
  'Int64',
  'uint32',
  'uint64',
  'long',
  'float',
  'double',
  'decimal',
  'decimal128',
])

function getCustomType(name: string, customerMap?: { [key: string]: string }) {
  if (customerMap && Object.prototype.hasOwnProperty.call(customerMap, name))
    return customerMap[name]
  return ''
}

/** 按 OpenAPI type 映射 TS 类型，自定义 typeMap 优先 */
export function mapBasicType(type: string, customerMap?: { [key: string]: string }) {
  return getCustomType(type, customerMap) || BASIC_TYPE_MAP[type] || ''
}

/** 按 format 映射 TS 类型（仅字符串/文件类 format 生效），自定义 typeMap 优先 */
export function mapFormatType(format: string, customerMap?: { [key: string]: string }) {
  return getCustomType(format, customerMap) || STRING_FORMAT_MAP[format] || ''
}

/** 判断 schema 名称是否为基础类型或格式名，避免误生成 interface */
export function isBasicTypeName(name: string, customerMap?: { [key: string]: string }) {
  return Boolean(mapBasicType(name, customerMap) || mapFormatType(name, customerMap) || NUMERIC_FORMAT_NAMES.has(name))
}

export function isJsType(type: string) {
  return ['number', 'string', 'boolean', 'object', 'File'].includes(type)
}

/** 将路径转化成小驼峰格式的名称，如： '/src/api' => 'srcApi' */
export function transformPathToName(thePath: string) {
  return thePath
    .replace(/^\//, '') // 去除开头的 /
    .replace(/\/\w/g, (matched, index) => {
      const letter = matched.replace('/', '')
      return index === 0 ? letter : letter.toUpperCase()
    })
}

/** 按所属文件名称给 api 分组 */
export function groupApiByFileName(apis: IApiModel[]) {
  const apiGroup: IApiGroup[] = [] // [{fileName:"", apis:[]}]
  // 按文件所属文件名称给 api 分组
  ;(apis || []).forEach((item) => {
    const { fileName } = item
    // 文件名大小写不敏感分组，避免 emo-center 与 Emo-center 在大小写不敏感的文件系统（如 macOS APFS）上落到同一文件互相覆盖
    const idx = apiGroup.findIndex(item => item.fileName.toLowerCase() === fileName.toLowerCase())
    if (idx > -1) {
      apiGroup[idx].apis.push(item)
    }
    else {
      apiGroup.push({ fileName, apis: [item] })
    }
  })
  return apiGroup
}

/** 判断当前 type 是否存在于 _interfaces.ts 中 */
export function isExistInterface(theInterface: string, allInterfaces: IInterface[]) {
  return !!allInterfaces.find(i => i.name === theInterface)
}

/** 将内容写入目标文件，并进行格式化 */
export async function writeAndPrettify(data: { targetFile: string, content: string, noFormat?: boolean }) {
  const { targetFile, content, noFormat } = data
  createFolder(targetFile)
  fs.writeFileSync(targetFile, content)

  if (noFormat)
    return

  try {
    const formatted = await prettier.format(content, {
      filepath: targetFile,
      printWidth: 120,
      tabWidth: 2,
      singleQuote: true,
      semi: false,
      trailingComma: 'es5',
    })
    fs.writeFileSync(targetFile, formatted)
  }
  catch (err) {
    log.warn(`格式化失败: ${targetFile}: ${getErrorMessage(err)}`)
  }
}

/** 判断端口是否被占用, 如果占用，返回新的可用端口号 */
export function portIsOccupied(port: number): Promise<number> {
  const server = net.createServer().listen(port)
  return new Promise((resolve, reject) => {
    server.on('listening', () => {
      server.close()
      resolve(port)
    })

    server.on('error', (err: any) => {
      if (err.code === 'EADDRINUSE') {
        resolve(portIsOccupied(port + 1))
      }
      else {
        reject(err)
      }
    })
  })
}

/** 获取工具运行环境 */
export function getRunEnv() {
  let env: 'linkInTool' | 'linkInUserProject' | 'inUserProject' = 'inUserProject'
  try {
    // link 方式在本工具内运行（执行：npm run test）
    if (process.argv.includes('linkInTool')) {
      env = 'linkInTool'
    }
    // link 方式在使用者项目内运行，__dirname 指向本仓库目录下的 dist 目录( E:\\xxx\genApi\dist), 存在 .gitignore 文件
    else {
      const gitignoregPath = path.resolve(__dirname, '../.gitignore')
      if (fs.existsSync(gitignoregPath)) {
        env = 'linkInUserProject'
      }
    }
  }
  catch (error) {
    //
  }
  return env
}

export function sortByName<T>(arr: T[], key?: string): T[] {
  return key
    ? arr.sort((a, b) => mixedTypeCompare((a as Record<string, any>)[key], (b as Record<string, any>)[key]))
    : arr.sort((a, b) => mixedTypeCompare(a, b))
}

export function mixedTypeCompare(a: any, b: any) {
  // 如果都是数字，直接比较
  if (typeof a === 'number' && typeof b === 'number') {
    return a - b
  }
  // 如果都是字符串，使用自然排序
  if (typeof a === 'string' && typeof b === 'string') {
    return a.localeCompare(b, undefined, { numeric: true })
  }
  // 数字排在字符串前面
  return typeof a === 'number' ? -1 : 1
}

/** 处理类型，如果有枚举，则处理成 a|b|c 的格式，否则直接返回类型，如 string, number */
export function handleEnum(enums: any[]) {
  // 将 [1,2,3] 处理成 1 | 2 | 3 ， 或将 ['1','2','3'] 处理成 '1'|'2'|'3'
  return sortByName(enums).reduce((pre, cur, index) => {
    const _cur = typeof cur === 'string' ? `'${cur}'` : cur
    return index > 0 ? `${pre} | ${_cur}` : _cur
  }, '')
}
