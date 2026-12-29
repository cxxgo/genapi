const myRequest = () => {}
import type {
  ApiResponseComPageBusinessPushDetail,
  ApiResponseComPageToDoEventResp,
  ApiResponseMapStringObject,
  ApiResponseUserResp,
  BasePageReq,
  UpdateUserReq,
  UploadResult,
  UserResp,
} from './_interfaces.ts'

/** 商机分派数量列表 */
export function businessSubscribePushListGet(data) {
  return myRequest.get('/prefix/api/businessSubscribe/pushList', data)
}

/** 获取校验对象 */
export function smsCreateVerificationEnumGet(data) {
  return myRequest.get('/prefix/api/sms/create/${verificationEnum}', data)
}

/** 后端没写注释 */
export function ssoLogoutGet() {
  return myRequest.get('/prefix/sso/logout')
}

/** 获取待办操作记录列表 */
export function todoEventListGet(data) {
  return myRequest.get('/prefix/api/todo/event/list', data)
}

/** 用户列表 */
export function userListGet() {
  return myRequest.get('/prefix/api/user/list')
}

/** 上传头像 */
export function userUploadPost(data) {
  return myRequest.post('/prefix/api/user/upload', data)
}

/** 获取用户详情 */
export function userUserIdGet(data) {
  const { detail, userId } = data
  return myRequest.get(`/prefix/api/user/${userId}`, data)
}

/** 更新用户 */
export function userUserIdPut(data) {
  const { req, userId } = data
  return myRequest.put(`/prefix/api/user/${userId}`, data)
}
