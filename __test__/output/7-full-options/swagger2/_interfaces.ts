export interface ApiResponseObject {
  code?: string
  data?: unknown
  msg?: string
  success?: boolean
  timestamp?: number
  traceId?: string
}
export interface HappyPlanAddCustomerListReq {
  /** 机器人类型 */
  customerType?: string
  /** 机器人ID */
  id?: number
}
export interface HappyPlanAddCustomerReq {
  /** 待添加机器人数据 */
  addCustomerList?: HappyPlanAddCustomerListReq[]
  /** 日期 */
  dateList?: unknown[]
}
