import type { IInterface } from '../types'
import { isBasicTypeName, toInterfaceName } from '../utils'
import { SchemaResolver } from './normalize/schema'

type TypeMap = Record<string, string>

/**
 * 处理 OpenAPI 3 的 components.schemas
 * 支持 allOf / oneOf / anyOf / not / nullable / additionalProperties / 3.1 类型数组等，
 * 非对象结构按类型别名在引用处展开，内联对象派生为具名 interface
 */
export function handleInterface(schemas: Record<string, any>, customerTypeMap?: TypeMap): IInterface[] {
  const typeMap = customerTypeMap || {}
  const resolver = new SchemaResolver({ components: { schemas } }, typeMap)
  const defs: IInterface[] = []
  Object.keys(schemas || {}).forEach((key) => {
    const interfaceName = toInterfaceName(key)
    if (!interfaceName || isBasicTypeName(interfaceName, typeMap))
      return
    const modal = resolver.buildInterface(interfaceName, schemas[key] || {})
    if (modal)
      defs.push(modal)
  })
  return [...defs, ...resolver.derivedInterfaces]
}
