import { convertObj } from 'swagger2openapi'

const HTTP_METHODS = ['get', 'post', 'put', 'delete', 'patch', 'head', 'options', 'trace']

/** 将 Swagger 2.0 文档转换为 OpenAPI 3.0 文档，并保留原有定义名与元信息 */
export async function swagger2ToOpenApi3(doc: any, options?: { headers?: Record<string, string> }) {
  // 转换前记录原始信息：swagger2openapi 会规范化泛型/中文定义名、移除操作级 consumes
  encodeUnsafeDefinitionKeys(doc)
  const definitions = doc?.definitions || {}
  Object.keys(definitions).forEach((key) => {
    if (definitions[key] && typeof definitions[key] === 'object')
      definitions[key]['x-genapi-originalName'] = decodeURIComponent(key)
  })
  Object.keys(doc?.paths || {}).forEach((pathKey) => {
    const pathItem = doc.paths[pathKey]
    if (!pathItem || typeof pathItem !== 'object')
      return
    HTTP_METHODS.forEach((method) => {
      const op = pathItem[method] || pathItem[method.toUpperCase()]
      if (!op || typeof op !== 'object')
        return
      if (op.consumes)
        op['x-genapi-consumes'] = [...op.consumes]
      const bodyParam = (op.parameters || []).find((p: any) => p.in === 'body')
      if (bodyParam?.description)
        op['x-genapi-bodyDesc'] = bodyParam.description
    })
  })

  const { openapi } = await convertObj(doc, {
    patch: true,
    warnOnly: true,
    refSiblings: 'preserve',
    rbname: 'x-genapi-bodyName',
    fetchOptions: options?.headers ? { headers: options.headers } : undefined,
  } as any)

  restoreOriginalSchemaNames(openapi)
  inlineRequestBodies(openapi)
  return openapi
}

/** 对含 / ~ % 的定义名做 JSON Pointer 安全编码，避免转换器把名称当成路径分隔符 */
function encodeUnsafeDefinitionKeys(doc: any) {
  const definitions = doc?.definitions || {}
  const keyMap: Record<string, string> = {}
  Object.keys(definitions).forEach((key) => {
    const safeKey = encodeURIComponent(key)
    if (safeKey !== key) {
      keyMap[key] = safeKey
      definitions[safeKey] = definitions[key]
      delete definitions[key]
    }
  })
  if (!Object.keys(keyMap).length)
    return
  const rewrite = (node: any) => {
    if (!node || typeof node !== 'object')
      return
    Object.keys(node).forEach((key) => {
      const value = node[key]
      if (key === '$ref' && typeof value === 'string' && value.startsWith('#/definitions/')) {
        const name = value.slice('#/definitions/'.length)
        if (keyMap[name])
          node[key] = `#/definitions/${keyMap[name]}`
      }
      else if (key === 'originalRef' && keyMap[value]) {
        node[key] = keyMap[value]
      }
      else {
        rewrite(value)
      }
    })
  }
  rewrite(doc)
}

/** 把转换器规范化后的 schema 名还原为原始定义名，并同步改写所有 $ref */
function restoreOriginalSchemaNames(openapi: any) {
  const schemas = openapi?.components?.schemas
  if (!schemas || typeof schemas !== 'object')
    return
  const nameMap: Record<string, string> = {}
  const restoredSchemas: Record<string, any> = {}
  Object.keys(schemas).forEach((key) => {
    const schema = schemas[key]
    const originalName = schema?.['x-genapi-originalName'] || key
    nameMap[key] = originalName
    if (schema && typeof schema === 'object')
      delete schema['x-genapi-originalName']
    restoredSchemas[originalName] = schema
  })
  openapi.components.schemas = restoredSchemas
  rewriteRefs(openapi, nameMap)
}

function rewriteRefs(node: any, nameMap: Record<string, string>) {
  if (!node || typeof node !== 'object')
    return
  if (typeof node.$ref === 'string') {
    const prefix = '#/components/schemas/'
    if (node.$ref.startsWith(prefix)) {
      const name = node.$ref.slice(prefix.length)
      if (nameMap[name])
        node.$ref = `${prefix}${nameMap[name]}`
    }
  }
  Object.keys(node).forEach((key) => {
    if (key === 'x-genapi-originalName')
      return
    rewriteRefs(node[key], nameMap)
  })
}

/** 内联 components.requestBodies 的 $ref，避免下游解析时丢失 body 参数 */
function inlineRequestBodies(openapi: any) {
  const reqBodies = openapi?.components?.requestBodies
  if (!reqBodies || typeof reqBodies !== 'object')
    return
  const prefix = '#/components/requestBodies/'
  const resolve = (node: any, depth = 0) => {
    if (!node || typeof node !== 'object' || depth > 10)
      return
    if (typeof node.$ref === 'string' && node.$ref.startsWith(prefix)) {
      const name = node.$ref.slice(prefix.length)
      const target = reqBodies[name]
      if (target) {
        delete node.$ref
        Object.assign(node, JSON.parse(JSON.stringify(target)))
      }
    }
    Object.keys(node).forEach(key => resolve(node[key], depth + 1))
  }
  resolve(openapi.paths)
  delete openapi.components.requestBodies
}
