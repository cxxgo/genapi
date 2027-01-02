function ApiResponseBoolean() {
  return {
    code: 200,
    data: '@boolean',
    timestamp: '@integer(1600000000,1800000000)',
  }
}
function ApiResponseComPageProjectMemberResp() {
  return {
    current: '@integer(1,10)',
    'records|1-20': [ProjectMemberResp()],
    size: '20',
    total: () => {
      return +this?.size * 10 || 100
    },
  }
}
function ApiResponseComPageXiLanHuaLieBiao() {
  return {
    code: 200,
    data: ComPageXiLanHuaLieBiao(),
    timestamp: '@integer(1600000000,1800000000)',
  }
}
function ApiResponseLegalProjectResp() {
  return {
    caseName: '@ctitle(5,10)',
    closeInfo: '@string(5,50)',
    'parties|1-20': ['@string(5,50)'],
  }
}
function ApiResponseObject() {
  return {
    code: 200,
    data: null,
    mockRules: ApiResponseObjectMockRules(),
    timestamp: '@integer(1600000000,1800000000)',
  }
}
function ApiResponseObjectMockRules() {
  return {
    typeBooleanNoFormat_Enabled: '@boolean',
    typeBooleanNoFormat_Valid: '@boolean',
    typeNumberNoFormat_Age: '@integer(18,60)',
    typeNumberNoFormat_Count: '@integer(10,10000)',
    typeNumberNoFormat_Distance: '@float(1,1000)',
    typeNumberNoFormat_Hour: '@integer(0,300)',
    typeNumberNoFormat_Id: '@integer(1,10000)',
    typeNumberNoFormat_Max: '@integer(0,300)',
    typeNumberNoFormat_Min: '@integer(0,300)',
    typeNumberNoFormat_Minute: '@integer(0,300)',
    typeNumberNoFormat_Page: '@integer(1,10)',
    typeNumberNoFormat_Price: '@float(1,1000)',
    typeNumberNoFormat_Ratio: '@float(0,1)',
    typeNumberNoFormat_Score: '@integer(60,100)',
    typeNumberNoFormat_Second: '@integer(0,300)',
    typeNumberNoFormat_Size: '@integer(10,50)',
    typeNumberNoFormat_Sort: '@integer(1,100)',
    typeNumberNoFormat_Status: '@integer(0,3)',
    typeNumberNoFormat_Timestamp: '@integer(1600000000,1800000000)',
    typeNumberNoFormat_Year: '@integer(2000,2027)',
    typeStringNoFormat_Address: '@county(true)',
    typeStringNoFormat_Area: '@city(true)',
    typeStringNoFormat_Avatar: '@image(200x100, @color, @color)',
    typeStringNoFormat_City: '@city',
    typeStringNoFormat_Color: '@color',
    typeStringNoFormat_Count: /^(?:[1-9]\d{1,3}|10000)$/,
    typeStringNoFormat_County: '@county',
    typeStringNoFormat_CreatedAt: '@datetime',
    typeStringNoFormat_Department: /财务部|研发部|产品部|设计部|技术部|测试部|运维部|品牌部|企划部|人事部/,
    typeStringNoFormat_Description: '@ctitle(10,50)',
    typeStringNoFormat_Distance: /^\d{1,4}(\.\d{1,2})?$/,
    typeStringNoFormat_Email: '@email',
    typeStringNoFormat_Hour: /^(?:[0-9]|[1-9]\d|[12]\d{2}|300)$/,
    typeStringNoFormat_Id: '@guid',
    typeStringNoFormat_Ip: '@ip',
    typeStringNoFormat_Max: /^(?:[0-9]|[1-9]\d|[12]\d{2}|300)$/,
    typeStringNoFormat_Org: /财务部|研发部|产品部|设计部|技术部|测试部|运维部|品牌部|企划部|人事部/,
    typeStringNoFormat_Organization: /财务部|研发部|产品部|设计部|技术部|测试部|运维部|品牌部|企划部|人事部/,
    typeStringNoFormat_OrgName: /财务部|研发部|产品部|设计部|技术部|测试部|运维部|品牌部|企划部|人事部/,
    typeStringNoFormat_Phone: /1[3-9]\d{9}/,
    typeStringNoFormat_Province: '@province',
    typeStringNoFormat_Ratio: /^(?:0|1|0\.\d+)$/,
    typeStringNoFormat_Status: /^[0-3]$/,
    typeStringNoFormat_Title: '@ctitle(5,10)',
    typeStringNoFormat_Username: '@cname',
    typeStringNoFormat_Uuid: '@guid',
  }
}
function ApiResponseResumeInfoMobileResp() {
  return {
    code: 200,
    data: ResumeInfoMobileResp(),
    timestamp: '@integer(1600000000,1800000000)',
  }
}
function ApiResponseStationADetail() {
  return {
    stationAFlag: '@string(5,50)',
  }
}
function ApiResponseVoid() {
  return {
    code: 200,
    timestamp: '@integer(1600000000,1800000000)',
  }
}
function ComPageXiLanHuaLieBiao() {
  return {
    'records|1-20': [XiLanHuaLieBiao()],
    size: '20',
    total: () => {
      return +this?.size * 10 || 100
    },
  }
}
function EarthDeptMetaRespeFanHuiMoXing(n = 2) {
  if (n <= 0) {
    return {
      deptName: /财务部|研发部|产品部|设计部|技术部|测试部|运维部|品牌部|企划部|人事部/,
      id: '@integer(1,10000)',
      mainDept: '@boolean',
      parentId: '@integer(1,10000)',
    }
  }
  n = n - 1

  return {
    'childDeptList|1-20': [EarthDeptMetaRespeFanHuiMoXing(n)],
    deptName: /财务部|研发部|产品部|设计部|技术部|测试部|运维部|品牌部|企划部|人事部/,
    id: '@integer(1,10000)',
    mainDept: '@boolean',
    parentId: '@integer(1,10000)',
  }
}
function HappyPlanAddCustomerListReq() {
  return {
    customerType: '@string(5,50)',
    id: '@integer(1,10000)',
  }
}
function HappyPlanAddCustomerReq() {
  return {
    'addCustomerList|1-20': [HappyPlanAddCustomerListReq()],
    'dateList|1-20': [null],
  }
}
function NvWaBuTianLaoBing() {
  return {
    blacklistRecordCnt: '@integer(3,1000)',
    certificateName: '@ctitle(5,10)',
    certificateStatus: /^[0-3]$/,
    workNature: '@string(5,50)',
  }
}
function ProjectMemberResp() {
  return {
    roleName: '@ctitle(5,10)',
    userName: '@cname',
  }
}
function ResumeInfoMobileResp() {
  return {
    age: /^\d{2}$/,
    'certificateNameList|1-20': ['@ctitle(5,10)'],
    'certificates|1-20': [NvWaBuTianLaoBing()],
    certStatusMark: /^[0-3]$/,
  }
}
function SpecialCommentResp() {
  return {
    content: '@ctitle(10,50)',
  }
}
function XiLanHuaLieBiao() {
  return {
    areaScope: '@city(true)',
    businessLicenseUrl: '@image(200x100, @color, @color)',
    endDate: '@datetime',
    firstCooperationTime: '@datetime',
    id: '@integer(1,10000)',
    investment: '@integer(3,1000)',
    name: '@ctitle(5,10)',
    personType: '@integer(3,1000)',
  }
}
module.exports = {
  ApiResponseBoolean,
  ApiResponseComPageProjectMemberResp,
  ApiResponseComPageXiLanHuaLieBiao,
  ApiResponseLegalProjectResp,
  ApiResponseObject,
  ApiResponseObjectMockRules,
  ApiResponseResumeInfoMobileResp,
  ApiResponseStationADetail,
  ApiResponseVoid,
  ComPageXiLanHuaLieBiao,
  EarthDeptMetaRespeFanHuiMoXing,
  HappyPlanAddCustomerListReq,
  HappyPlanAddCustomerReq,
  NvWaBuTianLaoBing,
  ProjectMemberResp,
  ResumeInfoMobileResp,
  SpecialCommentResp,
  XiLanHuaLieBiao,
}
