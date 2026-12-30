const request: any = () => {}
import type { ApiResponseVoid } from './_interfaces.ts'

/** 响应 200 无 schema，出参降级为 any */
export function importBusinessConfigsBusinessKeyGet(
  data: {
    // 业务Key
    businessKey?: string
  },
  config?: any
): Promise<unknown> {
  const { businessKey } = data
  return request.get(`/api/import/business-configs/${businessKey}`, undefined, config)
}

/** PUT 请求，入参既有 in path 又有 in formData，有 contentType */
export function importBusinessConfigsBusinessKeyPut(
  data: {
    // 业务Key
    businessKey?: string
    file?: File
  },
  config?: any
): Promise<ApiResponseVoid> {
  const { businessKey, file } = data
  return request.put(`/api/import/business-configs/${businessKey}`, { file }, config)
}
