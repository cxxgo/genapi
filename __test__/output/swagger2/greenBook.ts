const request: any = () => {}
import type { ApiResponseListGreenBookGratefulInfoResp } from './_interfaces.ts'

/** 获取旅客甬道 */
export function greenBookListGratefulInfoGet(): Promise<ApiResponseListGreenBookGratefulInfoResp> {
  return request.get('/api/greenBook/listGratefulInfo')
}
