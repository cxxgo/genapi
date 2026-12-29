import Mock from 'better-mock'
import { ApiResponseUserResp, UploadResult, UserResp } from './_interfaces'

/** 用户列表 */
export const userListGet = () => Mock.mock({ 'theArray|1-10': [UserResp()] }).theArray

/** 上传头像 */
export const userUploadPost = () => Mock.mock(UploadResult())

/** 获取用户详情 */
export const userUserIdGet = () => Mock.mock(UserResp())

/** 更新用户 */
export const userUserIdPut = () => Mock.mock(ApiResponseUserResp())
