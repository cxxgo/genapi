type CustomRequestConfig = { headers?: Record<string, string> }
const myRequest: any = () => {}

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
  config?: CustomRequestConfig
): Promise<ApiResponseComPageXiLanHuaLieBiao> {
  return myRequest.get('/emo-center/api/enterprise/list', data, config)
}

/** DELETE 请求，入参为单个 in path（int64） */
export function emoCenterApiV1TastyWorkHistoryIdDelete(
  data: { id?: string },
  config?: CustomRequestConfig
): Promise<ApiResponseBoolean> {
  const { id } = data
  return myRequest.delete(`/emo-center/api/v1/tasty/work-history/${id}`, undefined, config)
}

/** PUT 请求，入参 body 定义缺失时降级为 any */
export function emoCenterAuthExecutePut(data: any, config?: CustomRequestConfig): Promise<ApiResponseVoid> {
  return myRequest.put('/api/emo-center/auth/execute', data, config)
}

/** 入参为 int64 query，出参是数组 */
export function emoCenterEffectiveDeptGet(
  data: { platformEnterpriseId?: string },
  config?: CustomRequestConfig
): Promise<EarthDeptMetaRespeFanHuiMoXing[]> {
  return myRequest.get('/api/emo-center/effective/dept', data, config)
}

/** 定义名含中文与书名号泛型，需转拼音并规范化 */
export function happyPlanAddCustomerGet(
  data: HappyPlanAddCustomerReq,
  config?: CustomRequestConfig
): Promise<ApiResponseObject> {
  return myRequest.get('/api/happyPlan/addCustomer', data, config)
}

/** 响应 200 无 schema，出参降级为 any */
export function importBusinessConfigsBusinessKeyGet(
  data: {
    // 业务Key
    businessKey?: string
  },
  config?: CustomRequestConfig
): Promise<any> {
  const { businessKey } = data
  return myRequest.get(`/api/import/business-configs/${businessKey}`, undefined, config)
}

/** PUT 请求，入参既有 in path 又有 in formData，有 contentType */
export function importBusinessConfigsBusinessKeyPut(
  data: {
    // 业务Key
    businessKey?: string
    file?: File
  },
  config?: CustomRequestConfig
): Promise<ApiResponseVoid> {
  const { businessKey, file } = data
  return myRequest.put(`/api/import/business-configs/${businessKey}`, { file }, config)
}

/** 路径末尾有斜杠且无入参 */
export function mobilePersonResumeGet(config?: CustomRequestConfig): Promise<ApiResponseResumeInfoMobileResp> {
  return myRequest.get('/api/mobile/person/resume/', undefined, config)
}

/** 入参全部是 in path（多个路径参数） */
export function sampleAllPathTenantIdUserIdGet(
  data: { tenantId?: string; userId?: string },
  config?: CustomRequestConfig
): Promise<ApiResponseObject> {
  const { tenantId, userId } = data
  return myRequest.get(`/api/sample/all-path/${tenantId}/${userId}`, undefined, config)
}

/** 入参为单个 in body 数组（isArray） */
export function sampleBodyArrayPost(
  data: HappyPlanAddCustomerReq[],
  config?: CustomRequestConfig
): Promise<ApiResponseObject> {
  return myRequest.post('/api/sample/body-array', data, config)
}

/** 入参 object 降级 any，出参为 File */
export function sampleBodyObjectPost(data: any, config?: CustomRequestConfig): Promise<File> {
  return myRequest.post('/api/sample/body-object', data, config)
}

/** 有 contentType：multipart/form-data 表单入参 */
export function sampleContentTypePost(
  data: { file?: File; remark?: string },
  config?: CustomRequestConfig
): Promise<ApiResponseObject> {
  return myRequest.post('/api/sample/content-type', data, config)
}

/** 路径含下划线与连字符，接口名移除分隔符并将后续字母大写；无入参 */
export function sampleEmptyPathGet(config?: CustomRequestConfig): Promise<ApiResponseObject> {
  return myRequest.get('/api/sample/__empty-path__', undefined, config)
}

/** 入参为 formData 数组（File[] 与 string[]） */
export function sampleFormDataArrayPost(
  data: { files?: File[]; names?: string[] },
  config?: CustomRequestConfig
): Promise<ApiResponseObject> {
  return myRequest.post('/api/sample/form-data-array', data, config)
}

/** 入参既有 in path, 又有 in body（同时含 in query 与 in header） */
export function sampleMixedPathBodyIdPost(
  data: { id?: string; req?: HappyPlanAddCustomerReq; status?: string },
  config?: CustomRequestConfig
): Promise<ApiResponseObject> {
  const { id, req, status } = data
  return myRequest.post(
    `/api/sample/mixed-path-body/${id}`,
    { req, status },
    { ...config, headers: { 'X-Token': config?.headers?.['XToken'], ...config?.headers } }
  )
}

/** 出参为基础类型数组，生成 Promise<string[]> */
export function sampleOutputArrayPrimitiveGet(config?: CustomRequestConfig): Promise<string[]> {
  return myRequest.get('/api/sample/output-array-primitive', undefined, config)
}

/** 出参为基础类型 boolean */
export function sampleOutputBooleanGet(config?: CustomRequestConfig): Promise<boolean> {
  return myRequest.get('/api/sample/output-boolean', undefined, config)
}

/** 响应无 schema 时出参降级为 any */
export function sampleOutputEmptyGet(config?: CustomRequestConfig): Promise<any> {
  return myRequest.get('/api/sample/output-empty', undefined, config)
}

/** 出参为 integer/int64，按 type 映射为 number */
export function sampleOutputInt64Get(config?: CustomRequestConfig): Promise<number> {
  return myRequest.get('/api/sample/output-int64', undefined, config)
}

/** 出参为基础类型 number */
export function sampleOutputNumberGet(config?: CustomRequestConfig): Promise<number> {
  return myRequest.get('/api/sample/output-number', undefined, config)
}

/** 出参为基础类型 string */
export function sampleOutputStringGet(config?: CustomRequestConfig): Promise<string> {
  return myRequest.get('/api/sample/output-string', undefined, config)
}

/** 入参为 in path 与单个 in body interface，请求体直接传 body 对象 */
export function samplePathBodyIdPost(
  data: { id?: string; req?: HappyPlanAddCustomerReq },
  config?: CustomRequestConfig
): Promise<ApiResponseObject> {
  const { id, req } = data
  return myRequest.post(`/api/sample/path-body/${id}`, req, config)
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
  config?: CustomRequestConfig
): Promise<ApiResponseObject> {
  return myRequest.get('/api/sample/primitive-params', data, {
    ...config,
    headers: {
      'X-Flag': config?.headers?.['XFlag'],
      'X-Retry': config?.headers?.['XRetry'],
      'X-Roles': config?.headers?.['XRoles'],
      ...config?.headers,
    },
  })
}

/** 入参既有 in query 又有 in body，且含数组与布尔 */
export function sampleQueryBodyPost(
  data: { enabled?: boolean; page?: number; req?: HappyPlanAddCustomerReq; tags?: string[] },
  config?: CustomRequestConfig
): Promise<ApiResponseObject> {
  return myRequest.post('/api/sample/query-body', data, config)
}

/** 内容：转办-#转办说明和附件{content,attaches} 评论-#评论内容和附件{content,attaches} 单人（关闭、完成、重启）-#操作对象id和姓名{userId,userName} 整体-无 */
export function sampleSpecialCommentGet(
  data: {
    // 内容：转办-#转办说明和附件{content,attaches} 评论-#评论内容和附件{content,attaches} 单人（关闭、完成、重启）-#操作对象id和姓名{userId,userName} 整体-无
    note?: string
  },
  config?: CustomRequestConfig
): Promise<SpecialCommentResp> {
  return myRequest.get('/api/sample/special-comment', data, config)
}

/** 同名参数分别声明为 in path 与 in query（path 与 query 同时取值） */
export function usersIdGet(
  data: {
    // 路径用户 ID
    id?: string
    // 查询条件 ID
    idQuery?: number
  },
  config?: CustomRequestConfig
): Promise<ApiResponseObject> {
  const { id, idQuery } = data
  return myRequest.get(`/api/users/${id}`, { id: idQuery }, config)
}
