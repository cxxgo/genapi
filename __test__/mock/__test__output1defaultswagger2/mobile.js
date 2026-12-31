import Mock from 'better-mock'
import { ApiResponseResumeInfoMobileResp } from './_interfaces'

/** 路径末尾有斜杠且无入参 */
export const mobilePersonResumeGet = () => Mock.mock(ApiResponseResumeInfoMobileResp())
