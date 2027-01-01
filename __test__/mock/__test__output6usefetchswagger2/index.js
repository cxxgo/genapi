import Mock from 'better-mock'
import {
  ApiResponseBoolean,
  ApiResponseComPageProjectMemberResp,
  ApiResponseComPageXiLanHuaLieBiao,
  ApiResponseLegalProjectResp,
  ApiResponseObject,
  ApiResponseResumeInfoMobileResp,
  ApiResponseStationADetail,
  ApiResponseVoid,
  EarthDeptMetaRespeFanHuiMoXing,
  SpecialCommentResp,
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

/** 定义名含中文与书名号泛型，需转拼音并规范化 */
export const happyPlanAddCustomerGet = () => Mock.mock(ApiResponseObject())

/** 响应 200 无 schema，出参降级为 any */
export const importBusinessConfigsBusinessKeyGet = () => Mock.mock('')

/** PUT 请求，入参既有 in path 又有 in formData，有 contentType */
export const importBusinessConfigsBusinessKeyPut = () => Mock.mock(ApiResponseVoid())

/** 验证动态路径遮挡 */
export const legalProjectIdGet = () => Mock.mock(ApiResponseLegalProjectResp())

/** 验证动态路径遮挡 */
export const legalProjectIdMembersGet = () => Mock.mock(ApiResponseComPageProjectMemberResp())

/** 路径末尾有斜杠且无入参 */
export const mobilePersonResumeGet = () => Mock.mock(ApiResponseResumeInfoMobileResp())

/** 验证跨站点命中 */
export const mockCollisionIdGet = () => Mock.mock(ApiResponseStationADetail())

/** 入参全部是 in path（多个路径参数） */
export const sampleAllPathTenantIdUserIdGet = () => Mock.mock(ApiResponseObject())

/** 入参为单个 in body 数组（isArray） */
export const sampleBodyArrayPost = () => Mock.mock(ApiResponseObject())

/** 入参 object 降级 any，出参为 File */
export const sampleBodyObjectPost = () => Mock.mock('')

/** 有 contentType：multipart/form-data 表单入参 */
export const sampleContentTypePost = () => Mock.mock(ApiResponseObject())

/** 路径含下划线与连字符，接口名移除分隔符并将后续字母大写；无入参 */
export const sampleEmptyPathGet = () => Mock.mock(ApiResponseObject())

/** 入参为 formData 数组（File[] 与 string[]） */
export const sampleFormDataArrayPost = () => Mock.mock(ApiResponseObject())

/** 入参既有 in path, 又有 in body（同时含 in query 与 in header） */
export const sampleMixedPathBodyIdPost = () => Mock.mock(ApiResponseObject())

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
export const samplePathBodyIdPost = () => Mock.mock(ApiResponseObject())

/** 10 个入参，含 10 个枚举值；覆盖 number、boolean、date-time、枚举与数组 */
export const samplePrimitiveParamsGet = () => Mock.mock(ApiResponseObject())

/** 入参既有 in query 又有 in body，且含数组与布尔 */
export const sampleQueryBodyPost = () => Mock.mock(ApiResponseObject())

/** 内容：转办-#转办说明和附件{content,attaches} 评论-#评论内容和附件{content,attaches} 单人（关闭、完成、重启）-#操作对象id和姓名{userId,userName} 整体-无 */
export const sampleSpecialCommentGet = () => Mock.mock(SpecialCommentResp())

/** 同名参数分别声明为 in path 与 in query（path 与 query 同时取值） */
export const usersIdGet = () => Mock.mock(ApiResponseObject())
