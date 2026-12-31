import Mock from 'better-mock'
export function ApiResponseBoolean() {
  return {
    code: 200,
    data: '@boolean',
    timestamp: '@datetime',
  }
}
export function ApiResponseComPageXiLanHuaLieBiao() {
  return {
    code: 200,
    data: ComPageXiLanHuaLieBiao(),
    timestamp: '@datetime',
  }
}
export function ApiResponseObject() {
  return {
    code: 200,
    data: ApiResponseObjectData(),
    timestamp: '@datetime',
  }
}
export function ApiResponseObjectData() {}
export function ApiResponseResumeInfoMobileResp() {
  return {
    code: 200,
    data: ResumeInfoMobileResp(),
    timestamp: '@datetime',
  }
}
export function ApiResponseVoid() {
  return {
    code: 200,
    timestamp: '@datetime',
  }
}
export function ComPageXiLanHuaLieBiao() {
  return {
    'records|1-20': [XiLanHuaLieBiao()],
    size: '20',
    total: () => {
      return +this?.size * 10 || 100
    },
  }
}
export function EarthDeptMetaRespeFanHuiMoXing(n = 2) {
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
export function HappyPlanAddCustomerListReq() {
  return {
    customerType: '@string(5,50)',
    id: '@guid',
  }
}
export function HappyPlanAddCustomerReq() {
  return {
    'addCustomerList|1-20': [HappyPlanAddCustomerListReq()],
    'dateList|1-20': [''],
  }
}
export function NvWaBuTianLaoBing() {
  return {
    blacklistRecordCnt: '@string(5,50)',
    certificateName: '@ctitle(5,10)',
    certificateStatus: '@string(5,50)',
    workNature: '@string(5,50)',
  }
}
export function ResumeInfoMobileResp() {
  return {
    age: '@string(5,50)',
    'certificateNameList|1-20': ['@ctitle(5,10)'],
    'certificates|1-20': [NvWaBuTianLaoBing()],
    certStatusMark: '@string(5,50)',
  }
}
export function SpecialCommentResp() {
  return {
    content: '@string(5,50)',
  }
}
export function XiLanHuaLieBiao() {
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
