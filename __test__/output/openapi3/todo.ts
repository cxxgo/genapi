const request: any = () => {}
import type { ApiResponseComPageToDoEventResp } from './_interfaces.ts'

/** 获取待办操作记录列表 */
export function todoEventListGet(data: {
  id?: string
  page?: number
  size?: number
}): Promise<ApiResponseComPageToDoEventResp> {
  return request.get('/api/todo/event/list', data)
}
