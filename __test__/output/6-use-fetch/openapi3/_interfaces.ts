export interface ApiResponseComPageToDoEventResp {
  code?: number
  data?: ComPageToDoEventResp
  timestamp?: string
}
export interface ApiResponseMapStringObject {
  code?: number
  data?: any
}
export interface ApiResponseObject {
  code?: number
  data?: any
  success?: boolean
  timestamp?: string
}
export interface ApiResponseUserResp {
  code?: number
  data?: UserResp
  msg?: string
}
export interface ComPageToDoEventResp {
  records?: ToDoEventResp[]
  size?: string
  total?: string
}
export interface RecommendBusinessPlanDTO {
  distance?: string
  handlerName?: string
  maxCount?: number
  planDate?: string
  tenantId?: string
}
export interface SpecialCommentResp {
  /** 内容：转办-#转办说明和附件{content,attaches} 评论-#评论内容和附件{content,attaches} 单人（关闭、完成、重启）-#操作对象id和姓名{userId,userName} 整体-无 */
  content?: string
}
export interface ToDoEventResp {
  /** 创建事件 */
  created?: string
  /** 事件ID */
  id?: string
  /** 事件类型: CREATED-创建，CREATED_SUB-创建子待办，FORWARD-转办，UPDATED-更新，FINISHED-完成，REOPENED-重启，COMMENTED-评论，DELETED-删除，CLOSED-关闭 */
  identifier?: 'CLOSED' | 'CREATED' | 'FORWARDED'
  /** 操作人姓名 */
  operator?: string
  payload?: any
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
