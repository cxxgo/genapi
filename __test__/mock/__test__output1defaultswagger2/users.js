import Mock from 'better-mock'
import { ApiResponseObject } from './_interfaces'

/** 同名参数分别声明为 in path 与 in query（path 与 query 同时取值） */
export const usersIdGet = () => Mock.mock(ApiResponseObject())
