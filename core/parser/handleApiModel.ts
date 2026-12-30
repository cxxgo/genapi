import type { IApiModel, IApiStation, IInterface, IParams } from '../types'
import {
  getApiName,
  getFileName,
  getUrl,
  handleDescription,
  handleWeirdName,
  isExistInterface,
  simpleTypeMap,
  typeIsInterface,
} from '../utils'
import { getSchemaRefName, selectContent } from './normalize/ref'

const HTTP_METHODS = ['get', 'post', 'put', 'delete', 'patch', 'head', 'options', 'trace']

interface TypeMap { [key: string]: string }

/** 生成 api 数据模型（统一基于 OpenAPI 3 结构） */
export function handleApiModel(
  paths: Record<string, any>,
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
        const parameters = getParameters([...pathLevelParameters, ...(obj.parameters || [])], allInterfaces, typeMap) // 入参
        const requestBodyInfo = getRequestBodyParams(obj.requestBody, obj, allInterfaces, typeMap) // requestBody 入参
        const allParameters = [...parameters, ...requestBodyInfo.params]
        const resScheme = getResponseSchema(obj.responses) // 出参模型
        const requestContentType = obj['x-genapi-consumes']?.[0] || requestBodyInfo.contentType || obj.consumes?.[0]

        let outputInterface = '' // 出参 interface
        let outputType: 'object' | 'array' = 'object' // 出参类型
        // 如果出参是数组
        if (resScheme?.type === 'array') {
          outputType = 'array'
          const itemsObj = resScheme.items || {}
          const itemRef = getSchemaRefName(itemsObj)
          if (itemRef)
            outputInterface = itemRef
          else if (itemsObj.format || itemsObj.type)
            outputInterface = simpleTypeMap(itemsObj.format || itemsObj.type, typeMap)
        }
        // 如果存在出参模型
        else {
          const refName = getSchemaRefName(resScheme)
          if (refName)
            outputInterface = refName
          // 出参是个简单类型
          else if (resScheme?.type)
            outputInterface = resScheme.format === 'binary' ? 'File' : simpleTypeMap(resScheme.type, typeMap)
        }
        apis.push({
          name,
          url,
          originUrl: theUrl,
          method,
          summary,
          parameters: allParameters,
          outputInterface: outputInterface || 'unknown',
          outputType,
          fileName: theFileName,
          requestContentType,
        })
      })
    }
  }
  return apis
}

/** 从 responses 中取出成功响应的 schema（优先 200，其次 2xx） */
function getResponseSchema(responses: any) {
  if (!responses || typeof responses !== 'object')
    return null
  const code = responses['200']
    ? '200'
    : Object.keys(responses).find(key => /^2(\d\d|xx)$/i.test(key))
  const resp = code ? responses[code] : null
  if (!resp)
    return null
  const picked = selectContent(resp.content)
  return picked ? (picked.media?.schema || null) : (resp.schema || null)
}

/** 处理 requestBody.content，转成与现有模型一致的入参 */
function getRequestBodyParams(requestBody: any, operation: any, allInterfaces: IInterface[], typeMap?: TypeMap) {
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
    params: getParameters(rawParams, allInterfaces, typeMap),
    contentType: mediaType,
  }
}

/** 判断某个接口是否需要生成 */
function needGen({ exclude, include, apiPath }) {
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
function getParameters(parameters: any[], allInterfaces: IInterface[], customerTypeMap?: TypeMap): IParams[] {
  if (parameters && parameters.length) {
    return parameters.map((item) => {
      let type = '' // 如：string, number, boolean, UserInterface
      let isArray = false // 是否是数组
      const schema = item.schema || item
      // 入参是数组
      if (schema.type === 'array' || item.type === 'array') {
        isArray = true
        const itemsObj = (schema.type === 'array' ? schema : item).items || {}
        const itemRef = getSchemaRefName(itemsObj)
        if (itemRef)
          type = itemRef
        else if (itemsObj.format || itemsObj.type)
          type = simpleTypeMap(itemsObj.format || itemsObj.type, customerTypeMap)
      }
      // 非数组
      else {
        isArray = false
        const refName = getSchemaRefName(schema)
        if (refName)
          type = refName
        else if (schema.format || schema.type)
          type = simpleTypeMap(schema.format || schema.type, customerTypeMap)
      }
      // 是 interface ，但是不存在于 interfaces.ts 中
      if (typeIsInterface(type)) {
        type = isExistInterface(type, allInterfaces) ? type : 'unknown'
      }
      const enums = item.enum && Array.isArray(item.enum)
        ? item.enum
        : (schema.enum && Array.isArray(schema.enum) ? schema.enum : undefined)
      return {
        name: handleWeirdName(item.name),
        originName: item.name,
        description: item.description || schema.description || '', // 注释
        in: item.in, // 可能值： body ,header, query, path, formData...
        isArray,
        type: type || 'unknown',
        enums,
      }
    })
  }
  return []
}
