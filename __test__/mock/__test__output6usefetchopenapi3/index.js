import Mock from 'better-mock'
import {
  ApiResponseComPageProjectMemberResp,
  ApiResponseComPageToDoEventResp,
  ApiResponseLegalProjectResp,
  ApiResponseMapStringObject,
  ApiResponseObject,
  ApiResponseStationBDetail,
  ApiResponseUserResp,
  EdgeComposition,
  EdgeLeaf,
  Ext1ExternalRoot,
  SpecialCommentResp,
  UploadResult,
  UserResp,
} from './_interfaces'

/** path 级参数与操作级同名覆盖、参数 $ref/content、requestBody $ref、201 与 default 响应及 +json 媒体类型 */
export const edgeCompositionPut = () => Mock.mock(EdgeComposition())

/** 路径参数 $ref 与外部文件 $ref 双向引用 */
export const edgeExternalIdDelete = () => Mock.mock(Ext1ExternalRoot())

/** HEAD 方法与无 content 的 204/default 响应 */
export const edgeHeadHead = () => Mock.mock('')

/** OPTIONS 方法、表单请求体与 responses/headers $ref 多媒体类型 */
export const edgeOptionsOptions = () => Mock.mock(EdgeComposition())

/** 202 响应与顶层 oneOf 联合 schema */
export const edgeTopTypesPatch = () => Mock.mock(EdgeLeaf())

/** TRACE 方法、二进制请求体与顶层数组 schema 出参 */
export const edgeTraceTrace = () => Mock.mock({ 'theArray|1-10': [EdgeLeaf()] }).theArray

/** 验证动态路径命中 */
export const legalProjectIdGet = () => Mock.mock(ApiResponseLegalProjectResp())

/** 验证动态路径命中 */
export const legalProjectIdMembersGet = () => Mock.mock(ApiResponseComPageProjectMemberResp())

/** 验证跨站点命中 */
export const mockCollisionSpecialGet = () => Mock.mock(ApiResponseStationBDetail())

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

/** 路径含下划线与连字符，接口名移除分隔符并将后续字母大写；无入参 */
export const sampleEmptyPathGet = () => Mock.mock(ApiResponseObject())

/** 入参为 formData 数组（File[] 与 string[]） */
export const sampleFormDataArrayPost = () => Mock.mock(UploadResult())

/** 入参既有 in path, 又有 in body（同时含 in query 与 in header） */
export const sampleMixedPathBodyIdPost = () => Mock.mock(ApiResponseUserResp())

/** 出参为基础类型数组，生成 Promise<string[]> */
export const sampleOutputArrayPrimitiveGet = () => Mock.mock({ 'theArray|1-10': ['@string(5,50)'] }).theArray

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

/** 入参为 in path 与单个 in body interface，请求体直接传 body 对象 */
export const samplePathBodyIdPost = () => Mock.mock(ApiResponseUserResp())

/** 10 个入参，含 10 个枚举值；覆盖 number、boolean、date-time、枚举与数组 */
export const samplePrimitiveParamsGet = () => Mock.mock(ApiResponseObject())

/** 入参既有 in query 又有 in body，且含数组与布尔 */
export const sampleQueryBodyPost = () => Mock.mock(ApiResponseObject())

/** 内容：转办-#转办说明和附件{content,attaches} 评论-#评论内容和附件{content,attaches} 单人（关闭、完成、重启）-#操作对象id和姓名{userId,userName} 整体-无 */
export const sampleSpecialCommentGet = () => Mock.mock(SpecialCommentResp())

/** 入参为枚举，且枚举用于 in path */
export const smsCreateVerificationEnumGet = () => Mock.mock(ApiResponseMapStringObject())

/** 入参为单个 in body（定义引用），路径命中 exclude 规则 */
export const testRecommendBusinessTestPost = () => Mock.mock(ApiResponseObject())

/** 入参含 int32 与 int64，且出参为嵌套模型 */
export const todoEventListGet = () => Mock.mock(ApiResponseComPageToDoEventResp())

/** 响应码为 2XX，出参为基础类型数组 */
export const userListGet = () => Mock.mock({ 'theArray|1-10': [UserResp()] }).theArray

/** 同名参数分别声明为 in path 与 in query（path 与 query 同时取值） */
export const usersIdGet = () => Mock.mock(ApiResponseObject())
