const request: any = () => {}
import type { ApiResponseUserResp, UpdateUserReq, UploadResult, UserResp } from './_interfaces.ts'

/** 用户列表 */
export function userListGet(): Promise<UserResp[]> {
  return request.get('/api/user/list')
}

/** 上传头像 */
export function userUploadPost(data?: any): Promise<UploadResult> {
  return request.post('/api/user/upload', data, { headers: { 'Content-Type': 'multipart/form-data' } })
}

/** 获取用户详情 */
export function userUserIdGet(data: { detail?: boolean; userId?: string }): Promise<UserResp> {
  const { detail, userId } = data
  return request.get(`/api/user/${userId}`, { detail })
}

/** 更新用户 */
export function userUserIdPut(data: { req?: UpdateUserReq; userId?: string }): Promise<ApiResponseUserResp> {
  const { req, userId } = data
  return request.put(`/api/user/${userId}`, req)
}
