import { toInterfaceName } from '../../utils'

/** 从 $ref 中解析出定义名，兼容 #/definitions/X、#/components/schemas/X 以及含斜杠的非法引用 */
export function resolveRefName(ref?: string): string {
  if (!ref || typeof ref !== 'string')
    return ''
  let name = ref
  const schemaPrefix = ['#/components/schemas/', '#/definitions/'].find(prefix => name.startsWith(prefix))
  if (schemaPrefix)
    name = name.slice(schemaPrefix.length)
  else if (name.startsWith('#/'))
    name = name.split('/').pop() || ''
  try {
    name = decodeURIComponent(name)
  }
  catch {
    // 保留原始片段
  }
  return toInterfaceName(name.replace(/~1/g, '/').replace(/~0/g, '~'))
}

/** 获取 schema 的引用类型名（兼容 swagger2 的 originalRef 与 $ref） */
export function getSchemaRefName(schema?: any): string {
  if (!schema || typeof schema !== 'object')
    return ''
  return resolveRefName(schema.originalRef || schema.$ref)
}

/** 从 OpenAPI 3 的 content 中选取主媒体类型：优先 json，否则取第一个 */
export function selectContent(content?: Record<string, any>): { mediaType: string, media: any } | null {
  if (!content || typeof content !== 'object')
    return null
  const keys = Object.keys(content)
  if (!keys.length)
    return null
  const mediaType = keys.find(key => key === 'application/json')
    || keys.find(key => /^application\/[^+]*\+json$/i.test(key))
    || keys.find(key => /json/i.test(key))
    || keys[0]
  return { mediaType, media: content[mediaType] || {} }
}
