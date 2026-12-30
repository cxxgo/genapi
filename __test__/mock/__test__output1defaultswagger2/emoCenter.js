import Mock from 'better-mock'
import {
  ApiResponseBoolean,
  ApiResponseComPageXiLanHuaLieBiao,
  ApiResponseVoid,
  EarthDeptMetaRespeFanHuiMoXing,
} from './_interfaces'

/** 入参注释含特殊字符与换行，且有枚举 */
export const emoCenterApiEnterpriseListGet = () => Mock.mock(ApiResponseComPageXiLanHuaLieBiao())

/** DELETE 请求，入参为单个 in path（int64） */
export const emoCenterApiV1TastyWorkHistoryIdDelete = () => Mock.mock(ApiResponseBoolean())

/** PUT 请求，入参 body 定义缺失时降级为 any */
export const emoCenterAuthExecutePut = () => Mock.mock(ApiResponseVoid())

/** 入参为 int64 query，出参是数组 */
export const emoCenterEffectiveDeptGet = () =>
  Mock.mock({ 'theArray|1-10': [EarthDeptMetaRespeFanHuiMoXing()] }).theArray
