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
export function emoCenterApiEnterpriseListGet(data: any, config?: any): Promise<ApiResponseComPageXiLanHuaLieBiao> {
  return myRequest.get('/emo-center/api/enterprise/list', data, config)
}

/** DELETE 请求，入参为单个 in path（int64） */
export function emoCenterApiV1TastyWorkHistoryIdDelete(data: any, config?: any): Promise<ApiResponseBoolean> {
  const { id } = data
  return myRequest.delete(`/emo-center/api/v1/tasty/work-history/${id}`, data, config)
}

/** PUT 请求，入参 body 定义缺失时降级为 any */
export function emoCenterAuthExecutePut(data: any, config?: any): Promise<ApiResponseVoid> {
  return myRequest.put('/api/emo-center/auth/execute', data, config)
}

/** 入参为 int64 query，出参是数组 */
export function emoCenterEffectiveDeptGet(data: any, config?: any): Promise<EarthDeptMetaRespeFanHuiMoXing[]> {
  return myRequest.get('/api/emo-center/effective/dept', data, config)
}

/** 定义名含中文与书名号泛型，需转拼音并规范化 */
export function happyPlanAddCustomerGet(data: any, config?: any): Promise<ApiResponseObject> {
  return myRequest.get('/api/happyPlan/addCustomer', data, config)
}

/** 响应 200 无 schema，出参降级为 any */
export function importBusinessConfigsBusinessKeyGet(data: any, config?: any): Promise<any> {
  const { businessKey } = data
  return myRequest.get(`/api/import/business-configs/${businessKey}`, data, config)
}

/** PUT 请求，入参既有 in path 又有 in formData，有 contentType */
export function importBusinessConfigsBusinessKeyPut(data: any, config?: any): Promise<ApiResponseVoid> {
  const { businessKey } = data
  return myRequest.put(`/api/import/business-configs/${businessKey}`, data, config)
}

/** 路径末尾有斜杠且无入参 */
export function mobilePersonResumeGet(data: any, config?: any): Promise<ApiResponseResumeInfoMobileResp> {
  return myRequest.get('/api/mobile/person/resume/', data, config)
}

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
export function sampleContentTypePost(data: any, config?: any): Promise<ApiResponseObject> {
  return myRequest.post('/api/sample/content-type', data, config)
}

/** 无入参 */
export function sampleEmptyGet(data: any, config?: any): Promise<ApiResponseObject> {
  return myRequest.get('/api/sample/empty', data, config)
}

/** 入参为 formData 数组（File[] 与 string[]） */
export function sampleFormDataArrayPost(data: any, config?: any): Promise<ApiResponseObject> {
  return myRequest.post('/api/sample/form-data-array', data, config)
}

/** 入参既有 in path, 又有 in body（同时含 in query 与 in header） */
export function sampleMixedPathBodyIdPost(data: any, config?: any): Promise<ApiResponseObject> {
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

/** 同名参数分别声明为 in path 与 in query（path 与 query 同时取值） */
export function usersIdGet(data: any, config?: any): Promise<ApiResponseObject> {
  const { id } = data
  return myRequest.get(`/api/users/${id}`, data, config)
}
