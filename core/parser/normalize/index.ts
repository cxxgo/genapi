import type { UserConfig } from '../../types'
import { normalizeOpenApi3 } from './openapi3'
import { swagger2ToOpenApi3 } from './swagger2'

export type SpecVersion = 'swagger2' | 'openapi3'

/** 识别接口文档版本 */
export function detectSpec(doc: any, docFormat?: UserConfig['docFormat']): SpecVersion {
  if (docFormat === 'swagger2' || docFormat === 'openapi3')
    return docFormat
  if (doc && typeof doc.openapi === 'string' && doc.openapi.startsWith('3.'))
    return 'openapi3'
  if (doc && String(doc.swagger) === '2.0')
    return 'swagger2'
  throw new Error('不支持的接口文档格式：仅支持 Swagger 2.0 与 OpenAPI 3.x')
}

/** 统一归一化为 OpenAPI 3 结构 */
export async function normalizeSpec(
  doc: any,
  options?: { docFormat?: UserConfig['docFormat'], headers?: Record<string, string>, docUrl?: string },
) {
  const version = detectSpec(doc, options?.docFormat)
  const openapiDoc = version === 'swagger2'
    ? await swagger2ToOpenApi3(doc, options)
    : doc
  return normalizeOpenApi3(openapiDoc, { docUrl: options?.docUrl, headers: options?.headers })
}
