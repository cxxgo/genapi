import Mock from 'better-mock'
import { ApiResponseMapStringObject } from './_interfaces'

/** 入参为枚举，且枚举用于 in path */
export const smsCreateVerificationEnumGet = () => Mock.mock(ApiResponseMapStringObject())
