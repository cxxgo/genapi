import type { IInterface } from '../../types'
import { handleDescription, mapBasicType, mapFormatType, toInterfaceName } from '../../utils'
import { formatTypeExpr, joinUnion, literalType } from '../../utils/typeExpr'

type TypeMap = Record<string, string>

export interface IResolvedSchema {
  /** 主体类型表达式（isArray 为 true 时表示元素类型） */
  type: string
  isArray: boolean
  properties?: IInterface[]
  required: Set<string>
  description: string
  enums?: Array<string | number | boolean | null>
  readOnly?: boolean
  writeOnly?: boolean
}

const MAX_DEPTH = 12

/** OpenAPI 3.0 / 3.1 schema 统一解析器 */
export class SchemaResolver {
  private doc: any
  private typeMap: TypeMap
  private derived = new Map<string, IInterface>()
  private knownNames: Set<string>
  private nameIndex = new Map<string, string>()
  /** 顶层非对象结构（array / enum / oneOf / map 等）的解析结果，通过 $ref 时直接展开 */
  readonly aliases = new Map<string, IResolvedSchema>()

  constructor(doc: any, typeMap?: TypeMap) {
    this.doc = doc
    this.typeMap = typeMap || {}
    const keys = [
      ...Object.keys(doc?.components?.schemas || {}),
      ...Object.keys(doc?.definitions || {}),
    ]
    this.knownNames = new Set(keys.map(key => toInterfaceName(key)))
    keys.forEach((key) => {
      const name = toInterfaceName(key)
      if (!this.nameIndex.has(name))
        this.nameIndex.set(name, key)
    })
  }

  get derivedInterfaces(): IInterface[] {
    return [...this.derived.values()]
  }

  /** 顶层 schema 是否应生成 interface（非对象结构按类型别名展开） */
  isObjectSchema(schema: any): boolean {
    if (!schema || typeof schema !== 'object')
      return false
    if (schema.$ref || schema.originalRef)
      return false
    if (schema.oneOf || schema.anyOf || schema.not || schema.if || schema.const || schema.enum)
      return false
    if (schema.type === 'array' || Array.isArray(schema.prefixItems) || schema.items)
      return false
    if (schema.properties || schema.dependentSchemas)
      return true
    if (Array.isArray(schema.allOf))
      return schema.allOf.some((item: any) => this.isObjectSchema(item) || this.getRefTarget(item))
    const types = this.getTypes(schema)
    if (types.includes('object') && schema.additionalProperties !== undefined)
      return false
    // 裸 object（无 properties / additionalProperties / 组合约束）语义不确定，按 any 处理，避免派生空 interface
    if (types.includes('object') && !schema.properties && !schema.dependentSchemas && !Array.isArray(schema.allOf))
      return false
    return types.includes('object') || !Object.keys(schema).length
  }

  /** 为顶层 components.schemas 定义构建 interface */
  buildInterface(name: string, schema: any): IInterface | null {
    if (!this.isObjectSchema(schema))
      return null
    const resolved = this.resolve(schema, name)
    return {
      name,
      description: resolved.description || undefined,
      properties: resolved.properties || [],
    }
  }

  /** 解析任意 schema 节点 */
  resolve(schema: any, hint = 'Schema', depth = 0, visited: Set<string> = new Set(), allowDerive = true): IResolvedSchema {
    if (!schema || typeof schema !== 'object' || depth > MAX_DEPTH)
      return this.emptyResult()

    const refInfo = this.getRefTarget(schema)
    if (refInfo) {
      const { name, target } = refInfo
      if (visited.has(name))
        return this.emptyResult()
      const nextVisited = new Set(visited)
      nextVisited.add(name)
      const base = this.isObjectSchema(target)
        ? { ...this.emptyResult(), type: toInterfaceName(name), description: handleDescription(target?.description) }
        : this.resolve(target, name, depth + 1, nextVisited, false)
      return this.applyModifiers(base, schema, hint, depth, nextVisited)
    }

    // 内联对象（items、联合分支、dependentSchemas 等）派生具名 interface，便于生成类型与 mock
    if (allowDerive && !this.knownNames.has(hint) && this.isObjectSchema(schema)) {
      const derivedName = this.deriveInterface(schema, hint, depth, visited)
      if (derivedName)
        return this.applyModifiers({ ...this.emptyResult(), type: derivedName }, schema, hint, depth, visited)
    }

    const parts = this.collectObjectParts(schema, hint, depth, visited)
    const types = this.getTypes(schema)
    const expressions: string[] = []
    let enums = schema.enum && Array.isArray(schema.enum) ? schema.enum : undefined
    let isArray = false
    let arrayElementType = ''

    if (schema.const !== undefined) {
      expressions.push(literalType(schema.const))
      enums = [schema.const]
    }
    else if (enums?.length) {
      expressions.push(joinUnion(enums.map(literalType)))
    }

    if (Array.isArray(schema.oneOf) || Array.isArray(schema.anyOf)) {
      const branches = schema.oneOf || schema.anyOf
      branches.forEach((branch: any, index: number) => {
        const resolved = this.resolve(branch, `${hint}Variant${index + 1}`, depth + 1, visited)
        expressions.push(formatTypeExpr(resolved.type, resolved.isArray))
      })
    }

    if (schema.if) {
      const branches = [schema.then, schema.else].filter(Boolean)
      if (branches.length) {
        branches.forEach((branch: any, index: number) => {
          const resolved = this.resolve(branch, `${hint}Branch${index + 1}`, depth + 1, visited)
          expressions.push(formatTypeExpr(resolved.type, resolved.isArray))
        })
      }
      if (!schema.else && !schema.oneOf && !schema.anyOf) {
        const baseType = this.resolveSimpleType(schema, types)
        if (baseType)
          expressions.push(baseType)
      }
    }

    if (schema.not)
      expressions.push('any')

    if (Array.isArray(schema.prefixItems)) {
      const tuple = schema.prefixItems.map((item: any, index: number) => {
        const resolved = this.resolve(item, `${hint}Item${index + 1}`, depth + 1, visited)
        return formatTypeExpr(resolved.type, resolved.isArray)
      })
      if (schema.items && schema.items !== false) {
        const rest = this.resolve(schema.items, `${hint}Rest`, depth + 1, visited)
        tuple.push(`...${formatTypeExpr(rest.type, rest.isArray)}[]`)
      }
      expressions.push(`[${tuple.join(', ')}]`)
    }
    else if (schema.items || types.includes('array')) {
      isArray = true
      if (schema.items && typeof schema.items === 'object') {
        const itemResolved = this.resolve(schema.items, `${hint}Item`, depth + 1, visited)
        arrayElementType = formatTypeExpr(itemResolved.type, itemResolved.isArray)
      }
      else {
        arrayElementType = 'any'
      }
    }
    else if (schema.additionalProperties !== undefined && !parts.propertyKeys.length) {
      if (schema.additionalProperties === false) {
        expressions.push('object')
      }
      else if (schema.additionalProperties === true || !Object.keys(schema.additionalProperties || {}).length) {
        expressions.push('Record<string, any>')
      }
      else {
        const valueResolved = this.resolve(schema.additionalProperties, `${hint}Value`, depth + 1, visited)
        expressions.push(`Record<string, ${formatTypeExpr(valueResolved.type, valueResolved.isArray)}>`)
      }
    }
    // 枚举/常量/联合/条件分支已确定类型时，不再叠加宽泛的基础 type
    else if (!schema.const && !enums?.length && !schema.oneOf && !schema.anyOf && !schema.if && !schema.not) {
      const simple = this.resolveSimpleType(schema, types)
      if (simple)
        expressions.push(simple)
    }

    const result: IResolvedSchema = {
      ...this.emptyResult(),
      ...parts,
      type: isArray ? arrayElementType : joinUnion(expressions),
      isArray,
      enums,
    }
    return this.applyModifiers(result, schema, hint, depth, visited)
  }

  /** 处理 $ref 同级以及 nullable 等修饰符 */
  private applyModifiers(
    base: IResolvedSchema,
    schema: any,
    hint: string,
    depth: number,
    visited: Set<string>,
  ): IResolvedSchema {
    const types = this.getTypes(schema)
    const nullable = schema.nullable === true || types.includes('null')
    const enums = schema.enum && Array.isArray(schema.enum)
      ? schema.enum
      : (schema.const !== undefined ? [schema.const] : base.enums)
    let type = base.type
    let isArray = base.isArray
    if (nullable)
      type = joinUnion([type, 'null'])
    // $ref 同级声明 array / additionalProperties 时允许覆盖元素类型
    if (schema.items && !base.isArray) {
      const resolved = this.resolve(schema.items, `${hint}Item`, depth + 1, visited)
      type = resolved.type
      isArray = true
    }
    return {
      ...base,
      type,
      isArray,
      description: handleDescription(schema.description) || base.description,
      enums,
      readOnly: schema.readOnly ?? base.readOnly,
      writeOnly: schema.writeOnly ?? base.writeOnly,
    }
  }

  private emptyResult(): IResolvedSchema {
    return { type: 'any', isArray: false, required: new Set(), description: '' }
  }

  /** 为内联对象生成具名 interface，避免丢失嵌套结构 */
  private deriveInterface(schema: any, hint: string, depth: number, visited: Set<string>): string | null {
    let name = toInterfaceName(hint)
    if (!name)
      return null
    let index = 2
    while (this.knownNames.has(name) || this.derived.has(name))
      name = `${toInterfaceName(hint)}${index++}`
    this.derived.set(name, { name, properties: [] })
    const resolved = this.resolve(schema, name, depth, visited, false)
    this.derived.set(name, {
      name,
      description: resolved.description || undefined,
      properties: resolved.properties || [],
    })
    return name
  }

  private getTypes(schema: any): string[] {
    if (Array.isArray(schema?.type))
      return schema.type.map((item: any) => String(item))
    return schema?.type ? [String(schema.type)] : []
  }

  private resolveSimpleType(schema: any, types: string[]): string {
    const mapped = types
      .filter(type => type !== 'null')
      .map((type) => {
        // 仅字符串类 format 覆盖 type；数值类 format 遵循 type，避免把 number/integer 降级为 string
        const byFormat = schema.format ? mapFormatType(schema.format, this.typeMap) : ''
        return byFormat || mapBasicType(type, this.typeMap) || ''
      })
      .filter(Boolean)
    return mapped.length ? joinUnion(mapped) : ''
  }

  private getRefTarget(schema: any): { name: string, target: any } | null {
    const ref: string = schema?.originalRef || schema?.$ref || ''
    if (!ref || typeof ref !== 'string')
      return null
    // swagger2openapi 对含中文/«» 的定义名会保留编码后的裸 originalRef，需兼容无前缀形式
    let name = ref
    const prefix = ['#/components/schemas/', '#/definitions/'].find(p => name.startsWith(p))
    if (prefix)
      name = name.slice(prefix.length)
    else if (name.startsWith('#/'))
      name = name.split('/').pop() || ''

    const candidates = [name]
    try {
      const once = decodeURIComponent(name)
      candidates.push(once)
      try {
        candidates.push(decodeURIComponent(once))
      }
      catch {
        // 保留一次解码结果
      }
    }
    catch {
      // 保留原始片段
    }
    const schemas = this.doc?.components?.schemas
    const definitions = this.doc?.definitions
    for (const candidate of candidates) {
      const decoded = candidate.replace(/~1/g, '/').replace(/~0/g, '~')
      const normalized = toInterfaceName(decoded)
      const key = schemas?.[decoded] ? decoded : (definitions?.[decoded] ? decoded : this.nameIndex.get(normalized))
      if (key) {
        const target = schemas?.[key] || definitions?.[key]
        if (target)
          return { name: key, target }
      }
    }
    return null
  }

  /** 合并自身 properties、allOf、dependentSchemas 中的对象属性与必填项 */
  private collectObjectParts(schema: any, hint: string, depth: number, visited: Set<string>) {
    const propertyMap: Record<string, any> = {}
    const required = new Set<string>()
    let propertyKeys: string[] = []

    const merge = (node: any, nextDepth: number, nextVisited: Set<string>) => {
      if (!node || typeof node !== 'object' || nextDepth > MAX_DEPTH)
        return
      const refInfo = this.getRefTarget(node)
      if (refInfo) {
        if (nextVisited.has(refInfo.name))
          return
        const nested = new Set(nextVisited)
        nested.add(refInfo.name)
        merge(refInfo.target, nextDepth + 1, nested)
      }
      Object.assign(propertyMap, node.properties || {})
      propertyKeys = Object.keys(propertyMap)
      ;(Array.isArray(node.required) ? node.required : []).forEach((key: string) => required.add(key))
      if (Array.isArray(node.allOf)) {
        node.allOf.forEach((item: any) => merge(item, nextDepth + 1, nextVisited))
      }
      if (node.dependentSchemas && typeof node.dependentSchemas === 'object') {
        Object.values(node.dependentSchemas).forEach((dep: any) => merge(dep, nextDepth + 1, nextVisited))
      }
    }

    merge(schema, depth, visited)
    const properties = Object.keys(propertyMap).map((key) => {
      const propSchema = propertyMap[key] || {}
      const resolved = this.resolve(propSchema, `${hint}${upperFirst(key)}`, depth + 1, visited)
      const interfaceProp: IInterface = {
        name: key,
        type: resolved.type,
        isArray: resolved.isArray,
        description: resolved.description || undefined,
        enums: resolved.enums as any,
        required: required.has(key) || undefined,
        readOnly: resolved.readOnly || undefined,
        writeOnly: resolved.writeOnly || undefined,
        deprecated: propSchema.deprecated || undefined,
      }
      return interfaceProp
    })
    return { properties, propertyKeys, required }
  }
}

function upperFirst(str: string) {
  return str.slice(0, 1).toUpperCase() + str.slice(1)
}
