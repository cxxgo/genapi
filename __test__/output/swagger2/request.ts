const request: any = () => {}
import type { ApiResponse, TongGuoJuJueApproveReq } from './_interfaces.ts'

/** 通过/拒绝 */
export function requestApprovePost(data: TongGuoJuJueApproveReq): Promise<ApiResponse> {
  return request.post('/api/request/approve', data)
}
