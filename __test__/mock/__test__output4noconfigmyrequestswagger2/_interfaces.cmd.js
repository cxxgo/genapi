function ApiResponseBoolean() {
  return {
    code: 200,
    data: '@boolean',
    timestamp: '@datetime',
  }
}
function ApiResponseComPageXiLanHuaLieBiao() {
  return {
    code: 200,
    data: ComPageXiLanHuaLieBiao(),
    timestamp: '@datetime',
  }
}
function ApiResponseObject() {
  return {
    code: 200,
    data: ApiResponseObjectData(),
    timestamp: '@datetime',
  }
}
function ApiResponseObjectData() {}
function ApiResponseResumeInfoMobileResp() {
  return {
    code: 200,
    data: ResumeInfoMobileResp(),
    timestamp: '@datetime',
  }
}
function ApiResponseVoid() {
  return {
    code: 200,
    timestamp: '@datetime',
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
      deptName: '@ctitle(5,10)',
      id: '@guid',
      mainDept: '@boolean',
      parentId: '@guid',
    }
  }
  n = n - 1

  return {
    'childDeptList|1-20': [EarthDeptMetaRespeFanHuiMoXing(n)],
    deptName: '@ctitle(5,10)',
    id: '@guid',
    mainDept: '@boolean',
    parentId: '@guid',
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
function NvWaBuTianLaoBing() {
  return {
    blacklistRecordCnt: '@string(5,50)',
    certificateName: '@ctitle(5,10)',
    certificateStatus: '@string(5,50)',
    workNature: '@string(5,50)',
  }
}
function ResumeInfoMobileResp() {
  return {
    age: '@string(5,50)',
    'certificateNameList|1-20': ['@ctitle(5,10)'],
    'certificates|1-20': [NvWaBuTianLaoBing()],
    certStatusMark: '@string(5,50)',
  }
}
function SpecialCommentResp() {
  return {
    content: '@string(5,50)',
  }
}
function XiLanHuaLieBiao() {
  return {
    areaScope: '@string(5,50)',
    businessLicenseUrl: '@image(200x100, @color, @color)',
    endDate: '@datetime',
    firstCooperationTime: '@datetime',
    id: '@guid',
    investment: '@integer(3,1000)',
    name: '@ctitle(5,10)',
    personType: '@integer(3,1000)',
  }
}
module.exports = {
  ApiResponseBoolean,
  ApiResponseComPageXiLanHuaLieBiao,
  ApiResponseObject,
  ApiResponseObjectData,
  ApiResponseResumeInfoMobileResp,
  ApiResponseVoid,
  ComPageXiLanHuaLieBiao,
  EarthDeptMetaRespeFanHuiMoXing,
  HappyPlanAddCustomerListReq,
  HappyPlanAddCustomerReq,
  NvWaBuTianLaoBing,
  ResumeInfoMobileResp,
  SpecialCommentResp,
  XiLanHuaLieBiao,
}
