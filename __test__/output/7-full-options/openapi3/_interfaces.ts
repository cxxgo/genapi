export interface ApiResponseObject {
  code?: string
  data?: any
  success?: boolean
  timestamp?: number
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
  extra?: any
  /** 主键 */
  id?: number
  /** 姓名 */
  name?: string
  status?: 'ACTIVE' | 'DISABLED'
  tags?: string[]
}
