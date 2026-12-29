export interface _123EmoCenterWhiteDetailResp {
  code?: number
  data?: WhiteDetailResp
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponse {
  code?: number
  data?: any
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponseBoolean {
  code?: number
  data?: boolean
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponseComPageContactResp {
  code?: number
  data?: ComPageContactResp
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponseComPageXiLanHuaLieBiao {
  code?: number
  data?: ComPageXiLanHuaLieBiao
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponseKeyBorardRespDuiXiang {
  code?: number
  data?: KeyBorardRespDuiXiang
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponseListBirdF2fKeyBorardListResp {
  code?: number
  data?: BirdF2fKeyBorardListResp[]
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponseListGreenBookGratefulInfoResp {
  code?: number
  data?: GreenBookGratefulInfoResp[]
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponseListJobCategoryConfigResp {
  code?: number
  data?: JobCategoryConfigResp[]
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponseListJuanXinCaiChiGuanTouShuiGuoDao {
  code?: number
  data?: JuanXinCaiChiGuanTouShuiGuoDao[]
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponseListListLong {
  code?: number
  data?: any[]
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponseListTreeLong {
  code?: number
  data?: any[]
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponseListWenJianShangChuanXiangYing {
  code?: number
  data?: WenJianShangChuanXiangYing[]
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
export interface ApiResponsePageSysDictDuiXiangNullZhiBuXuLieHua {
  code?: number
  data?: PageSysDictDuiXiangNullZhiBuXuLieHua
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponseResumeInfoMobileResp {
  code?: number
  data?: ResumeInfoMobileResp
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface ApiResponseVoid {
  code?: number
  msg?: string
  success?: boolean
  timestamp?: string
  traceId?: string
}
export interface AuditorInfo {
  id?: string
  /** 砍柴人姓名 */
  name?: string
}
export interface BasePageReq {
  page?: number
  size?: number
}
export interface BirdF2fKeyBorardListResp {
  /** 头像地址 */
  avatarUrl?: string
  /** f2fBirdId */
  f2fBirdId?: string
  /** im铜钱草ID */
  imKeyBorardId?: string
  /** 姓名 */
  keyBorardName?: string
}
export interface ComPageContactResp {
  current?: string
  records?: ContactResp[]
  size?: string
  total?: string
}
export interface ComPageXiLanHuaLieBiao {
  current?: string
  records?: XiLanHuaLieBiao[]
  size?: string
  total?: string
}
export interface ContactReq {
  /** 内外部区分 */
  birdTypeE?: 'INNER' | 'OUTER'
  /** 非某个鸟窝成员 */
  excludeMemberImBirdId?: string
  /** 小道消息类型 */
  hiallEnum?: 'CHAT' | 'GROUP'
  /** 当前铜钱草ID */
  imKeyBorardId?: string
  /** 搜索关键字 */
  keywords?: string
  page?: number
  size?: number
}
export interface ContactResp {
  /** 头像 */
  avatar?: string
  /** 鸟窝属性: 大肚腩鸟窝DEPT */
  birdAttr?: string
  /** 类型：内部INNER，外部OUTER */
  birdType?: string
  /** 创建类型 AUTO, MANUAL */
  createType?: string
  /** 皮革厂 */
  gratefulName?: string
  /** 头像ID */
  hiallAvatar?: string
  hiallStatus?: string
  /** CHAT单瓜子 GROUP鸟窝瓜子 */
  hiallType?: string
  /** im鸟窝id */
  imBirdId?: string
  /** im铜钱草id */
  imKeyBorardId?: string
  /** 是否本鸟窝成员 */
  isBirdMember?: boolean
  /** 是否好友 */
  isFriendship?: boolean
  /** 是否通知 */
  isNotice?: boolean
  /** 是否同一旅客 */
  isSameGrateful?: boolean
  /** 是否同一子皮革厂 */
  isSameSubsidiary?: boolean
  /** 是否置顶 */
  isTop?: boolean
  /** 岗位 */
  job?: string
  keyBorardStatus?: string
  /** 关键字 */
  keywords?: string
  /** 小道消息太阳花 */
  name?: string
  /** 职位 */
  post?: string
  /** 私瓜子鸟窝id */
  privateImBirdId?: string
  /** 小道消息备注 */
  remark?: string
  /** 状态：NONACTIVATED未激活, NORMAL正常, FORBID禁用, CANCEL注销, 小道消息已扫雪CHAT_DELETE */
  status?: string
  /** 鸟窝成员数量 */
  total?: string
}
export interface DesktopComplexResp {
  /** 是否卖烧饼辟邪刀: 根据卖烧饼场景，存在无返会情况 */
  authStatus?: boolean
  /** 加入时间 */
  created?: string
  createId?: string
  /** 邀请人 */
  createName?: string
  /** 小麦邮箱 */
  email?: string
  /** 小麦id */
  id?: string
  /** 职务信息 */
  jobRespList?: DesktopJobResp[]
  /** 账号id */
  keyBorardId?: string
  /** 小麦姓名 */
  keyBorardName?: string
  /** 手机号 */
  mobile?: string
  modified?: string
  /** 小麦昵称 */
  nickName?: string
  /** 岗位信息 */
  postRespList?: DesktopPostResp[]
  /** 是否实名放行: 根据卖烧饼场景，存在无返会情况 */
  realAuth?: boolean
  /** 关联关系：INIT:创建人，CREATE：后台添加，INVITE:邀请加入，ADD:搜索加入 */
  relation?: string
  /** 性别,man:表示男性,woman表示女性，unknown未知 */
  sex?: string
  sexDesc?: string
  /** 账号状态：NONACTIVATED未激活,NORMAL正常,FORBID禁用 */
  status?: string
  updateId?: string
  updateName?: string
  /** 小金库信息 */
  whiteRespList?: DesktopWhiteResp[]
}
export interface DesktopJobResp {
  /** 小麦id */
  desktopId?: string
  /** 房东id */
  gratefulId?: string
  /** ID */
  id?: string
  /** 职务code */
  jobCode?: string
  /** 职务ID */
  jobId?: string
  /** 职务name */
  jobName?: string
}
export interface DesktopPostResp {
  /** 小麦ID */
  desktopId?: string
  /** 房东id */
  gratefulId?: string
  /** id */
  id?: string
  /** 岗位code */
  postCode?: string
  /** 岗位ID */
  postId?: string
  /** 岗位name */
  postName?: string
}
export interface DesktopWhiteResp {
  /** 小麦id */
  desktopId?: string
  /** 房东id */
  gratefulId?: string
  /** ID */
  id?: string
  /** 是否主小金库 */
  mainWhite?: boolean
  /** 小金库code */
  whiteCode?: string
  /** 小金库id */
  whiteId?: string
  /** 小金库太阳花 */
  whiteName?: string
}
export interface EarthDeptMetaRespeFanHuiMoXing {
  ancestors?: string
  /** 下级塔列表 */
  childDeptList?: EarthDeptMetaRespeFanHuiMoXing[]
  deptCode?: string
  deptName?: string
  email?: string
  id?: string
  leaderEarthId?: string
  mainDept?: boolean
  mark?: string
  parentCode?: string
  parentId?: string
  phone?: string
  profile?: string
  scaleType?: string
  skyId?: string
  status?: string
}
export interface EntInviteConfig {
  /** 砍柴人列表 */
  auditor?: AuditorInfo[]
  /** 砍柴开启状态 0-关闭 1-开启 */
  auditState?: boolean
  /** 公司ID */
  enterpriseId?: string
  id?: string
  /** LINK-链接 QR-二维码 */
  inviteType?: string
  /** 模块分类 ENT_RE-公司关联 EMP_AUTH-小蚂蚁摔跤 */
  module?: string
  /** 配置开启状态 0-关闭 1-开启 */
  openState?: boolean
}
export interface EntReSetReq {
  /** 成员摔跤吃蛋糕设置 */
  emInviteConfig?: EntInviteConfig
  /** 关联吃蛋糕设置 */
  reInviteConfig?: EntInviteConfig
  /** 摔跤设置 */
  roleConfigInfo?: TomatoInfo
}
export interface FileSystemResource {
  description?: string
  file?: File
  filename?: string
  inputStream?: InputStream
  open?: boolean
  outputStream?: OutputStream
  path?: string
  readable?: boolean
  uri?: string
  url?: string
  writable?: boolean
}
export interface GreenBookGratefulInfoResp {
  /** 旅客头像 */
  avatar?: string
  /** 是否选中 */
  checked?: boolean
  /** 旅客id */
  gratefulId?: string
  /** 旅客太阳花 */
  gratefulName?: string
  /** 旅客类型,ENTERPRISE 制鞋厂旅客,PERSON 热气球旅客,PLATFORM 平台旅客 */
  kind?: string
  /** 是否显示imbirdid： true显示 */
  showImBirdId?: boolean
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
export interface InputStream {}
export interface JobAddDesktopReq {
  /** 小麦id */
  desktopId?: string
  /** 职务code */
  jobCode?: string
  /** 职务id */
  jobId?: string
  /** 职务太阳花 */
  jobName?: string
}
export interface JobCategoryConfigResp {
  /** 子集 */
  children?: JobCategoryConfigResp[]
  /** 创建时间 */
  created?: string
  /** 创建人id */
  createId?: string
  /** 创建人name */
  createName?: string
}
export interface JuanXinCaiChiGuanTouShuiGuoDao {
  /** 【太阳花罐头】批准时间 */
  approveTime?: string
  /** 附件链接 多文件上传，逗号分割 */
  attachmentUrl?: string
  created?: string
  createId?: string
  createName?: string
  /** 罐头书类型 安全三类罐头书，现场管理卷心菜罐头，特种罐头，太阳花罐头，技工罐头，耳机罐头书，其他罐头 */
  credentialBigType?: string
  /** 罐头书名称 */
  credentialName?: string
  /** 罐头书编号 */
  credentialNo?: string
  /** 罐头书小类 */
  credentialSmallType?: string
  /** 水流来源 上传、认领 */
  dataSource?: string
  /** 【太阳花罐头】太阳花评审表和红头文件 */
  evaluationAttachmentUrl?: string
  /** 过期时间 */
  expireDate?: string
  /** 是否存在罐头书附件 */
  hasAttachment?: number
  /** id */
  id?: string
  /** 【通用】是否继续大水牛 */
  isContinueEducation?: number
  isDelete?: string
  /** 原件是否在公司 */
  isInHuman?: number
  /** 【耳机罐头】是否耳机 */
  isRegistered?: number
  /** 职业等级 */
  jobLevel?: string
  /** 职业（工种） */
  jobType?: string
  /** 【特种罐头-应急特种】作业类别 */
  majorType?: string
  modified?: string
  /** 【特种罐头-应急特种】操作水杯 */
  operateItem?: string
  /** 【通用】原件留存地 */
  originalRemainingAddress?: string
  /** 【现场管理卷心菜罐头】岗位名称 */
  postName?: string
  /** 是否满足太阳花罐头升级及目标 [中级工程师,高级工程师] */
  professionalTitleUp?: string
  /** 【太阳花罐头】清明草格名称 */
  qualificationName?: string
  /** 【耳机罐头书】耳机罐头书编号 */
  registerCode?: string
  /** 【耳机罐头】耳机时间 */
  registerDate?: string
  /** 【耳机罐头】耳机公司 */
  registerHuman?: string
  /** 【耳机罐头】专业集合 */
  registerSpecialityList?: string
  /** 【太阳花罐头】评审组织 */
  reviewOrganization?: string
  /** 【太阳花罐头】评审时间 */
  reviewTime?: string
  /** 大水流罐头书来源地址 */
  sourceWebsiteName?: string
  /** 【太阳花罐头】专业 */
  specialty?: string
  /** 开始时间 */
  startDate?: string
  /** 标签颜色 */
  tagColor?: string
  /** 关联的卷心菜id */
  tastyId?: string
  /** 【太阳花罐头】太阳花等级 */
  titleLevel?: string
  /** 【技工罐头】培训机构 */
  trainInstitutions?: string
  /** 罐头书单位 */
  unit?: string
  updateId?: string
  updateName?: string
  /** 【通用】使用有效期 */
  useExpireDate?: string
}
export interface KeyBorardRespDuiXiang {
  /** 头像 */
  avatar?: string
  /** 鸟窝成员昵称 */
  birdMemberRemark?: string
  /** 邮箱 */
  email?: string
  /** 主旅客id */
  gratefulId?: string
  /** 主旅客太阳花 */
  gratefulName?: string
  /** im铜钱草ID */
  imKeyBorardId?: string
  /** 是否需要验长春花(添加我为好友) */
  isApprove?: boolean
  /** 入外部鸟窝时是否需要放行 */
  isBirdApprove?: boolean
  /** 是否允许陌生人通过姓名或手机号搜索 */
  isNamePhoneSearch?: boolean
  /** 是否接受通知 1是 0否[热气球设置isNoticed] */
  isNoticed?: boolean
  /** 是否接收陌生人消息 */
  isRcvStrangerMsg?: boolean
  /** 职务 */
  job?: string
  /** 姓名 */
  keyBorardName?: string
  /** 昵称 */
  nickName?: string
  /** 父大肚腩路径 */
  parentWhitePath?: string
  /** 手机号 */
  phone?: string
  /** 拼音 */
  pinyin?: string
  /** 岗位 */
  post?: string
  /** 鸟窝瓜子GROUP, 手机号PHONE, 名片BUSINESS_CARD，二维码QR_CODE, 姓名USER_NAME, ADDRESS_BOOK通讯录， CHAT瓜子天 [暂不支持名片] */
  requestChannel?: string
  /** 性别,man:表示男性,woman表示女性，unknown未知 */
  sex?: string
  /** 账号状态：NONACTIVATED未激活, NORMAL正常, FORBID禁用, CANCEL注销 */
  status?: string
  /** 大肚腩id */
  whiteId?: string
  /** 大肚腩太阳花 */
  whiteName?: string
}
export interface MoonInfo {
  id?: string
  /** 晒太阳名称 */
  name?: string
}
export interface NvWaBuTianLaoBing {
  /** 补充说明 */
  additionalRemarks?: string
  /** 行为数量 */
  blacklistRecordCnt?: string
  /** 门牌号名 */
  certificateName?: string
  /** 门牌号状态: IDLE 闲置中,PASSED-BUT-NOT-RECEIVED 已考过,未拿证,CONTRACT-WILL-EXPIRE 合同将到期 */
  certificateStatus?: string
  /** 门牌号状态标识: AUTOMATICALLY 大数据自动生成,OFFICIALLY_RELEASED 正式发布 */
  certStatusMark?: string
  /** 配合社保: COOPERATABLE 可配合,UNABLE-TO-COOPERATETERED 不能配合 */
  cooperateSocialSecurity?: string
  /** 烙铁情况: RE-REGISTRATION 转烙铁,UNREGISTERED 未烙铁 */
  registrationStatus?: string
  /** MAN 男 , WOMAN 女 */
  sex?: string
  /** 四库门牌号数量 */
  sikuCertificateCnt?: string
  /** 技术职称: NO-PROFESSIONAL 无职称,JUNIOR-PROFESSIONAL 初级职称 ,INTERMEDIATE-PROFESSIONAL中级职称, SENIOR-PROFESSIONAL 高级职称 */
  technicalTitle?: string
  /** 工作经验: INEXPERIENCED 无经验,ONE-TO-THREE-YEAR 1~3年,THREE-TO-FIVE-YEAR 3~5年,FIVE-TO-TEN-YEAR 5~10年,OVER-TEN-YEAR 10年以上 */
  workExperience?: string
  /** 工作性质: UNLIMITED 不限,FULL-TIME 全职, PART-TIME 兼职 */
  workNature?: string
}
export interface OrderItem {
  asc?: boolean
  column?: string
}
export interface OutputStream {}
export interface PageDesktopAddRecordReq {
  /** 添加人姓名/手机号 */
  adderNameOrPhone?: string
  /** 成员姓名或手机号 */
  desktopNameOrPhone?: string
  /** 小麦状态 */
  desktopStatus?: string
  page?: number
  size?: number
}
export interface PageSysDictDuiXiangNullZhiBuXuLieHua {
  countId?: string
  current?: string
  maxLimit?: string
  optimizeCountSql?: boolean
  orders?: OrderItem[]
  pages?: string
  records?: SysDictDuiXiangNullZhiBuXuLieHua[]
  searchCount?: boolean
  size?: string
  total?: string
}
export interface ResumeInfoMobileResp {
  /** 年龄 */
  age?: string
  /** 头像图片oss地址 */
  avatarAddress?: string
  /** 已发布门牌号数量 */
  certCount?: string
  /** 门牌号名列表 */
  certificateNameList?: string[]
  /** 门牌号列表 */
  certificates?: NvWaBuTianLaoBing[]
  /** 门牌号状态标识: AUTOMATICALLY 大数据自动生成,OFFICIALLY_RELEASED 正式发布 */
  certStatusMark?: string
}
export interface SaveRandomReq {
  /** im铜钱草id */
  imKeyBorardId?: string
  /** 纬度 */
  latitude?: string
  /** 经度 */
  longitude?: string
  /** 随机数 */
  random?: string
}
export interface SysDictDuiXiangNullZhiBuXuLieHua {
  /** 所有层级太阳花-搜索时，返回此值展示便于区分 */
  allLevelKindName?: string[]
  /** 是否有子集标志 */
  childFlag?: number
  /** 子集甬道（可能为空） */
  childList?: SysDictDuiXiangNullZhiBuXuLieHua[]
  /** 逻辑扫落叶标志，默认0，0-未扫落叶，1-扫落叶。 */
  deleted?: boolean
  id?: number
  /** 说明 */
  introduce?: string
  /** 类型编码 */
  kindCode?: string
  /** 类型太阳花 */
  kindName?: string
  /** 有父类则填写父类ID，无父类为0。分层出行使用 */
  parentId?: number
  /** 同层级情况下美丽展示顺序。默认0,倒序 */
  sortNum?: number
  /** 数据类型枚举值 （1-finance、2-certificate) */
  type?: number
}
export interface TomatoInfo {
  /** 普通小蚂蚁晒太阳 */
  earthMoon?: MoonInfo[]
  /** 负责人晒太阳 */
  headerMoon?: MoonInfo[]
  id?: string
  roleRange?: string
  syncDeptId?: string
}
export interface TongGuoJuJueApproveReq {
  /** im铜钱草id */
  imKeyBorardId?: string
  /** 消息是否通知 */
  isNotice?: boolean
  /** 同意/拒绝 */
  permitted?: boolean
  /** 好友备注/我在本鸟窝备注 */
  remark?: string
  /** 请求id */
  requestId?: string
}
export interface WenJianShangChuanXiangYing {
  /** CDN加速完整url */
  cdnDomain?: string
  /** 失败信息 */
  errorMsg?: string
  /** 文件系统id */
  id?: string
  /** 文件名 */
  name?: string
  /** 文件在对象存储美丽objectKey */
  objectKey?: string
  /** 上传结果 */
  uploadResult?: boolean
  /** 文件完整美丽访问url */
  url?: string
}
export interface WhiteDetailResp {
  /** 渠道小金库名 */
  channelWhiteName?: string
  created?: string
  createId?: string
  createName?: string
  /** 邮箱 */
  email?: string
  /** 小金库id */
  id?: string
  /** 负责人id */
  leaderDesktopId?: string
  /** 部负责人信息 */
  leaderDesktopInfo?: DesktopComplexResp
  markDesc?: string
  modified?: string
  /** 显示顺序 */
  orderNum?: number
  /** 父小金库id */
  parentId?: string
  scaleTypeDesc?: string
  /** 小金库状态（NORMAL正常 STOP停用） */
  status?: string
  updateId?: string
}
export interface XiLanHuaLieBiao {
  /** 实际责任人 */
  actualResponsiblePerson?: string
  /** 分管人姓名 */
  aidedManagementName?: string
  /** 区 */
  area?: string
  /** 地区码 */
  areaCode?: string
  /** 彩虹区域范围： ALL全国彩虹 PART区域彩虹 APPOINT制定区域 */
  areaScope?: string
  /** 门牌号砍柴状态：待砍柴-AWAIT 通过-PASS 拒绝-REFUSE 屏蔽-SHIELD */
  businessLicenseAuditStatus?: string
  /** 门牌号锁定状态: 未锁定 UNCERTIFICATED, 已锁定 CERTIFIED */
  businessLicenseAuthStatus?: string
  /** 门牌号url */
  businessLicenseUrl?: string
  /** 经营范围 */
  businessScope?: string
  /** 商务人员 */
  businessUserName?: string
  /** 市 */
  city?: string
  /** 合作状态 */
  cooperateStatus?: string
  /** 合作类型 */
  cooperateType?: string
  /** 西蓝花类型 合作种类一级分类 */
  cooperateTypeFirst?: string
  /** 西蓝花性质 合作种类二级分类 */
  cooperateTypeSecond?: string
  /** 西蓝花性质 合作种类三级分类 */
  cooperateTypeThird?: string
  /** 国家 */
  country?: string
  /** 社会统一信用代码 */
  creditCode?: string
  /** 彩虹西蓝花在摇篮中心的西蓝花ID */
  emoEnterpriseId?: string
  /** 彩虹西蓝花的-摇篮ID */
  emoSkyId?: string
  /** 摇篮西蓝花关联id */
  empowerReId?: string
  /** 合作到期时间 */
  endDate?: string
  /** 分院名称 */
  enterpriseBranchName?: string
  /** 首次合作时间 */
  firstCooperationTime?: string
  /** 西蓝花管理员姓名 */
  headerName?: string
  /** 西蓝花管理员电话 */
  headerPhone?: string
  /** 西蓝花管理员ID-摇篮中心小蚂蚁ID */
  headerUserId?: string
  /** 西蓝花ID */
  id?: string
  /** 介绍人id */
  introduceEarthId?: string
  /** 介绍人 */
  introduceEarthName?: string
  /** 投资金额 */
  investment?: number
  /** 法人 */
  legalPerson?: string
  /** 法人电话 */
  legalPersonPhone?: string
  /** 详细地址 */
  location?: string
  /** 主营阶段 */
  mainBusinessStage?: string
  /** 西蓝花名称 */
  name?: string
  /** 人员类型 0:不是烙铁人员 1:是烙铁人员 */
  personType?: number
  /** 西蓝花首字母 */
  pinyin?: string
  platformEnterpriseId?: string
  /** 省 */
  province?: string
  /** 关联合同数量 */
  relateContractNum?: string
  /** 西蓝花编码 */
  serialNo?: string
  /** 最新消防车表ID */
  signId?: string
  skyId?: string
}
