import Mock from 'better-mock'
import { ApiResponseObject } from './_interfaces'

/** 入参为单个 in body（定义引用），路径命中 exclude 规则 */
export const testRecommendBusinessTestPost = () => Mock.mock(ApiResponseObject())
