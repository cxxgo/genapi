import Mock from 'better-mock'
import { ApiResponseComPageProjectMemberResp, ApiResponseLegalProjectResp } from './_interfaces'

/** 验证动态路径命中 */
export const legalProjectIdGet = () => Mock.mock(ApiResponseLegalProjectResp())

/** 验证动态路径命中 */
export const legalProjectIdMembersGet = () => Mock.mock(ApiResponseComPageProjectMemberResp())
