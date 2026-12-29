import Mock from 'better-mock'
import {
  ApiResponseComPageBusinessPushDetail,
  ApiResponseComPageToDoEventResp,
  ApiResponseMapStringObject,
  ApiResponseUserResp,
  UploadResult,
  UserResp,
} from './_interfaces'

/** 商机分派数量列表 */
export const businessSubscribePushListGet = () => Mock.mock(ApiResponseComPageBusinessPushDetail())

/** 获取校验对象 */
export const smsCreateVerificationEnumGet = () => Mock.mock(ApiResponseMapStringObject())

export const ssoLogoutGet = () => Mock.mock('')

/** 获取待办操作记录列表 */
export const todoEventListGet = () => Mock.mock(ApiResponseComPageToDoEventResp())

/** 用户列表 */
export const userListGet = () => Mock.mock({ 'theArray|1-10': [UserResp()] }).theArray

/** 上传头像 */
export const userUploadPost = () => Mock.mock(UploadResult())

/** 获取用户详情 */
export const userUserIdGet = () => Mock.mock(UserResp())

/** 更新用户 */
export const userUserIdPut = () => Mock.mock(ApiResponseUserResp())
