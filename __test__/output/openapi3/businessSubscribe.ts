const request: any = () => {}
import type { ApiResponseComPageBusinessPushDetail, BasePageReq } from './_interfaces.ts'

/** 商机分派数量列表 */
export function businessSubscribePushListGet(data: {
  arg0?: BasePageReq
}): Promise<ApiResponseComPageBusinessPushDetail> {
  return request.get('/api/businessSubscribe/pushList', data)
}
