import Mock from 'better-mock'
import { ApiResponse, ApiResponseObject } from './_interfaces'

export const testGetGet = () => Mock.mock(ApiResponseObject())

export const testRecommendBusinessTestPost = () => Mock.mock(ApiResponseObject())

/** 查询附近项目商机 */
export const testSearchBusinessProjectDistinceGet = () => Mock.mock(ApiResponse())

export const testUpdateEsDataBatchGet = () => Mock.mock(ApiResponse())
