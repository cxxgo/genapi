import type { IApiModel, IApiStation, IInterface, IParsered, UserConfig } from '../types'
import { STATION_CONCURRENCY } from '../constant'
import { defaultApiBody } from '../genApi/writeApi'
import { getErrorMessage, handleWeirdName, mapWithConcurrency, registerBasicTypes } from '../utils/index'
import { finishStatus, initStatus, updateStatus } from '../utils/log'
import { extractTypeNames, formatTypeExpr } from '../utils/typeExpr'
import { handleApiModel } from './handleApiModel'
import { handleInterface } from './handleInterface'
import { normalizeSpec } from './normalize'
import { readSwagger, SwaggerReadError } from './readSwagger'

export interface IParseOptions {
  /** 是否输出站点状态日志，默认 true */
  showStatus?: boolean
  /** loading 文案，默认 '接口生成中' */
  loadingText?: string
  /** 非 swagger 读取异常的错误文案，默认 '接口生成失败' */
  errorText?: string
}

export async function parser(apiConfig: UserConfig, options: IParseOptions = {}) {
  const showStatus = options.showStatus !== false
  const loadingText = options.loadingText ?? '接口生成中'
  const errorText = options.errorText ?? '接口生成失败'
  validateApiConfig(apiConfig)
  registerBasicTypes(apiConfig.typeMap)
  apiConfig.apiList.forEach(item => registerBasicTypes(item.typeMap))
  const apiList: IApiStation[] = apiConfig.apiList
    .filter(item => item.gen !== false)
    .map((item) => {
      return {
        ...item,
        httpTpl: item.httpTpl ?? apiConfig.httpTpl ?? '',
        apiBody: item.apiBody || apiConfig.apiBody || defaultApiBody,
        fileName: item.fileName || apiConfig.fileName,
        apiName: item.apiName || apiConfig.apiName,
        pathRewrite: item.pathRewrite || apiConfig.pathRewrite,
        typeMap: item.typeMap || apiConfig.typeMap,
        docFormat: item.docFormat || apiConfig.docFormat,
        headers: item.headers || apiConfig.headers,
      }
    })

  if (showStatus)
    initStatus(apiList.map(item => item.outputDir))
  try {
    return await parseParaller(apiList, { showStatus, loadingText, errorText })
  }
  catch (error) {
    finishStatus()
    throw error
  }
}

function parseParaller(apiList: IApiStation[], options: Required<IParseOptions>): Promise<IParsered[]> {
  return mapWithConcurrency(apiList, STATION_CONCURRENCY, item => parseFn(item, options))
    .then(results => results.filter((item): item is IParsered => Boolean(item)))
}

async function parseFn(apiStation: IApiStation, { showStatus, loadingText, errorText }: Required<IParseOptions>): Promise<IParsered | undefined> {
  const { docUrl, outputDir } = apiStation
  if (showStatus)
    updateStatus(outputDir, 'loading', loadingText, docUrl)
  try {
    const rawDoc = await readSwagger(docUrl, { headers: apiStation.headers })
    const swaggerJson = await normalizeSpec(rawDoc, { docFormat: apiStation.docFormat, headers: apiStation.headers, docUrl })
    let apis: IApiModel[] = []
    let interfaces: IInterface[] = []
    if (swaggerJson) {
      const allInterfaces = handleInterface(swaggerJson.components?.schemas, apiStation.typeMap) // 接口文档上的所有 interface
      apis = handleApiModel(swaggerJson, allInterfaces, {
        include: apiStation.include,
        exclude: apiStation.exclude,
        fileName: apiStation.fileName,
        apiName: apiStation.apiName,
        pathRewrite: apiStation.pathRewrite,
        typeMap: apiStation.typeMap,
      })

      const usedInterfaces = getStationInterfaces(apis, allInterfaces) // 需要生成的接口用到的 interface 名称数组
      interfaces = allInterfaces.filter(i => usedInterfaces.includes(i.name)) // 需要生成的接口用到的 interface 对象数组
    }
    return {
      ...apiStation,
      stationFlag: `${handleWeirdName(apiStation.outputDir)}`,
      apis,
      interfaces,
    }
  }
  catch (error) {
    const message = error instanceof SwaggerReadError ? '接口文档读取失败' : errorText
    if (showStatus)
      updateStatus(outputDir, 'error', message, docUrl)
    throw new Error(`${message} (${docUrl}): ${getErrorMessage(error)}`)
  }
}

/** 获取接口所涉及到的所有 interface（包括联合、Record、数组等类型表达式中的引用） */
function getStationInterfaces(apis: IApiModel[], allInterfaces: IInterface[]): string[] {
  const result = new Set<string>()
  const interfaceMap = new Map(allInterfaces.map(item => [item.name, item]))
  const validNames = new Set(interfaceMap.keys())
  const collect = (expr: string, isArray?: boolean) => {
    extractTypeNames(formatTypeExpr(expr, isArray), validNames).forEach(type => loopInterface(type, interfaceMap, result, validNames))
  }
  apis.forEach((item) => {
    // 获取入参使用到的 interface
    item.parameters?.forEach(p => collect(p.type, p.isArray))
    // 获取出参使用到的 interface
    collect(item.outputInterface, item.outputType === 'array')
  })
  return [...result]
}

/** 循环某个 interface 的属性，如果属性值非简单数据类型，则添加到 result 中 */
function loopInterface(type: string, interfaceMap: Map<string, IInterface>, result: Set<string>, validNames: Set<string>) {
  if (result.has(type))
    return
  result.add(type)
  interfaceMap.get(type)?.properties?.forEach((item) => {
    extractTypeNames(formatTypeExpr(item.type || 'any', item.isArray), validNames)
      .forEach(name => loopInterface(name, interfaceMap, result, validNames))
  })
}

/** 校验 apiConfig  */
function validateApiConfig(apiConfig: UserConfig) {
  const apiList = apiConfig.apiList.filter(item => item.gen !== false)
  if (apiList.some(item => !item.outputDir)) {
    throw new Error('请配置输出路径 outputDir')
  }
  if (apiList.some(item => !item.docUrl)) {
    throw new Error('请配置 docUrl')
  }
  if (
    (apiConfig.apiName && typeof apiConfig.apiName !== 'function')
    || apiList.some(item => item.apiName && typeof item.apiName !== 'function')
  ) {
    throw new Error('apiName 必须是一个函数')
  }
  if (
    (apiConfig.pathRewrite && typeof apiConfig.pathRewrite !== 'function')
    || apiList.some(item => item.pathRewrite && typeof item.pathRewrite !== 'function')
  ) {
    throw new Error('pathRewrite 必须是一个函数')
  }
}
