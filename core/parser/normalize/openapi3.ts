/** 补齐 OpenAPI 3 文档的最小结构，避免后续解析因缺失字段报错 */
export function normalizeOpenApi3(doc: any) {
  if (!doc || typeof doc !== 'object')
    throw new Error('接口文档内容不是有效的对象')
  if (!doc.paths || typeof doc.paths !== 'object')
    doc.paths = {}
  if (!doc.components || typeof doc.components !== 'object')
    doc.components = {}
  if (!doc.components.schemas || typeof doc.components.schemas !== 'object')
    doc.components.schemas = {}
  return doc
}
