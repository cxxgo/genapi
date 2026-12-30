type MaybeRef<T> = T | { value: T }
type UseFetchOptions = { immediate?: boolean }
const useGet = <T>(_url: string, _data?: unknown, _options?: UseFetchOptions): Promise<T> => Promise.resolve({} as T)
const usePost = <T>(_url: string, _data?: unknown, _options?: UseFetchOptions): Promise<T> => Promise.resolve({} as T)
const usePut = <T>(_url: string, _data?: unknown, _options?: UseFetchOptions): Promise<T> => Promise.resolve({} as T)
const useDelete = <T>(_url: string, _data?: unknown, _options?: UseFetchOptions): Promise<T> => Promise.resolve({} as T)

import type {
  ApiResponseBoolean,
  ApiResponseComPageXiLanHuaLieBiao,
  ApiResponseObject,
  ApiResponseResumeInfoMobileResp,
  ApiResponseVoid,
  EarthDeptMetaRespeFanHuiMoXing,
  HappyPlanAddCustomerReq,
  SpecialCommentResp,
} from './_interfaces.ts'

/** 入参注释含特殊字符与换行，且有枚举 */
export function emoCenterApiEnterpriseListGet(
  data: {
    // 市
    city?: string
    // UN_COOPERATE("未合作"), IN_COOPERATE("合作中"), EXPIRE_COOPERATE("合作到期"), TERMINATE_COOPERATING("终止合作中"), TERMINATE_LOG_OFF("终止待注销"), FORWARD_LOG_OFF("终止已注销"), EXPIRE_LOG_OFF("到期已注销"),
    cooperateStatus?: 'EXPIRE_COOPERATE' | 'IN_COOPERATE' | 'UN_COOPERATE'
  },
  useFetchOptions?: UseFetchOptions
) {
  return useGet<ApiResponseComPageXiLanHuaLieBiao>(`/emo-center/api/enterprise/list`, data, useFetchOptions)
}

/** DELETE 请求，入参为单个 in path（int64） */
export function emoCenterApiV1TastyWorkHistoryIdDelete(data: { id?: string }, useFetchOptions?: UseFetchOptions) {
  const { id } = data
  return useDelete<ApiResponseBoolean>(`/emo-center/api/v1/tasty/work-history/${id}`, undefined, useFetchOptions)
}

/** PUT 请求，入参 body 定义缺失时降级为 any */
export function emoCenterAuthExecutePut(data?: MaybeRef<any>, useFetchOptions?: UseFetchOptions) {
  return usePut<ApiResponseVoid>(`/api/emo-center/auth/execute`, data, useFetchOptions)
}

/** 入参为 int64 query，出参是数组 */
export function emoCenterEffectiveDeptGet(data: { platformEnterpriseId?: string }, useFetchOptions?: UseFetchOptions) {
  return useGet<EarthDeptMetaRespeFanHuiMoXing[]>(`/api/emo-center/effective/dept`, data, useFetchOptions)
}

/** 定义名含中文与书名号泛型，需转拼音并规范化 */
export function happyPlanAddCustomerGet(data?: MaybeRef<HappyPlanAddCustomerReq>, useFetchOptions?: UseFetchOptions) {
  return useGet<ApiResponseObject>(`/api/happyPlan/addCustomer`, data, useFetchOptions)
}

/** 响应 200 无 schema，出参降级为 any */
export function importBusinessConfigsBusinessKeyGet(
  data: {
    // 业务Key
    businessKey?: string
  },
  useFetchOptions?: UseFetchOptions
) {
  const { businessKey } = data
  return useGet<any>(`/api/import/business-configs/${businessKey}`, undefined, useFetchOptions)
}

/** PUT 请求，入参既有 in path 又有 in formData，有 contentType */
export function importBusinessConfigsBusinessKeyPut(
  data: {
    // 业务Key
    businessKey?: string
    file?: File
  },
  useFetchOptions?: UseFetchOptions
) {
  const { businessKey, file } = data
  return usePut<ApiResponseVoid>(`/api/import/business-configs/${businessKey}`, { file }, useFetchOptions)
}

/** 路径末尾有斜杠且无入参 */
export function mobilePersonResumeGet(useFetchOptions?: UseFetchOptions) {
  return useGet<ApiResponseResumeInfoMobileResp>(`/api/mobile/person/resume/`, undefined, useFetchOptions)
}

/** 入参全部是 in path（多个路径参数） */
export function sampleAllPathTenantIdUserIdGet(
  data: { tenantId?: string; userId?: string },
  useFetchOptions?: UseFetchOptions
) {
  const { tenantId, userId } = data
  return useGet<ApiResponseObject>(`/api/sample/all-path/${tenantId}/${userId}`, undefined, useFetchOptions)
}

/** 入参为单个 in body 数组（isArray） */
export function sampleBodyArrayPost(data?: MaybeRef<HappyPlanAddCustomerReq[]>, useFetchOptions?: UseFetchOptions) {
  return usePost<ApiResponseObject>(`/api/sample/body-array`, data, useFetchOptions)
}

/** 入参 object 降级 any，出参为 File */
export function sampleBodyObjectPost(data?: MaybeRef<any>, useFetchOptions?: UseFetchOptions) {
  return usePost<File>(`/api/sample/body-object`, data, useFetchOptions)
}

/** 有 contentType：multipart/form-data 表单入参 */
export function sampleContentTypePost(data: { file?: File; remark?: string }, useFetchOptions?: UseFetchOptions) {
  return usePost<ApiResponseObject>(`/api/sample/content-type`, data, useFetchOptions)
}

/** 路径含下划线与连字符，接口名移除分隔符并将后续字母大写；无入参 */
export function sampleEmptyPathGet(useFetchOptions?: UseFetchOptions) {
  return useGet<ApiResponseObject>(`/api/sample/__empty-path__`, undefined, useFetchOptions)
}

/** 入参为 formData 数组（File[] 与 string[]） */
export function sampleFormDataArrayPost(data: { files?: File[]; names?: string[] }, useFetchOptions?: UseFetchOptions) {
  return usePost<ApiResponseObject>(`/api/sample/form-data-array`, data, useFetchOptions)
}

/** 入参既有 in path, 又有 in body（同时含 in query 与 in header） */
export function sampleMixedPathBodyIdPost(
  data: { id?: string; req?: HappyPlanAddCustomerReq; status?: string },
  useFetchOptions?: UseFetchOptions
) {
  const { id, req, status } = data
  return usePost<ApiResponseObject>(`/api/sample/mixed-path-body/${id}`, { req, status }, useFetchOptions)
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
export function samplePathBodyIdPost(
  data: { id?: string; req?: HappyPlanAddCustomerReq },
  useFetchOptions?: UseFetchOptions
) {
  const { id, req } = data
  return usePost<ApiResponseObject>(`/api/sample/path-body/${id}`, req, useFetchOptions)
}

/** 10 个入参，含 10 个枚举值；覆盖 number、boolean、date-time、枚举与数组 */
export function samplePrimitiveParamsGet(
  data: {
    createdAt?: string
    enabled?: boolean
    id?: string
    keyword?: string
    ratio?: number
    status?:
      | 'CANCELLED'
      | 'CLOSED'
      | 'COMPLETED'
      | 'DRAFT'
      | 'EXPIRED'
      | 'FAILED'
      | 'OPEN'
      | 'PENDING'
      | 'PROCESSING'
      | 'REJECTED'
    tags?: string[]
  },
  useFetchOptions?: UseFetchOptions
) {
  return useGet<ApiResponseObject>(`/api/sample/primitive-params`, data, useFetchOptions)
}

/** 入参既有 in query 又有 in body，且含数组与布尔 */
export function sampleQueryBodyPost(
  data: { enabled?: boolean; page?: number; req?: HappyPlanAddCustomerReq; tags?: string[] },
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
