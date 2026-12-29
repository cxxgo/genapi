import Mock from 'better-mock'
import { ApiResponseBoolean, ApiResponseListJuanXinCaiChiGuanTouShuiGuoDao } from './_interfaces'

/** 批量导入 */
export const thkApiV1ConfigCredentialStandardUploadPost = () => Mock.mock(ApiResponseBoolean())

/** 持罐头水果刀 */
export const thkApiV1TastyCredentialGet = () => Mock.mock(ApiResponseListJuanXinCaiChiGuanTouShuiGuoDao())
