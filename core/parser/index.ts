import type { IApiModel, IApiStation, IInterface, IParsered, UserConfig } from '../types'
import log from 'npmlog'
import { STATION_CONCURRENCY } from '../constant'
import { handleWeirdName, mapWithConcurrency, registerBasicTypes, typeIsInterface } from '../utils/index'
import { initStatus, updateStatus } from '../utils/status'
import { handleApiModel } from './handleApiModel'
import { handleInterface } from './handleInterface'
import { normalizeSpec } from './normalize'
import { readSwagger, SwaggerReadError } from './readSwagger'

export async function parser(apiConfig: UserConfig, options?: {
  /** 是否输出站点状态日志，默认 true */
  showStatus?: boolean
  /** loading 文案，默认 '接口生成中' */
  loadingText?: string
  /** 非 swagger 读取异常的错误文案，默认 '接口生成失败' */
  errorText?: string
}) {
  const showStatus = options?.showStatus !== false
  const loadingText = options?.loadingText ?? '接口生成中'
  const errorText = options?.errorText ?? '接口生成失败'
  validateApiConfig(apiConfig)
  registerBasicTypes(apiConfig.typeMap)
  apiConfig.apiList.forEach(item => registerBasicTypes(item.typeMap))
  const apiList: IApiStation[] = apiConfig.apiList
    .filter(item => item.gen !== false)
    .map((item) => {
      return {
        ...item,
        httpTpl: item.httpTpl ?? apiConfig.httpTpl ?? '',
        apiBody: item.apiBody || apiConfig.apiBody,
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
  return parseParaller(apiList, showStatus, loadingText, errorText)
}

function parseParaller(apiList: IApiStation[], showStatus: boolean, loadingText: string, errorText: string): Promise<IParsered[]> {
  return mapWithConcurrency(apiList, STATION_CONCURRENCY, item => parseFn(item, showStatus, loadingText, errorText))
    .then(results => results.filter((item): item is IParsered => Boolean(item)))
}

async function parseFn(apiStation: IApiStation, showStatus: boolean, loadingText: string, errorText: string): Promise<IParsered | undefined> {
  const { swaggerUrl, outputDir } = apiStation
  if (showStatus)
    updateStatus(outputDir, 'loading', loadingText, swaggerUrl)
  try {
    const rawDoc = await readSwagger(swaggerUrl, { headers: apiStation.headers })
    const swaggerJson = await normalizeSpec(rawDoc, { docFormat: apiStation.docFormat, headers: apiStation.headers })
    let apis: IApiModel[] = []
    let interfaces: IInterface[] = []
    if (swaggerJson) {
      const allInterfaces = handleInterface(swaggerJson.components?.schemas, apiStation.typeMap) // 接口文档上的所有 interface
      apis = handleApiModel(swaggerJson.paths, allInterfaces, {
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
    const message = error instanceof SwaggerReadError ? 'swagger 读取失败' : errorText
    if (showStatus)
      updateStatus(outputDir, 'error', message, swaggerUrl)
    log.verbose('接口生成失败:', swaggerUrl, error)
  }
}

/** 获取接口所涉及到的所有 interface */
function getStationInterfaces(apis: IApiModel[], allInterfaces: IInterface[]): string[] {
  const result = new Set<string>()
  const interfaceMap = new Map(allInterfaces.map(item => [item.name, item]))
  apis.forEach((item) => {
    // 获取入参使用到的 interface
    item.parameters?.forEach((p) => {
      if (typeIsInterface(p.type)) {
        loopInterface({ type: p.type, interfaceMap, result })
      }
    })
    // 获取出参使用到的 interface
    if (typeIsInterface(item.outputInterface)) {
      loopInterface({ type: item.outputInterface, interfaceMap, result })
    }
  })
  return [...result]
}

/** 循环某个 interface 的属性，如果属性值非简单数据类型，则添加到 result 中 */
function loopInterface(data: { type: string, interfaceMap: Map<string, IInterface>, result: Set<string> }) {
  const { type, interfaceMap, result } = data
  if (typeIsInterface(type) && !result.has(type)) {
    result.add(type)
    interfaceMap.get(type)?.properties?.forEach((item) => {
      loopInterface({ type: item.type, interfaceMap, result })
    })
  }
}

/** 校验 apiConfig  */
function validateApiConfig(apiConfig: UserConfig) {
  const apiList = apiConfig.apiList.filter(item => item.gen !== false)
  if (!apiConfig.apiBody && apiList.some(item => !item.apiBody)) {
    throw new Error('请配置 apiBody , 必须是一个函数')
  }
  if (apiList.some(item => !item.outputDir)) {
    throw new Error('请配置输出路径 outputDir')
  }
  if (apiList.some(item => !item.swaggerUrl)) {
    throw new Error('请配置 swaggerUrl')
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
