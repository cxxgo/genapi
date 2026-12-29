const request: any = () => {}
import type { ApiResponseKeyBorardRespDuiXiang } from './_interfaces.ts'

/** 铜钱草热气球信息 */
export function keyBorardCatInfoGet(data: {
  // im铜钱草id(优先取imKeyBorardId)
  imKeyBorardId?: string
  isHidden?: boolean
  isHiddenPhone?: boolean
}): Promise<ApiResponseKeyBorardRespDuiXiang> {
  return request.get('/api/keyBorard/catInfo', data)
}
