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
function ApiResponseComPageBusinessPushDetail() {
  return {
    code: 200,
    data: ComPageBusinessPushDetail(),
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function ApiResponseComPageToDoEventResp() {
  return {
    code: 200,
    data: ComPageToDoEventResp(),
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
function ApiResponseMapStringObject() {
  return {
    code: 200,
    data: '',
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
function ApiResponseUserResp() {
  return {
    code: 200,
    data: UserResp(),
    msg: '@string(5,50)',
  }
}
function BasePageReq() {
  return {
    page: '@integer(3,1000)',
    size: '20',
  }
}
function BusinessPushDetail() {
  return {
    businessType: '@string(5,50)',
    enable: '@integer(3,1000)',
    id: '@guid',
    json: JSONObject(),
    planPushNum: '@integer(3,1000)',
    pushedNum: '@integer(3,1000)',
    remark: '@string(5,50)',
    ruleSettingTime: '@datetime',
  }
}
function ComPageBusinessPushDetail() {
  return {
    current: '@string(5,50)',
    'records|1-20': [BusinessPushDetail()],
    size: '20',
    total: () => {
      return +this.size * 10 || 100
    },
  }
}
function ComPageToDoEventResp() {
  return {
    current: '@string(5,50)',
    'records|1-20': [ToDoEventResp()],
    size: '20',
    total: () => {
      return +this.size * 10 || 100
    },
  }
}
function JSONObject() {
  return {
    empty: '@boolean',
    innerMap: '',
  }
}
function RecommendBusinessPlanDTO() {
  return {
    currentCount: '@integer(3,1000)',
    distance: '@string(5,50)',
    handlerId: '@guid',
    handlerName: '@ctitle(5,10)',
    maxCount: '@integer(3,1000)',
    planDate: '@datetime',
    tenantId: '@guid',
  }
}
function ToDoEventResp() {
  return {
    created: '@datetime',
    id: '@guid',
    identifier: /CLOSED|COMMENTED|CREATED|CREATED_SUB|DELETED|FINISHED|FORWARDED|REOPENED|UPDATED/,
    operator: '@string(5,50)',
    operatorAvatar: '@image(200x100, @color, @color)',
    operatorId: '@guid',
    payload: '',
    toDoId: '@guid',
  }
}
function UpdateUserReq() {
  return {
    name: '@ctitle(5,10)',
  }
}
function UploadResult() {
  return {
    url: '@url',
  }
}
function UserResp() {
  return {
    extra: '',
    id: '@guid',
    name: '@ctitle(5,10)',
    status: /ACTIVE|DISABLED/,
    'tags|1-20': ['@string(5,50)'],
  }
}
module.exports = {
  ApiResponse,
  ApiResponseComPageBusinessPushDetail,
  ApiResponseComPageToDoEventResp,
  ApiResponseMapStringObject,
  ApiResponseObject,
  ApiResponseUserResp,
  BasePageReq,
  BusinessPushDetail,
  ComPageBusinessPushDetail,
  ComPageToDoEventResp,
  JSONObject,
  RecommendBusinessPlanDTO,
  ToDoEventResp,
  UpdateUserReq,
  UploadResult,
  UserResp,
}
