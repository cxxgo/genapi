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
export function sampleAllPathTenantIdUserIdGet(data: {
  tenantId?: string
  userId?: string
}): Promise<ApiResponseObject> {
  const { tenantId, userId } = data
  return myRequest.get(`/api/sample/all-path/${tenantId}/${userId}`)
}

/** 入参为单个 in body 数组（isArray） */
export function sampleBodyArrayPost(data: UpdateUserReq[]): Promise<ApiResponseObject> {
  return myRequest.post('/api/sample/body-array', data)
}

/** 入参 object 降级 any，出参为 File */
export function sampleBodyObjectPost(data: any): Promise<File> {
  return myRequest.post('/api/sample/body-object', data)
}

/** 有 contentType：multipart/form-data 表单入参 */
export function sampleContentTypePost(data: {
  // 文件
  file?: File
  // 备注
  remark?: string
}): Promise<UploadResult> {
  return myRequest.post('/api/sample/content-type', data, { headers: { 'Content-Type': 'multipart/form-data' } })
}

/** 入参含 in cookie 与 in header，默认签名需排除 */
export function sampleCookieGet(data: { keyword?: string }): Promise<ApiResponseObject> {
  return myRequest.get('/api/sample/cookie', data)
}

/** 路径含下划线与连字符，接口名移除分隔符并将后续字母大写；无入参 */
export function sampleEmptyPathGet(): Promise<ApiResponseObject> {
  return myRequest.get('/api/sample/__empty-path__')
}

/** 入参为 formData 数组（File[] 与 string[]） */
export function sampleFormDataArrayPost(data: { files?: File[]; names?: string[] }): Promise<UploadResult> {
  return myRequest.post('/api/sample/form-data-array', data, { headers: { 'Content-Type': 'multipart/form-data' } })
}

/** 入参既有 in path, 又有 in body（同时含 in query 与 in header） */
export function sampleMixedPathBodyIdPost(data: {
  id?: string
  req?: UpdateUserReq
  status?: string
}): Promise<ApiResponseUserResp> {
  const { id, req, status } = data
  return myRequest.post(`/api/sample/mixed-path-body/${id}`, { req, status })
}

/** 出参为基础类型数组，生成 Promise<string[]> */
export function sampleOutputArrayPrimitiveGet(): Promise<string[]> {
  return myRequest.get('/api/sample/output-array-primitive')
}

/** 出参为基础类型 boolean */
export function sampleOutputBooleanGet(): Promise<boolean> {
  return myRequest.get('/api/sample/output-boolean')
}

/** 响应无 schema 时出参降级为 any */
export function sampleOutputEmptyGet(): Promise<any> {
  return myRequest.get('/api/sample/output-empty')
}

/** 出参为 integer/int64，按 type 映射为 number */
export function sampleOutputInt64Get(): Promise<number> {
  return myRequest.get('/api/sample/output-int64')
}

/** 出参为基础类型 number */
export function sampleOutputNumberGet(): Promise<number> {
  return myRequest.get('/api/sample/output-number')
}

/** 出参为基础类型 string */
export function sampleOutputStringGet(): Promise<string> {
  return myRequest.get('/api/sample/output-string')
}

/** 入参为 in path 与单个 in body interface，请求体直接传 body 对象 */
export function samplePathBodyIdPost(data: { id?: string; req?: UpdateUserReq }): Promise<ApiResponseUserResp> {
  const { id, req } = data
  return myRequest.post(`/api/sample/path-body/${id}`, req)
}

/** 入参覆盖 number、boolean、date-time、枚举与数组 */
export function samplePrimitiveParamsGet(data: {
  createdAt?: string
  enabled?: boolean
  id?: string
  ratio?: number
  status?: 'CLOSED' | 'OPEN'
  tags?: string[]
}): Promise<ApiResponseObject> {
  return myRequest.get('/api/sample/primitive-params', data)
}

/** 入参既有 in query 又有 in body，且含数组与布尔 */
export function sampleQueryBodyPost(data: {
  enabled?: boolean
  page?: number
  req?: UpdateUserReq
  tags?: string[]
}): Promise<ApiResponseObject> {
  return myRequest.post('/api/sample/query-body', data)
}

/** 内容：转办-#转办说明和附件{content,attaches} 评论-#评论内容和附件{content,attaches} 单人（关闭、完成、重启）-#操作对象id和姓名{userId,userName} 整体-无 */
export function sampleSpecialCommentGet(data: {
  // 内容：转办-#转办说明和附件{content,attaches} 评论-#评论内容和附件{content,attaches} 单人（关闭、完成、重启）-#操作对象id和姓名{userId,userName} 整体-无
  note?: string
}): Promise<SpecialCommentResp> {
  return myRequest.get('/api/sample/special-comment', data)
}

/** 入参为枚举，且枚举用于 in path */
export function smsCreateVerificationEnumGet(data: {
  // 唯一标示uuid
  uuid?: string
  // 业务类型
  verificationEnum?:
    | 'ACTIVITY_BINDING'
    | 'AUDIT_PASS'
    | 'AUDIT_REFUSE'
    | 'CHANNEL_LOGIN'
    | 'INVITE_LOGIN'
    | 'LOGIN'
    | 'PHONE_VALIDATE'
    | 'REGISTER'
    | 'RETRIEVE_PASSWORD'
    | 'SUPER_ACCEPT'
    | 'SUPER_TRANSFER'
    | 'UPDATE_PASSWORD'
}): Promise<ApiResponseMapStringObject> {
  const { uuid, verificationEnum } = data
  return myRequest.get(`/api/sms/create/${verificationEnum}`, { uuid })
}

/** 入参为单个 in body（定义引用），路径命中 exclude 规则 */
export function testRecommendBusinessTestPost(data: RecommendBusinessPlanDTO): Promise<ApiResponseObject> {
  return myRequest.post('/api/test/recommendBusinessTest', data)
}

/** 入参含 int32 与 int64，且出参为嵌套模型 */
export function todoEventListGet(data: {
  id?: string
  page?: number
  size?: number
}): Promise<ApiResponseComPageToDoEventResp> {
  return myRequest.get('/api/todo/event/list', data)
}

/** 响应码为 2XX，出参为基础类型数组 */
export function userListGet(): Promise<UserResp[]> {
  return myRequest.get('/api/user/list')
}

/** 同名参数分别声明为 in path 与 in query（path 与 query 同时取值） */
export function usersIdGet(data: {
  // 路径用户 ID
  id?: string
  // 查询条件 ID
  idQuery?: number
}): Promise<ApiResponseObject> {
  const { id, idQuery } = data
  return myRequest.get(`/api/users/${id}`, { id: idQuery })
}
