type MaybeRef<T> = T | { value: T }
type UseFetchOptions = { immediate?: boolean }
const useGet = <T>(_url: string, _data?: unknown, _options?: UseFetchOptions): Promise<T> => Promise.resolve({} as T)
const usePost = <T>(_url: string, _data?: unknown, _options?: UseFetchOptions): Promise<T> => Promise.resolve({} as T)
const usePut = <T>(_url: string, _data?: unknown, _options?: UseFetchOptions): Promise<T> => Promise.resolve({} as T)
const useDelete = <T>(_url: string, _data?: unknown, _options?: UseFetchOptions): Promise<T> => Promise.resolve({} as T)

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
export function sampleAllPathTenantIdUserIdGet(
  data: { tenantId?: string; userId?: string },
  useFetchOptions?: UseFetchOptions
) {
  const { tenantId, userId } = data
  return useGet<ApiResponseObject>(`/api/sample/all-path/${tenantId}/${userId}`, undefined, useFetchOptions)
}

/** 入参为单个 in body 数组（isArray） */
export function sampleBodyArrayPost(data?: MaybeRef<UpdateUserReq[]>, useFetchOptions?: UseFetchOptions) {
  return usePost<ApiResponseObject>(`/api/sample/body-array`, data, useFetchOptions)
}

/** 入参 object 降级 any，出参为 File */
export function sampleBodyObjectPost(data?: MaybeRef<any>, useFetchOptions?: UseFetchOptions) {
  return usePost<File>(`/api/sample/body-object`, data, useFetchOptions)
}

/** 有 contentType：multipart/form-data 表单入参 */
export function sampleContentTypePost(
  data: {
    // 文件
    file?: File
    // 备注
    remark?: string
  },
  useFetchOptions?: UseFetchOptions
) {
  return usePost<UploadResult>(`/api/sample/content-type`, data, useFetchOptions)
}

/** 入参含 in cookie 与 in header，默认签名需排除 */
export function sampleCookieGet(data: { keyword?: string }, useFetchOptions?: UseFetchOptions) {
  return useGet<ApiResponseObject>(`/api/sample/cookie`, data, useFetchOptions)
}

/** 路径含下划线与连字符，接口名移除分隔符并将后续字母大写；无入参 */
export function sampleEmptyPathGet(useFetchOptions?: UseFetchOptions) {
  return useGet<ApiResponseObject>(`/api/sample/__empty-path__`, undefined, useFetchOptions)
}

/** 入参为 formData 数组（File[] 与 string[]） */
export function sampleFormDataArrayPost(data: { files?: File[]; names?: string[] }, useFetchOptions?: UseFetchOptions) {
  return usePost<UploadResult>(`/api/sample/form-data-array`, data, useFetchOptions)
}

/** 入参既有 in path, 又有 in body（同时含 in query 与 in header） */
export function sampleMixedPathBodyIdPost(
  data: { id?: string; req?: UpdateUserReq; status?: string },
  useFetchOptions?: UseFetchOptions
) {
  const { id, req, status } = data
  return usePost<ApiResponseUserResp>(`/api/sample/mixed-path-body/${id}`, { req, status }, useFetchOptions)
}

/** 出参为基础类型数组，生成 Promise<string[]> */
export function sampleOutputArrayPrimitiveGet(useFetchOptions?: UseFetchOptions) {
  return useGet<string[]>(`/api/sample/output-array-primitive`, undefined, useFetchOptions)
}

/** 出参为基础类型 boolean */
export function sampleOutputBooleanGet(useFetchOptions?: UseFetchOptions) {
  return useGet<boolean>(`/api/sample/output-boolean`, undefined, useFetchOptions)
}

/** 响应无 schema 时出参降级为 any */
export function sampleOutputEmptyGet(useFetchOptions?: UseFetchOptions) {
  return useGet<any>(`/api/sample/output-empty`, undefined, useFetchOptions)
}

/** 出参为 integer/int64，按 type 映射为 number */
export function sampleOutputInt64Get(useFetchOptions?: UseFetchOptions) {
  return useGet<number>(`/api/sample/output-int64`, undefined, useFetchOptions)
}

/** 出参为基础类型 number */
export function sampleOutputNumberGet(useFetchOptions?: UseFetchOptions) {
  return useGet<number>(`/api/sample/output-number`, undefined, useFetchOptions)
}

/** 出参为基础类型 string */
export function sampleOutputStringGet(useFetchOptions?: UseFetchOptions) {
  return useGet<string>(`/api/sample/output-string`, undefined, useFetchOptions)
}

/** 入参为 in path 与单个 in body interface，请求体直接传 body 对象 */
export function samplePathBodyIdPost(data: { id?: string; req?: UpdateUserReq }, useFetchOptions?: UseFetchOptions) {
  const { id, req } = data
  return usePost<ApiResponseUserResp>(`/api/sample/path-body/${id}`, req, useFetchOptions)
}

/** 入参覆盖 number、boolean、date-time、枚举与数组 */
export function samplePrimitiveParamsGet(
  data: {
    createdAt?: string
    enabled?: boolean
    id?: string
    ratio?: number
    status?: 'CLOSED' | 'OPEN'
    tags?: string[]
  },
  useFetchOptions?: UseFetchOptions
) {
  return useGet<ApiResponseObject>(`/api/sample/primitive-params`, data, useFetchOptions)
}

/** 入参既有 in query 又有 in body，且含数组与布尔 */
export function sampleQueryBodyPost(
  data: { enabled?: boolean; page?: number; req?: UpdateUserReq; tags?: string[] },
  useFetchOptions?: UseFetchOptions
) {
  return usePost<ApiResponseObject>(`/api/sample/query-body`, data, useFetchOptions)
}

/** 内容：转办-#转办说明和附件{content,attaches} 评论-#评论内容和附件{content,attaches} 单人（关闭、完成、重启）-#操作对象id和姓名{userId,userName} 整体-无 */
export function sampleSpecialCommentGet(
  data: {
    // 内容：转办-#转办说明和附件{content,attaches} 评论-#评论内容和附件{content,attaches} 单人（关闭、完成、重启）-#操作对象id和姓名{userId,userName} 整体-无
    note?: string
  },
  useFetchOptions?: UseFetchOptions
) {
  return useGet<SpecialCommentResp>(`/api/sample/special-comment`, data, useFetchOptions)
}

/** 入参为枚举，且枚举用于 in path */
export function smsCreateVerificationEnumGet(
  data: {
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
  },
  useFetchOptions?: UseFetchOptions
) {
  const { uuid, verificationEnum } = data
  return useGet<ApiResponseMapStringObject>(`/api/sms/create/${verificationEnum}`, { uuid }, useFetchOptions)
}

/** 入参为单个 in body（定义引用），路径命中 exclude 规则 */
export function testRecommendBusinessTestPost(
  data?: MaybeRef<RecommendBusinessPlanDTO>,
  useFetchOptions?: UseFetchOptions
) {
  return usePost<ApiResponseObject>(`/api/test/recommendBusinessTest`, data, useFetchOptions)
}

/** 入参含 int32 与 int64，且出参为嵌套模型 */
export function todoEventListGet(
  data: { id?: string; page?: number; size?: number },
  useFetchOptions?: UseFetchOptions
) {
  return useGet<ApiResponseComPageToDoEventResp>(`/api/todo/event/list`, data, useFetchOptions)
}

/** 响应码为 2XX，出参为基础类型数组 */
export function userListGet(useFetchOptions?: UseFetchOptions) {
  return useGet<UserResp[]>(`/api/user/list`, undefined, useFetchOptions)
}

/** 同名参数分别声明为 in path 与 in query（path 与 query 同时取值） */
export function usersIdGet(
  data: {
    // 路径用户 ID
    id?: string
    // 查询条件 ID
    idQuery?: number
  },
  useFetchOptions?: UseFetchOptions
) {
  const { id, idQuery } = data
  return useGet<ApiResponseObject>(`/api/users/${id}`, { id: idQuery }, useFetchOptions)
}
