const request: any = () => {}
import type { ApiResponseObject, ApiResponseUserResp, UpdateUserReq, UploadResult } from './_interfaces.ts'

/** 入参全部是 in path（多个路径参数） */
export function apiSampleAllPathTenantIdUserIdGet(
  data: { tenantId?: string; userId?: string },
  config?: any
): Promise<ApiResponseObject> {
  const { tenantId, userId } = data
  return request.get(`/prefix/api/sample/all-path/${tenantId}/${userId}`, undefined, config)
}

/** 入参为单个 in body 数组（isArray） */
export function apiSampleBodyArrayPost(data: UpdateUserReq[], config?: any): Promise<ApiResponseObject> {
  return request.post('/prefix/api/sample/body-array', data, config)
}

/** 入参 object 降级 any，出参为 File */
export function apiSampleBodyObjectPost(data: any, config?: any): Promise<File> {
  return request.post('/prefix/api/sample/body-object', data, config)
}

/** 有 contentType：multipart/form-data 表单入参 */
export function apiSampleContentTypePost(
  data: {
    // 文件
    file?: File
    // 备注
    remark?: string
  },
  config?: any
): Promise<UploadResult> {
  return request.post('/prefix/api/sample/content-type', data, config)
}

/** 入参含 in cookie 与 in header，默认签名需排除 */
export function apiSampleCookieGet(data: { keyword?: string }, config?: any): Promise<ApiResponseObject> {
  return request.get('/prefix/api/sample/cookie', data, config)
}

/** 路径含下划线与连字符，接口名移除分隔符并将后续字母大写；无入参 */
export function apiSampleEmptyPathGet(config?: any): Promise<ApiResponseObject> {
  return request.get('/prefix/api/sample/__empty-path__', undefined, config)
}

/** 入参为 formData 数组（File[] 与 string[]） */
export function apiSampleFormDataArrayPost(
  data: { files?: File[]; names?: string[] },
  config?: any
): Promise<UploadResult> {
  return request.post('/prefix/api/sample/form-data-array', data, config)
}

/** 入参既有 in path, 又有 in body（同时含 in query 与 in header） */
export function apiSampleMixedPathBodyIdPost(
  data: { id?: string; req?: UpdateUserReq; status?: string },
  config?: any
): Promise<ApiResponseUserResp> {
  const { id, req, status } = data
  return request.post(`/prefix/api/sample/mixed-path-body/${id}`, { req, status }, config)
}

/** 出参为基础类型数组，生成 Promise<string[]> */
export function apiSampleOutputArrayPrimitiveGet(config?: any): Promise<string[]> {
  return request.get('/prefix/api/sample/output-array-primitive', undefined, config)
}

/** 入参为 in path 与单个 in body interface，请求体直接传 body 对象 */
export function apiSamplePathBodyIdPost(
  data: { id?: string; req?: UpdateUserReq },
  config?: any
): Promise<ApiResponseUserResp> {
  const { id, req } = data
  return request.post(`/prefix/api/sample/path-body/${id}`, req, config)
}

/** 10 个入参，含 10 个枚举值；覆盖 number、boolean、date-time、枚举与数组 */
export function apiSamplePrimitiveParamsGet(
  data: {
    createdAt?: string
    enabled?: boolean
    id?: number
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
  config?: any
): Promise<ApiResponseObject> {
  return request.get('/prefix/api/sample/primitive-params', data, config)
}

/** 入参既有 in query 又有 in body，且含数组与布尔 */
export function apiSampleQueryBodyPost(
  data: { enabled?: boolean; page?: string; req?: UpdateUserReq; tags?: string[] },
  config?: any
): Promise<ApiResponseObject> {
  return request.post('/prefix/api/sample/query-body', data, config)
}

/** 同名参数分别声明为 in path 与 in query（path 与 query 同时取值） */
export function apiUsersIdGet(
  data: {
    // 路径用户 ID
    id?: string
    // 查询条件 ID
    idQuery?: string
  },
  config?: any
): Promise<ApiResponseObject> {
  const { id, idQuery } = data
  return request.get(`/prefix/api/users/${id}`, { id: idQuery }, config)
}
