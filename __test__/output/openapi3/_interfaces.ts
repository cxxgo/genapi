export interface ApiResponse {
  code?: number
  data?: any
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponseComPageBusinessPushDetail {
  code?: number
  data?: ComPageBusinessPushDetail
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponseComPageToDoEventResp {
  code?: number
  data?: ComPageToDoEventResp
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponseMapStringObject {
  code?: number
  data?: any
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponseObject {
  code?: number
  data?: any
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponseUserResp {
  code?: number
  data?: UserResp
  msg?: string
}
export interface BasePageReq {
  page?: number
  size?: number
}
export interface BusinessPushDetail {
  /** 商机类型 ENTERPRISE PERSON PROJECT */
  businessType?: string
  /** 是否生效 0未生效 1已生效 */
  enable?: number
  id?: string
  json?: JSONObject
  /** 计划推送数量 */
  planPushNum?: number
  /** 已推送数量 */
  pushedNum?: number
  /** 备注 */
  remark?: string
  /** 规则设置时间 */
  ruleSettingTime?: string
}
export interface ComPageBusinessPushDetail {
  current?: string
  records?: BusinessPushDetail[]
  size?: string
  total?: string
}
export interface ComPageToDoEventResp {
  current?: string
  records?: ToDoEventResp[]
  size?: string
  total?: string
}
export interface JSONObject {
  empty?: boolean
  innerMap?: any
}
export interface RecommendBusinessPlanDTO {
  currentCount?: number
  distance?: string
  handlerId?: string
  handlerName?: string
  maxCount?: number
  planDate?: string
  tenantId?: string
}
export interface ToDoEventResp {
  /** 创建事件 */
  created?: string
  /** 事件ID */
  id?: string
  /** 事件类型: CREATED-创建，CREATED_SUB-创建子待办，FORWARD-转办，UPDATED-更新，FINISHED-完成，REOPENED-重启，COMMENTED-评论，DELETED-删除，CLOSED-关闭 */
  identifier?:
    | 'CLOSED'
    | 'COMMENTED'
    | 'CREATED'
    | 'CREATED_SUB'
    | 'DELETED'
    | 'FINISHED'
    | 'FORWARDED'
    | 'REOPENED'
    | 'UPDATED'
  /** 操作人姓名 */
  operator?: string
  /** 操作人头像 */
  operatorAvatar?: string
  /** 操作人ID */
  operatorId?: string
  payload?: any
  /** 待办ID */
  toDoId?: string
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
  id?: string
  /** 姓名 */
  name?: string
  status?: 'ACTIVE' | 'DISABLED'
  tags?: string[]
}
