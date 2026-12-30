import Mock from 'better-mock'
import { ApiResponseComPageToDoEventResp } from './_interfaces'

/** 入参含 int32 与 int64，且出参为嵌套模型 */
export const todoEventListGet = () => Mock.mock(ApiResponseComPageToDoEventResp())
