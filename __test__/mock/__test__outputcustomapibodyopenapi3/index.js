import Mock from 'better-mock'
import {
  ApiResponseComPageToDoEventResp,
  ApiResponseMapStringObject,
  ApiResponseObject,
  ApiResponseUserResp,
  UploadResult,
  UserResp,
} from './_interfaces'

/** 入参全部是 in path（多个路径参数） */
export const sampleAllPathTenantIdUserIdGet = () => Mock.mock(ApiResponseObject())

/** 入参为单个 in body 数组（isArray） */
export const sampleBodyArrayPost = () => Mock.mock(ApiResponseObject())

/** 入参 object 降级 any，出参为 File */
export const sampleBodyObjectPost = () => Mock.mock('')

/** 有 contentType：multipart/form-data 表单入参 */
export const sampleContentTypePost = () => Mock.mock(UploadResult())

/** 入参含 in cookie 与 in header，默认签名需排除 */
export const sampleCookieGet = () => Mock.mock(ApiResponseObject())

/** 无入参 */
export const sampleEmptyGet = () => Mock.mock(ApiResponseObject())

/** 入参为 formData 数组（File[] 与 string[]） */
export const sampleFormDataArrayPost = () => Mock.mock(UploadResult())

/** 入参既有 in path, 又有 in body（同时含 in query 与 in header） */
export const sampleMixedPathBodyIdPost = () => Mock.mock(ApiResponseUserResp())

/** 出参为基础类型数组，outputInterface 暂降级为 any */
export const sampleOutputArrayPrimitiveGet = () => Mock.mock({ 'theArray|1-10': [''] }).theArray

/** 出参为基础类型 boolean */
export const sampleOutputBooleanGet = () => Mock.mock('@boolean')

/** 响应无 schema 时出参降级为 any */
export const sampleOutputEmptyGet = () => Mock.mock('')

/** 出参为 integer/int64，按 type 映射为 number */
export const sampleOutputInt64Get = () => Mock.mock('@integer(3,1000)')

/** 出参为基础类型 number */
export const sampleOutputNumberGet = () => Mock.mock('@integer(3,1000)')

/** 出参为基础类型 string */
export const sampleOutputStringGet = () => Mock.mock('@string(5,50)')

/** 入参覆盖 number、boolean、date-time、枚举与数组 */
export const samplePrimitiveParamsGet = () => Mock.mock(ApiResponseObject())

/** 入参既有 in query 又有 in body，且含数组与布尔 */
export const sampleQueryBodyPost = () => Mock.mock(ApiResponseObject())

/** 入参为枚举，且 URL 含未声明为 path 的模板变量 */
export const smsCreateVerificationEnumGet = () => Mock.mock(ApiResponseMapStringObject())

/** 入参为单个 in body（定义引用），路径命中 exclude 规则 */
export const testRecommendBusinessTestPost = () => Mock.mock(ApiResponseObject())

/** 入参含 int32 与 int64，且出参为嵌套模型 */
export const todoEventListGet = () => Mock.mock(ApiResponseComPageToDoEventResp())

/** 响应码为 2XX，出参为基础类型数组 */
export const userListGet = () => Mock.mock({ 'theArray|1-10': [UserResp()] }).theArray
