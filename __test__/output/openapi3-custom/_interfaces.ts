export interface ApiResponseComPageBusinessPushDetail {
  code?: number
  data?: ComPageBusinessPushDetail
  msg?: string
  success?: boolean
  timestamp?: number
  traceId?: string
}
export interface ApiResponseComPageToDoEventResp {
  code?: number
  data?: ComPageToDoEventResp
  msg?: string
  success?: boolean
  timestamp?: number
  traceId?: string
}
export interface ApiResponseMapStringObject {
  code?: number
  data?: any
  msg?: string
  success?: boolean
  timestamp?: number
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
  id?: number
  json?: JSONObject
  /** 计划推送数量 */
  planPushNum?: number
  /** 已推送数量 */
  pushedNum?: number
  /** 备注 */
  remark?: string
  /** 规则设置时间 */
  ruleSettingTime?: Date
}
export interface ComPageBusinessPushDetail {
  current?: number
  records?: BusinessPushDetail[]
  size?: number
  total?: number
}
export interface ComPageToDoEventResp {
  current?: number
  records?: ToDoEventResp[]
  size?: number
  total?: number
}
export interface JSONObject {
  empty?: boolean
  innerMap?: any
}
export interface ToDoEventResp {
  /** 创建事件 */
  created?: Date
  /** 事件ID */
  id?: number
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
  operatorId?: number
  payload?: any
  /** 待办ID */
  toDoId?: number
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
