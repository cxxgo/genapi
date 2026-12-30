import type { IInterface } from '../types'
import { handleDescription, simpleTypeMap, toInterfaceName } from '../utils'
import { getSchemaRefName } from './normalize/ref'

interface TypeMap { [key: string]: string }

/**
 * 处理 OpenAPI 3 的 components.schemas
 * 例如：
 * "ApiResponseAddUserReq": {
 *    "type": "object",
 *    "properties": {
 *     "code": { "type": "integer", "format": "int32" },
 *     "data": { "$ref": "#/components/schemas/AddUserReq" },
 *     "msg": { "type": "string" }
 *   }
 * }
 */
export function handleInterface(schemas: Record<string, any>, customerTypeMap?: TypeMap) {
  const typeMap = customerTypeMap || {}
  const defs: IInterface[] = []
  Object.keys(schemas || {}).forEach((key) => {
    const interfaceName = toInterfaceName(key)
    // 不存在或者是简单类型
    if (!interfaceName || simpleTypeMap(interfaceName, typeMap))
      return

    const obj = schemas[key] || {}
    const properties = handleProperties({ ...collectAllOfProperties(obj, schemas), ...(obj.properties || {}) }, typeMap)
    const interfaceModal = handleInterfaceModal(obj, typeMap)
    defs.push({ name: interfaceName, ...interfaceModal, properties })
  })
  return defs
}

/** 合并 allOf 中的属性（常见于 Springdoc 的继承/泛型包装） */
function collectAllOfProperties(obj: any, schemas: Record<string, any>, depth = 0): Record<string, any> {
  if (!Array.isArray(obj?.allOf) || depth > 5)
    return {}
  const properties: Record<string, any> = {}
  obj.allOf.forEach((item: any) => {
    if (!item || typeof item !== 'object')
      return
    const refName = getSchemaRefName(item)
    const refSchema = refName ? findSchemaByRef(item, schemas) : null
    Object.assign(properties, refSchema?.properties || {}, item.properties || {})
    if (refSchema)
      Object.assign(properties, collectAllOfProperties(refSchema, schemas, depth + 1))
  })
  return properties
}

/** 在 schemas 中查找 $ref 对应的定义 */
function findSchemaByRef(item: any, schemas: Record<string, any>) {
  const ref: string = item.originalRef || item.$ref || ''
  const prefix = ['#/components/schemas/', '#/definitions/'].find(p => ref.startsWith(p))
  if (prefix) {
    const raw = ref.slice(prefix.length)
    try {
      return schemas[decodeURIComponent(raw)] || schemas[raw] || null
    }
    catch {
      return schemas[raw] || null
    }
  }
  const key = ref.split('/').pop() || ''
  return schemas[key] || null
}

/** 处理属性 */
function handleProperties(properties: Record<string, any>, typeMap: TypeMap) {
  const arr: IInterface[] = []
  Object.keys(properties || {}).forEach((key) => {
    const obj = properties[key]
    const interfaceModal = handleInterfaceModal(obj, typeMap)
    arr.push({ name: key, ...interfaceModal })
  })
  return arr
}

function handleInterfaceModal(obj: any, typeMap: TypeMap): Omit<IInterface, 'name'> {
  const additionalRef = obj?.type === 'object' && obj.additionalProperties && typeof obj.additionalProperties === 'object'
    ? (getSchemaRefName(obj.additionalProperties) || '')
    : ''
  const isArray = obj?.type === 'array' || !!obj?.items
  const theType = additionalRef || handleItemsType(obj, typeMap)

  return {
    isArray, // 是否是数组
    type: theType || 'unknown',
    description: handleDescription(obj?.description),
    enums: obj?.enum && Array.isArray(obj.enum) ? obj.enum : undefined,
  }
}

/** 处理 items / $ref / 简单类型；oneOf、anyOf 暂降级为 unknown */
function handleItemsType(obj: any, typeMap: TypeMap) {
  if (!obj || typeof obj !== 'object')
    return ''
  if (obj.type === 'array' || obj.items) {
    const itemsObj = obj.items || {}
    return getSchemaRefName(itemsObj) || simpleTypeMap(itemsObj.format || itemsObj.type, typeMap)
  }
  else if (getSchemaRefName(obj)) {
    return getSchemaRefName(obj)
  }
  else if (obj.oneOf || obj.anyOf) {
    return 'unknown'
  }
  else {
    return simpleTypeMap(obj.format || obj.type, typeMap)
  }
}
