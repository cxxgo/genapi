import Mock from 'better-mock'
import { ApiResponseMapStringObject } from './_interfaces'

/** 入参为枚举，且 URL 含未声明为 path 的模板变量 */
export const smsCreateVerificationEnumGet = () => Mock.mock(ApiResponseMapStringObject())
