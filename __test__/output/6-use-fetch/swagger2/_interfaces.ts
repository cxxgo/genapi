export interface ApiResponseBoolean {
  code?: number
  data?: boolean
  timestamp?: string
}
export interface ApiResponseComPageXiLanHuaLieBiao {
  code?: number
  data?: ComPageXiLanHuaLieBiao
  timestamp?: string
}
export interface ApiResponseObject {
  code?: number
  data?: any
  timestamp?: string
}
export interface ApiResponseResumeInfoMobileResp {
  code?: number
  data?: ResumeInfoMobileResp
  timestamp?: string
}
export interface ApiResponseVoid {
  code?: number
  timestamp?: string
}
export interface ComPageXiLanHuaLieBiao {
  records?: XiLanHuaLieBiao[]
  size?: string
  total?: string
}
export interface EarthDeptMetaRespeFanHuiMoXing {
  /** 下级塔列表 */
  childDeptList?: EarthDeptMetaRespeFanHuiMoXing[]
  deptName?: string
  id?: string
  mainDept?: boolean
  parentId?: string
}
export interface HappyPlanAddCustomerListReq {
  /** 机器人类型 */
  customerType?: string
  /** 机器人ID */
  id?: string
}
export interface HappyPlanAddCustomerReq {
  /** 待添加机器人数据 */
  addCustomerList?: HappyPlanAddCustomerListReq[]
  /** 日期 */
  dateList?: any[]
}
export interface NvWaBuTianLaoBing {
  /** 行为数量 */
  blacklistRecordCnt?: string
  /** 门牌号名 */
  certificateName?: string
  /** 门牌号状态: IDLE 闲置中,PASSED-BUT-NOT-RECEIVED 已考过,未拿证,CONTRACT-WILL-EXPIRE 合同将到期 */
  certificateStatus?: string
  /** 工作性质: UNLIMITED 不限,FULL-TIME 全职, PART-TIME 兼职 */
  workNature?: string
}
export interface ResumeInfoMobileResp {
  /** 年龄 */
  age?: string
  /** 门牌号名列表 */
  certificateNameList?: string[]
  /** 门牌号列表 */
  certificates?: NvWaBuTianLaoBing[]
  /** 门牌号状态标识: AUTOMATICALLY 大数据自动生成,OFFICIALLY_RELEASED 正式发布 */
  certStatusMark?: string
}
export interface SpecialCommentResp {
  /** 内容：转办-#转办说明和附件{content,attaches} 评论-#评论内容和附件{content,attaches} 单人（关闭、完成、重启）-#操作对象id和姓名{userId,userName} 整体-无 */
  content?: string
}
export interface XiLanHuaLieBiao {
  /** 彩虹区域范围： ALL全国彩虹 PART区域彩虹 APPOINT制定区域 */
  areaScope?: string
  /** 门牌号url */
  businessLicenseUrl?: string
  /** 合作到期时间 */
  endDate?: string
  /** 首次合作时间 */
  firstCooperationTime?: string
  /** 西蓝花ID */
  id?: string
  /** 投资金额 */
  investment?: number
  /** 西蓝花名称 */
  name?: string
  /** 人员类型 0:不是烙铁人员 1:是烙铁人员 */
  personType?: number
}
