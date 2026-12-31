import Mock from 'better-mock'
import { ApiResponseObject, ApiResponseUserResp, UploadResult } from './_interfaces'

/** 入参全部是 in path（多个路径参数） */
export const apiSampleAllPathTenantIdUserIdGet = () => Mock.mock(ApiResponseObject())

/** 入参为单个 in body 数组（isArray） */
export const apiSampleBodyArrayPost = () => Mock.mock(ApiResponseObject())

/** 入参 object 降级 any，出参为 File */
export const apiSampleBodyObjectPost = () => Mock.mock('')

/** 有 contentType：multipart/form-data 表单入参 */
export const apiSampleContentTypePost = () => Mock.mock(UploadResult())

/** 入参含 in cookie 与 in header，默认签名需排除 */
export const apiSampleCookieGet = () => Mock.mock(ApiResponseObject())

/** 路径含下划线与连字符，接口名移除分隔符并将后续字母大写；无入参 */
export const apiSampleEmptyPathGet = () => Mock.mock(ApiResponseObject())

/** 入参为 formData 数组（File[] 与 string[]） */
export const apiSampleFormDataArrayPost = () => Mock.mock(UploadResult())

/** 入参既有 in path, 又有 in body（同时含 in query 与 in header） */
export const apiSampleMixedPathBodyIdPost = () => Mock.mock(ApiResponseUserResp())

/** 出参为基础类型数组，生成 Promise<string[]> */
export const apiSampleOutputArrayPrimitiveGet = () => Mock.mock({ 'theArray|1-10': ['@string(5,50)'] }).theArray

/** 入参为 in path 与单个 in body interface，请求体直接传 body 对象 */
export const apiSamplePathBodyIdPost = () => Mock.mock(ApiResponseUserResp())

/** 10 个入参，含 10 个枚举值；覆盖 number、boolean、date-time、枚举与数组 */
export const apiSamplePrimitiveParamsGet = () => Mock.mock(ApiResponseObject())

/** 入参既有 in query 又有 in body，且含数组与布尔 */
export const apiSampleQueryBodyPost = () => Mock.mock(ApiResponseObject())

/** 同名参数分别声明为 in path 与 in query（path 与 query 同时取值） */
export const apiUsersIdGet = () => Mock.mock(ApiResponseObject())
