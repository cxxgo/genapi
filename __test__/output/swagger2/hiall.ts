const request: any = () => {}
import type { ApiResponseComPageContactResp, ContactReq } from './_interfaces.ts'

/** 常用联系人 */
export function hiallOftenContactPost(data: ContactReq): Promise<ApiResponseComPageContactResp> {
  return request.post('/api/hiall/oftenContact', data)
}
