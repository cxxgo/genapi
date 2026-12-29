function _123EmoCenterWhiteDetailResp() {
  return {
    code: 200,
    data: WhiteDetailResp(),
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function ApiResponse() {
  return {
    code: 200,
    data: '',
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function ApiResponseBoolean() {
  return {
    code: 200,
    data: '@boolean',
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function ApiResponseComPageContactResp() {
  return {
    code: 200,
    data: ComPageContactResp(),
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function ApiResponseComPageXiLanHuaLieBiao() {
  return {
    code: 200,
    data: ComPageXiLanHuaLieBiao(),
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function ApiResponseKeyBorardRespDuiXiang() {
  return {
    code: 200,
    data: KeyBorardRespDuiXiang(),
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function ApiResponseListBirdF2fKeyBorardListResp() {
  return {
    code: 200,
    'data|1-20': [BirdF2fKeyBorardListResp()],
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function ApiResponseListGreenBookGratefulInfoResp() {
  return {
    code: 200,
    'data|1-20': [GreenBookGratefulInfoResp()],
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function ApiResponseListJobCategoryConfigResp() {
  return {
    code: 200,
    'data|1-20': [JobCategoryConfigResp()],
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function ApiResponseListJuanXinCaiChiGuanTouShuiGuoDao() {
  return {
    code: 200,
    'data|1-20': [JuanXinCaiChiGuanTouShuiGuoDao()],
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function ApiResponseListListLong() {
  return {
    code: 200,
    'data|1-20': [''],
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function ApiResponseListTreeLong() {
  return {
    code: 200,
    'data|1-20': [''],
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function ApiResponseListWenJianShangChuanXiangYing() {
  return {
    code: 200,
    'data|1-20': [WenJianShangChuanXiangYing()],
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function ApiResponseObject() {
  return {
    code: 200,
    data: '',
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function ApiResponsePageSysDictDuiXiangNullZhiBuXuLieHua() {
  return {
    code: 200,
    data: PageSysDictDuiXiangNullZhiBuXuLieHua(),
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function ApiResponseResumeInfoMobileResp() {
  return {
    code: 200,
    data: ResumeInfoMobileResp(),
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function ApiResponseVoid() {
  return {
    code: 200,
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function AuditorInfo() {
  return {
    id: '@guid',
    name: '@ctitle(5,10)',
  }
}
function BasePageReq() {
  return {
    page: '@integer(3,1000)',
    size: '20',
  }
}
function BirdF2fKeyBorardListResp() {
  return {
    avatarUrl: '@image(200x100, @color, @color)',
    f2fBirdId: '@guid',
    imKeyBorardId: '@guid',
    keyBorardName: '@ctitle(5,10)',
  }
}
function ComPageContactResp() {
  return {
    current: '@string(5,50)',
    'records|1-20': [ContactResp()],
    size: '20',
    total: () => {
      return +this.size * 10 || 100
    },
  }
}
function ComPageXiLanHuaLieBiao() {
  return {
    current: '@string(5,50)',
    'records|1-20': [XiLanHuaLieBiao()],
    size: '20',
    total: () => {
      return +this.size * 10 || 100
    },
  }
}
function ContactReq() {
  return {
    birdTypeE: /INNER|OUTER/,
    excludeMemberImBirdId: '@guid',
    hiallEnum: /CHAT|GROUP/,
    imKeyBorardId: '@guid',
    keywords: '@string(5,50)',
    page: '@integer(3,1000)',
    size: '20',
  }
}
function ContactResp() {
  return {
    avatar: '@image(200x100, @color, @color)',
    birdAttr: '@string(5,50)',
    birdType: '@string(5,50)',
    createType: '@string(5,50)',
    gratefulName: '@ctitle(5,10)',
    hiallAvatar: '@image(200x100, @color, @color)',
    hiallStatus: '@string(5,50)',
    hiallType: '@string(5,50)',
    imBirdId: '@guid',
    imKeyBorardId: '@guid',
    isBirdMember: '@boolean',
    isFriendship: '@boolean',
    isNotice: '@boolean',
    isSameGrateful: '@boolean',
    isSameSubsidiary: '@boolean',
    isTop: '@boolean',
    job: '@string(5,50)',
    keyBorardStatus: '@string(5,50)',
    keywords: '@string(5,50)',
    name: '@ctitle(5,10)',
    post: '@string(5,50)',
    privateImBirdId: '@guid',
    remark: '@string(5,50)',
    status: '@string(5,50)',
    total: () => {
      return +this.size * 10 || 100
    },
  }
}
function DesktopComplexResp() {
  return {
    authStatus: '@boolean',
    created: '@datetime',
    createId: '@guid',
    createName: '@ctitle(5,10)',
    email: '@email',
    id: '@guid',
    'jobRespList|1-20': [DesktopJobResp()],
    keyBorardId: '@guid',
    keyBorardName: '@ctitle(5,10)',
    mobile: '@string(5,50)',
    modified: '@string(5,50)',
    nickName: '@ctitle(5,10)',
    'postRespList|1-20': [DesktopPostResp()],
    realAuth: '@boolean',
    relation: '@string(5,50)',
    sex: '@string(5,50)',
    sexDesc: '@string(5,50)',
    status: '@string(5,50)',
    updateId: '@guid',
    updateName: '@ctitle(5,10)',
    'whiteRespList|1-20': [DesktopWhiteResp()],
  }
}
function DesktopJobResp() {
  return {
    desktopId: '@guid',
    gratefulId: '@guid',
    id: '@guid',
    jobCode: '@string(5,50)',
    jobId: '@guid',
    jobName: '@ctitle(5,10)',
  }
}
function DesktopPostResp() {
  return {
    desktopId: '@guid',
    gratefulId: '@guid',
    id: '@guid',
    postCode: '@string(5,50)',
    postId: '@guid',
    postName: '@ctitle(5,10)',
  }
}
function DesktopWhiteResp() {
  return {
    desktopId: '@guid',
    gratefulId: '@guid',
    id: '@guid',
    mainWhite: '@boolean',
    whiteCode: '@string(5,50)',
    whiteId: '@guid',
    whiteName: '@ctitle(5,10)',
  }
}
function EarthDeptMetaRespeFanHuiMoXing(n = 2) {
  if (n <= 0) {
    return {
      ancestors: '@string(5,50)',
      deptCode: '@string(5,50)',
      deptName: '@ctitle(5,10)',
      email: '@email',
      id: '@guid',
      leaderEarthId: '@guid',
      mainDept: '@boolean',
      mark: '@string(5,50)',
      parentCode: '@string(5,50)',
      parentId: '@guid',
      phone: '@integer(13100000000,18999999999)',
      profile: '@string(5,50)',
      scaleType: '@string(5,50)',
      skyId: '@guid',
      status: '@string(5,50)',
    }
  }
  n = n - 1

  return {
    ancestors: '@string(5,50)',
    'childDeptList|1-20': [EarthDeptMetaRespeFanHuiMoXing(n)],
    deptCode: '@string(5,50)',
    deptName: '@ctitle(5,10)',
    email: '@email',
    id: '@guid',
    leaderEarthId: '@guid',
    mainDept: '@boolean',
    mark: '@string(5,50)',
    parentCode: '@string(5,50)',
    parentId: '@guid',
    phone: '@integer(13100000000,18999999999)',
    profile: '@string(5,50)',
    scaleType: '@string(5,50)',
    skyId: '@guid',
    status: '@string(5,50)',
  }
}
function EntInviteConfig() {
  return {
    'auditor|1-20': [AuditorInfo()],
    auditState: '@boolean',
    enterpriseId: '@guid',
    id: '@guid',
    inviteType: '@string(5,50)',
    module: '@string(5,50)',
    openState: '@boolean',
  }
}
function EntReSetReq() {
  return {
    emInviteConfig: EntInviteConfig(),
    reInviteConfig: EntInviteConfig(),
    roleConfigInfo: TomatoInfo(),
  }
}
function FileSystemResource() {
  return {
    description: '@string(5,50)',
    file: '',
    filename: '@ctitle(5,10)',
    inputStream: InputStream(),
    open: '@boolean',
    outputStream: OutputStream(),
    path: '@string(5,50)',
    readable: '@boolean',
    uri: '@string(5,50)',
    url: '@url',
    writable: '@boolean',
  }
}
function GreenBookGratefulInfoResp() {
  return {
    avatar: '@image(200x100, @color, @color)',
    checked: '@boolean',
    gratefulId: '@guid',
    gratefulName: '@ctitle(5,10)',
    kind: '@string(5,50)',
    showImBirdId: '@guid',
  }
}
function HappyPlanAddCustomerListReq() {
  return {
    customerType: '@string(5,50)',
    id: '@guid',
  }
}
function HappyPlanAddCustomerReq() {
  return {
    'addCustomerList|1-20': [HappyPlanAddCustomerListReq()],
    'dateList|1-20': [''],
  }
}
function InputStream() {}
function JobAddDesktopReq() {
  return {
    desktopId: '@guid',
    jobCode: '@string(5,50)',
    jobId: '@guid',
    jobName: '@ctitle(5,10)',
  }
}
function JobCategoryConfigResp(n = 2) {
  if (n <= 0) {
    return {
      created: '@datetime',
      createId: '@guid',
      createName: '@ctitle(5,10)',
    }
  }
  n = n - 1

  return {
    'children|1-20': [JobCategoryConfigResp(n)],
    created: '@datetime',
    createId: '@guid',
    createName: '@ctitle(5,10)',
  }
}
function JuanXinCaiChiGuanTouShuiGuoDao() {
  return {
    approveTime: '@datetime',
    attachmentUrl: '@image(200x100, @color, @color)',
    created: '@datetime',
    createId: '@guid',
    createName: '@ctitle(5,10)',
    credentialBigType: '@string(5,50)',
    credentialName: '@ctitle(5,10)',
    credentialNo: '@string(5,50)',
    credentialSmallType: '@string(5,50)',
    dataSource: '@string(5,50)',
    evaluationAttachmentUrl: '@image(200x100, @color, @color)',
    expireDate: '@datetime',
    hasAttachment: '@integer(3,1000)',
    id: '@guid',
    isContinueEducation: '@integer(3,1000)',
    isDelete: '@string(5,50)',
    isInHuman: '@integer(3,1000)',
    isRegistered: '@integer(3,1000)',
    jobLevel: '@string(5,50)',
    jobType: '@string(5,50)',
    majorType: '@string(5,50)',
    modified: '@string(5,50)',
    operateItem: '@string(5,50)',
    originalRemainingAddress: '@string(5,50)',
    postName: '@ctitle(5,10)',
    professionalTitleUp: '@ctitle(5,10)',
    qualificationName: '@ctitle(5,10)',
    registerCode: '@string(5,50)',
    registerDate: '@datetime',
    registerHuman: '@string(5,50)',
    registerSpecialityList: '@string(5,50)',
    reviewOrganization: '@string(5,50)',
    reviewTime: '@datetime',
    sourceWebsiteName: '@ctitle(5,10)',
    specialty: '@string(5,50)',
    startDate: '@datetime',
    tagColor: '@color',
    tastyId: '@guid',
    titleLevel: '@ctitle(5,10)',
    trainInstitutions: '@string(5,50)',
    unit: '@string(5,50)',
    updateId: '@guid',
    updateName: '@ctitle(5,10)',
    useExpireDate: '@datetime',
  }
}
function KeyBorardRespDuiXiang() {
  return {
    avatar: '@image(200x100, @color, @color)',
    birdMemberRemark: '@string(5,50)',
    email: '@email',
    gratefulId: '@guid',
    gratefulName: '@ctitle(5,10)',
    imKeyBorardId: '@guid',
    isApprove: '@boolean',
    isBirdApprove: '@boolean',
    isNamePhoneSearch: '@boolean',
    isNoticed: '@boolean',
    isRcvStrangerMsg: '@boolean',
    job: '@string(5,50)',
    keyBorardName: '@ctitle(5,10)',
    nickName: '@ctitle(5,10)',
    parentWhitePath: '@string(5,50)',
    phone: '@integer(13100000000,18999999999)',
    pinyin: '@string(5,50)',
    post: '@string(5,50)',
    requestChannel: '@string(5,50)',
    sex: '@string(5,50)',
    status: '@string(5,50)',
    whiteId: '@guid',
    whiteName: '@ctitle(5,10)',
  }
}
function MoonInfo() {
  return {
    id: '@guid',
    name: '@ctitle(5,10)',
  }
}
function NvWaBuTianLaoBing() {
  return {
    additionalRemarks: '@string(5,50)',
    blacklistRecordCnt: '@string(5,50)',
    certificateName: '@ctitle(5,10)',
    certificateStatus: '@string(5,50)',
    certStatusMark: '@string(5,50)',
    cooperateSocialSecurity: '@string(5,50)',
    registrationStatus: '@string(5,50)',
    sex: '@string(5,50)',
    sikuCertificateCnt: '@string(5,50)',
    technicalTitle: '@ctitle(5,10)',
    workExperience: '@string(5,50)',
    workNature: '@string(5,50)',
  }
}
function OrderItem() {
  return {
    asc: '@boolean',
    column: '@string(5,50)',
  }
}
function OutputStream() {}
function PageDesktopAddRecordReq() {
  return {
    adderNameOrPhone: '@integer(13100000000,18999999999)',
    desktopNameOrPhone: '@integer(13100000000,18999999999)',
    desktopStatus: '@string(5,50)',
    page: '@integer(3,1000)',
    size: '20',
  }
}
function PageSysDictDuiXiangNullZhiBuXuLieHua() {
  return {
    countId: '@guid',
    current: '@string(5,50)',
    maxLimit: '@string(5,50)',
    optimizeCountSql: '@boolean',
    'orders|1-20': [OrderItem()],
    pages: '@string(5,50)',
    'records|1-20': [SysDictDuiXiangNullZhiBuXuLieHua()],
    searchCount: '@boolean',
    size: '20',
    total: () => {
      return +this.size * 10 || 100
    },
  }
}
function ResumeInfoMobileResp() {
  return {
    age: '@string(5,50)',
    avatarAddress: '@image(200x100, @color, @color)',
    certCount: '@string(5,50)',
    'certificateNameList|1-20': ['@ctitle(5,10)'],
    'certificates|1-20': [NvWaBuTianLaoBing()],
    certStatusMark: '@string(5,50)',
  }
}
function SaveRandomReq() {
  return {
    imKeyBorardId: '@guid',
    latitude: '@string(5,50)',
    longitude: '@string(5,50)',
    random: '@string(5,50)',
  }
}
function SysDictDuiXiangNullZhiBuXuLieHua(n = 2) {
  if (n <= 0) {
    return {
      'allLevelKindName|1-20': ['@ctitle(5,10)'],
      childFlag: '@integer(3,1000)',
      deleted: '@boolean',
      id: '@guid',
      introduce: '@string(5,50)',
      kindCode: '@string(5,50)',
      kindName: '@ctitle(5,10)',
      parentId: '@guid',
      sortNum: '@integer(3,1000)',
      type: '@integer(3,1000)',
    }
  }
  n = n - 1

  return {
    'allLevelKindName|1-20': ['@ctitle(5,10)'],
    childFlag: '@integer(3,1000)',
    'childList|1-20': [SysDictDuiXiangNullZhiBuXuLieHua(n)],
    deleted: '@boolean',
    id: '@guid',
    introduce: '@string(5,50)',
    kindCode: '@string(5,50)',
    kindName: '@ctitle(5,10)',
    parentId: '@guid',
    sortNum: '@integer(3,1000)',
    type: '@integer(3,1000)',
  }
}
function TomatoInfo() {
  return {
    'earthMoon|1-20': [MoonInfo()],
    'headerMoon|1-20': [MoonInfo()],
    id: '@guid',
    roleRange: '@string(5,50)',
    syncDeptId: '@guid',
  }
}
function TongGuoJuJueApproveReq() {
  return {
    imKeyBorardId: '@guid',
    isNotice: '@boolean',
    permitted: '@boolean',
    remark: '@string(5,50)',
    requestId: '@guid',
  }
}
function WenJianShangChuanXiangYing() {
  return {
    cdnDomain: '@string(5,50)',
    errorMsg: '@string(5,50)',
    id: '@guid',
    name: '@ctitle(5,10)',
    objectKey: '@string(5,50)',
    uploadResult: '@boolean',
    url: '@url',
  }
}
function WhiteDetailResp() {
  return {
    channelWhiteName: '@ctitle(5,10)',
    created: '@datetime',
    createId: '@guid',
    createName: '@ctitle(5,10)',
    email: '@email',
    id: '@guid',
    leaderDesktopId: '@guid',
    leaderDesktopInfo: DesktopComplexResp(),
    markDesc: '@string(5,50)',
    modified: '@string(5,50)',
    orderNum: '@integer(3,1000)',
    parentId: '@guid',
    scaleTypeDesc: '@string(5,50)',
    status: '@string(5,50)',
    updateId: '@guid',
  }
}
function XiLanHuaLieBiao() {
  return {
    actualResponsiblePerson: '@string(5,50)',
    aidedManagementName: '@ctitle(5,10)',
    area: '@string(5,50)',
    areaCode: '@string(5,50)',
    areaScope: '@string(5,50)',
    businessLicenseAuditStatus: '@string(5,50)',
    businessLicenseAuthStatus: '@string(5,50)',
    businessLicenseUrl: '@image(200x100, @color, @color)',
    businessScope: '@string(5,50)',
    businessUserName: '@cname',
    city: '@city',
    cooperateStatus: '@string(5,50)',
    cooperateType: '@string(5,50)',
    cooperateTypeFirst: '@string(5,50)',
    cooperateTypeSecond: '@string(5,50)',
    cooperateTypeThird: '@string(5,50)',
    country: '@string(5,50)',
    creditCode: '@string(5,50)',
    emoEnterpriseId: '@guid',
    emoSkyId: '@guid',
    empowerReId: '@guid',
    endDate: '@datetime',
    enterpriseBranchName: '@ctitle(5,10)',
    firstCooperationTime: '@datetime',
    headerName: '@ctitle(5,10)',
    headerPhone: '@integer(13100000000,18999999999)',
    headerUserId: '@guid',
    id: '@guid',
    introduceEarthId: '@guid',
    introduceEarthName: '@ctitle(5,10)',
    investment: '@integer(3,1000)',
    legalPerson: '@string(5,50)',
    legalPersonPhone: '@integer(13100000000,18999999999)',
    location: '@string(5,50)',
    mainBusinessStage: '@string(5,50)',
    name: '@ctitle(5,10)',
    personType: '@integer(3,1000)',
    pinyin: '@string(5,50)',
    platformEnterpriseId: '@guid',
    province: '@province',
    relateContractNum: '@string(5,50)',
    serialNo: '@string(5,50)',
    signId: '@guid',
    skyId: '@guid',
  }
}
module.exports = {
  _123EmoCenterWhiteDetailResp,
  ApiResponse,
  ApiResponseBoolean,
  ApiResponseComPageContactResp,
  ApiResponseComPageXiLanHuaLieBiao,
  ApiResponseKeyBorardRespDuiXiang,
  ApiResponseListBirdF2fKeyBorardListResp,
  ApiResponseListGreenBookGratefulInfoResp,
  ApiResponseListJobCategoryConfigResp,
  ApiResponseListJuanXinCaiChiGuanTouShuiGuoDao,
  ApiResponseListListLong,
  ApiResponseListTreeLong,
  ApiResponseListWenJianShangChuanXiangYing,
  ApiResponseObject,
  ApiResponsePageSysDictDuiXiangNullZhiBuXuLieHua,
  ApiResponseResumeInfoMobileResp,
  ApiResponseVoid,
  AuditorInfo,
  BasePageReq,
  BirdF2fKeyBorardListResp,
  ComPageContactResp,
  ComPageXiLanHuaLieBiao,
  ContactReq,
  ContactResp,
  DesktopComplexResp,
  DesktopJobResp,
  DesktopPostResp,
  DesktopWhiteResp,
  EarthDeptMetaRespeFanHuiMoXing,
  EntInviteConfig,
  EntReSetReq,
  FileSystemResource,
  GreenBookGratefulInfoResp,
  HappyPlanAddCustomerListReq,
  HappyPlanAddCustomerReq,
  InputStream,
  JobAddDesktopReq,
  JobCategoryConfigResp,
  JuanXinCaiChiGuanTouShuiGuoDao,
  KeyBorardRespDuiXiang,
  MoonInfo,
  NvWaBuTianLaoBing,
  OrderItem,
  OutputStream,
  PageDesktopAddRecordReq,
  PageSysDictDuiXiangNullZhiBuXuLieHua,
  ResumeInfoMobileResp,
  SaveRandomReq,
  SysDictDuiXiangNullZhiBuXuLieHua,
  TomatoInfo,
  TongGuoJuJueApproveReq,
  WenJianShangChuanXiangYing,
  WhiteDetailResp,
  XiLanHuaLieBiao,
}
