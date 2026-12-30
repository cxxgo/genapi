import Mock from 'better-mock'
import { UserResp } from './_interfaces'

/** 响应码为 2XX，出参为基础类型数组 */
export const userListGet = () => Mock.mock({ 'theArray|1-10': [UserResp()] }).theArray
