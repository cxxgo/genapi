const myRequest: any = () => {}
import type {
  ApiResponseComPageToDoEventResp,
  ApiResponseMapStringObject,
  ApiResponseObject,
  ApiResponseUserResp,
  RecommendBusinessPlanDTO,
  SpecialCommentResp,
  UpdateUserReq,
  UploadResult,
  UserResp,
} from './_interfaces.ts'

/** 入参全部是 in path（多个路径参数） */
export function sampleAllPathTenantIdUserIdGet(data: any, config?: any): Promise<ApiResponseObject> {
  const { tenantId, userId } = data
  return myRequest.get(`/api/sample/all-path/${tenantId}/${userId}`, data, config)
}

/** 入参为单个 in body 数组（isArray） */
export function sampleBodyArrayPost(data: any, config?: any): Promise<ApiResponseObject> {
  return myRequest.post('/api/sample/body-array', data, config)
}

/** 入参 object 降级 any，出参为 File */
export function sampleBodyObjectPost(data: any, config?: any): Promise<File> {
  return myRequest.post('/api/sample/body-object', data, config)
}

/** 有 contentType：multipart/form-data 表单入参 */
export function sampleContentTypePost(data: any, config?: any): Promise<UploadResult> {
  return myRequest.post('/api/sample/content-type', data, config)
}

/** 入参含 in cookie 与 in header，默认签名需排除 */
export function sampleCookieGet(data: any, config?: any): Promise<ApiResponseObject> {
  const { XTraceId } = data
  return myRequest.get('/api/sample/cookie', data, {
    ...config,
    headers: { 'X-Trace-Id': XTraceId, ...config?.headers },
  })
}

/** 无入参 */
export function sampleEmptyGet(data: any, config?: any): Promise<ApiResponseObject> {
  return myRequest.get('/api/sample/empty', data, config)
}

/** 入参为 formData 数组（File[] 与 string[]） */
export function sampleFormDataArrayPost(data: any, config?: any): Promise<UploadResult> {
  return myRequest.post('/api/sample/form-data-array', data, config)
}

/** 入参既有 in path, 又有 in body（同时含 in query 与 in header） */
export function sampleMixedPathBodyIdPost(data: any, config?: any): Promise<ApiResponseUserResp> {
  const { id, XToken } = data
  return myRequest.post(`/api/sample/mixed-path-body/${id}`, data, {
    ...config,
    headers: { 'X-Token': XToken, ...config?.headers },
  })
}

/** 出参为基础类型数组，生成 Promise<string[]> */
export function sampleOutputArrayPrimitiveGet(data: any, config?: any): Promise<string[]> {
  return myRequest.get('/api/sample/output-array-primitive', data, config)
}

/** 出参为基础类型 boolean */
export function sampleOutputBooleanGet(data: any, config?: any): Promise<boolean> {
  return myRequest.get('/api/sample/output-boolean', data, config)
}

/** 响应无 schema 时出参降级为 any */
export function sampleOutputEmptyGet(data: any, config?: any): Promise<any> {
  return myRequest.get('/api/sample/output-empty', data, config)
}

/** 出参为 integer/int64，按 type 映射为 number */
export function sampleOutputInt64Get(data: any, config?: any): Promise<number> {
  return myRequest.get('/api/sample/output-int64', data, config)
}

/** 出参为基础类型 number */
export function sampleOutputNumberGet(data: any, config?: any): Promise<number> {
  return myRequest.get('/api/sample/output-number', data, config)
}

/** 出参为基础类型 string */
export function sampleOutputStringGet(data: any, config?: any): Promise<string> {
  return myRequest.get('/api/sample/output-string', data, config)
}

/** 入参覆盖 number、boolean、date-time、枚举与数组 */
export function samplePrimitiveParamsGet(data: any, config?: any): Promise<ApiResponseObject> {
  const { XFlag, XRetry, XRoles } = data
  return myRequest.get('/api/sample/primitive-params', data, {
    ...config,
    headers: { 'X-Flag': XFlag, 'X-Retry': XRetry, 'X-Roles': XRoles, ...config?.headers },
  })
}

/** 入参既有 in query 又有 in body，且含数组与布尔 */
export function sampleQueryBodyPost(data: any, config?: any): Promise<ApiResponseObject> {
  return myRequest.post('/api/sample/query-body', data, config)
}

/** 内容：转办-#转办说明和附件{content,attaches} 评论-#评论内容和附件{content,attaches} 单人（关闭、完成、重启）-#操作对象id和姓名{userId,userName} 整体-无 */
export function sampleSpecialCommentGet(data: any, config?: any): Promise<SpecialCommentResp> {
  return myRequest.get('/api/sample/special-comment', data, config)
}

/** 入参为枚举，且枚举用于 in path */
export function smsCreateVerificationEnumGet(data: any, config?: any): Promise<ApiResponseMapStringObject> {
  const { verificationEnum } = data
  return myRequest.get(`/api/sms/create/${verificationEnum}`, data, config)
}

/** 入参为单个 in body（定义引用），路径命中 exclude 规则 */
export function testRecommendBusinessTestPost(data: any, config?: any): Promise<ApiResponseObject> {
  return myRequest.post('/api/test/recommendBusinessTest', data, config)
}

/** 入参含 int32 与 int64，且出参为嵌套模型 */
export function todoEventListGet(data: any, config?: any): Promise<ApiResponseComPageToDoEventResp> {
  return myRequest.get('/api/todo/event/list', data, config)
}

/** 响应码为 2XX，出参为基础类型数组 */
export function userListGet(data: any, config?: any): Promise<UserResp[]> {
  return myRequest.get('/api/user/list', data, config)
}

/** 同名参数分别声明为 in path 与 in query（path 与 query 同时取值） */
export function usersIdGet(data: any, config?: any): Promise<ApiResponseObject> {
  const { id } = data
  return myRequest.get(`/api/users/${id}`, data, config)
}
