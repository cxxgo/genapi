import { splitUnion } from '../utils/typeExpr'

export interface IMockBranch {
  kind: 'interface' | 'primitive' | 'map' | 'literal' | 'array' | 'any'
  name?: string
  type?: string
  value?: string
  inner?: string
}

const PRIMITIVES = new Set(['string', 'number', 'boolean', 'File', 'any', 'object', 'void', 'unknown'])
const RECORD_RE = /^Record<string,(.+)>$/
const LITERAL_STR_RE = /^'(.*)'$|^"(.*)"$/

/** 从类型表达式中挑选一个可生成 mock 的分支，优先选择 interface 分支 */
export function pickMockBranch(expr: string | undefined, validNames: Set<string>): IMockBranch {
  if (!expr)
    return { kind: 'any' }
  const candidates = splitUnion(expr).filter(part => part !== 'null' && part !== 'undefined')
  if (!candidates.length)
    return { kind: 'any' }
  const branch = candidates.find(part => validNames.has(part)) || candidates[0]
  const recordMatch = branch.match(RECORD_RE)
  if (recordMatch)
    return { kind: 'map', inner: recordMatch[1] }

  if (validNames.has(branch))
    return { kind: 'interface', name: branch }

  if (PRIMITIVES.has(branch))
    return { kind: 'primitive', type: branch }

  const strMatch = branch.match(LITERAL_STR_RE)
  if (strMatch)
    return { kind: 'literal', value: JSON.stringify(strMatch[1] ?? strMatch[2]) }

  if (/^-?\d+(\.\d+)?$/.test(branch) || branch === 'true' || branch === 'false')
    return { kind: 'literal', value: branch }

  if (branch.endsWith('[]'))
    return { kind: 'array', inner: branch.slice(0, -2) }

  if (branch.startsWith('[') && branch.endsWith(']')) {
    const inner = branch.slice(1, -1).split(',')[0]?.trim().replace(/^\.\.\./, '')
    return inner ? { kind: 'array', inner } : { kind: 'any' }
  }
  return { kind: 'any' }
}
