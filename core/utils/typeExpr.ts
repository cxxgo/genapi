/** 类型表达式工具：支持联合、Record、元组、数组、null 与自定义 interface 名 */

const BASIC_TYPE_SET = new Set(['number', 'string', 'boolean', 'object', 'File', 'any', 'void', 'unknown', 'never', 'null', 'undefined'])

/** 映射出的自定义基础类型，避免被误判为 interface */
export function registerBasicTypes(types?: Record<string, string> | string[]) {
  if (!types)
    return
  const values = Array.isArray(types) ? types : Object.values(types)
  values.forEach((value) => {
    if (value)
      BASIC_TYPE_SET.add(value)
  })
}

/** 判断是否为简单的 interface 名（基础类型或复合表达式不算） */
export function typeIsInterface(type: unknown): type is string {
  return typeof type === 'string' && !!type && !BASIC_TYPE_SET.has(type) && /^[A-Z_$][\w$]*$/i.test(type)
}

/** 将枚举/常量值转成 TS 字面量类型 */
export function literalType(value: unknown): string {
  if (value === null)
    return 'null'
  if (typeof value === 'string')
    return JSON.stringify(value)
  return String(value)
}

/** 按顶层 | 拆分联合类型，忽略括号、数组与 Record 泛型内的 | */
export function splitUnion(expr: string): string[] {
  const result: string[] = []
  let depth = 0
  let start = 0
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i]
    if ('([{<'.includes(ch)) {
      depth++
    }
    else if (')]}>'.includes(ch)) {
      depth--
    }
    else if (ch === '|' && depth === 0) {
      result.push(expr.slice(start, i).trim())
      start = i + 1
    }
  }
  result.push(expr.slice(start).trim())
  return result.filter(Boolean)
}

/** 合并多个类型表达式为联合，any 会吸收整个联合 */
export function joinUnion(types: Array<string | undefined | null>): string {
  const parts: string[] = []
  types.forEach((item) => {
    if (!item)
      return
    splitUnion(item).forEach((part) => {
      if (part && !parts.includes(part))
        parts.push(part)
    })
  })
  if (!parts.length)
    return 'any'
  if (parts.includes('any'))
    return 'any'
  return parts.join(' | ')
}

/** 给元素类型追加 []，联合类型需要加括号 */
export function formatTypeExpr(type: string | undefined, isArray?: boolean): string {
  const base = type || 'any'
  if (!isArray)
    return base
  if (splitUnion(base).length > 1)
    return `(${base})[]`
  return `${base}[]`
}

const IDENTIFIER_RE = /^[A-Z_$][\w$]*$/i
const RECORD_RE = /^Record<string,(.+)>$/

/** 递归规范化单个类型分支，把未知 interface 名降级为 any */
function normalizeBranch(branchRaw: string, validNames: Set<string>): string {
  const branch = branchRaw.trim()
  if (!branch)
    return 'any'
  if (BASIC_TYPE_SET.has(branch) || IDENTIFIER_RE.test(branch)) {
    return IDENTIFIER_RE.test(branch) && !BASIC_TYPE_SET.has(branch)
      ? (validNames.has(branch) ? branch : 'any')
      : branch
  }
  const recordMatch = branch.match(RECORD_RE)
  if (recordMatch)
    return `Record<string, ${normalizeType(recordMatch[1], validNames)}>`

  if (branch.startsWith('(') && branch.endsWith(')'))
    return normalizeType(branch.slice(1, -1), validNames)

  if (branch.endsWith('[]'))
    return formatTypeExpr(normalizeType(branch.slice(0, -2), validNames), true)

  const parenArray = branch.match(/^\((.+)\)\[\]$/)
  if (parenArray)
    return formatTypeExpr(normalizeType(parenArray[1], validNames), true)

  if (branch.startsWith('[') && branch.endsWith(']')) {
    const inner = branch.slice(1, -1)
    if (!inner.trim())
      return '[]'
    return `[${splitTopLevel(inner, ',').map(part => normalizeType(part, validNames)).join(', ')}]`
  }
  if ((branch.startsWith('\'') && branch.endsWith('\'')) || (branch.startsWith('"') && branch.endsWith('"')) || /^-?\d+(\.\d+)?$/.test(branch))
    return branch
  return 'any'
}

function normalizeType(expr: string, validNames: Set<string>): string {
  return joinUnion(splitUnion(expr).map(part => normalizeBranch(part, validNames)))
}

/** 将类型表达式中的 interface 名限定在已生成声明的集合内 */
export function resolveTypeExpr(expr: string | undefined, validNames: Set<string>): string {
  if (!expr)
    return 'any'
  return normalizeType(expr, validNames)
}

function splitTopLevel(expr: string, sep: string): string[] {
  const result: string[] = []
  let depth = 0
  let start = 0
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i]
    if ('([{<'.includes(ch)) {
      depth++
    }
    else if (')]}>'.includes(ch)) {
      depth--
    }
    else if (ch === sep && depth === 0) {
      result.push(expr.slice(start, i).trim())
      start = i + 1
    }
  }
  result.push(expr.slice(start).trim())
  return result
}

/** 提取类型表达式中引用到的 interface 名（仅限 validNames 内的名字） */
export function extractTypeNames(expr: string | undefined, validNames: Set<string>): string[] {
  if (!expr)
    return []
  const found = new Set<string>()
  const visit = (text: string) => {
    splitUnion(text).forEach((branch) => {
      const recordMatch = branch.match(RECORD_RE)
      if (recordMatch) {
        visit(recordMatch[1])
        return
      }
      if (branch.endsWith('[]')) {
        visit(branch.slice(0, -2))
        return
      }
      if (branch.startsWith('[') && branch.endsWith(']')) {
        splitTopLevel(branch.slice(1, -1), ',').forEach(visit)
        return
      }
      const identifier = branch.trim()
      if (IDENTIFIER_RE.test(identifier) && validNames.has(identifier))
        found.add(identifier)
    })
  }
  visit(expr)
  return [...found]
}
