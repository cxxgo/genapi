const request: any = () => {}
import type { UserResp } from './_interfaces.ts'

/** 响应码为 2XX，出参为基础类型数组 */
export function userListGet(config?: any): Promise<UserResp[]> {
  return request.get('/api/user/list', undefined, config)
}
