export interface ApiResponseObject {
  code?: string
  data?: unknown
  msg?: string
  success?: boolean
  timestamp?: number
  traceId?: string
}
export interface ApiResponseUserResp {
  code?: string
  data?: UserResp
  msg?: string
}
export interface UpdateUserReq {
  /** 姓名 */
  name?: string
}
export interface UploadResult {
  url?: string
}
export interface UserResp {
  extra?: unknown
  /** 主键 */
  id?: number
  /** 姓名 */
  name?: string
  status?: 'ACTIVE' | 'DISABLED'
  tags?: string[]
}
