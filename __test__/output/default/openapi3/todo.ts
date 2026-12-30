const request: any = () => {}
import type { ApiResponseComPageToDoEventResp } from './_interfaces.ts'

/** 入参含 int32 与 int64，且出参为嵌套模型 */
export function todoEventListGet(
  data: { id?: string; page?: number; size?: number },
  config?: any
): Promise<ApiResponseComPageToDoEventResp> {
  return request.get('/api/todo/event/list', data, config)
}
