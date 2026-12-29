import Mock from 'better-mock'
import { ApiResponseComPageToDoEventResp } from './_interfaces'

/** 获取待办操作记录列表 */
export const todoEventListGet = () => Mock.mock(ApiResponseComPageToDoEventResp())
