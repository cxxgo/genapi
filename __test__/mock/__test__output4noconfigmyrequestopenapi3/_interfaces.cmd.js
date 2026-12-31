function ApiResponseComPageToDoEventResp() {
  return {
    code: 200,
    data: ComPageToDoEventResp(),
    timestamp: '@datetime',
  }
}
function ApiResponseMapStringObject() {
  return {
    code: 200,
    data: '',
  }
}
function ApiResponseObject() {
  return {
    code: 200,
    data: '',
    success: '@boolean',
    timestamp: '@datetime',
  }
}
function ApiResponseUserResp() {
  return {
    code: 200,
    data: UserResp(),
    msg: '@string(5,50)',
  }
}
function ComPageToDoEventResp() {
  return {
    'records|1-20': [ToDoEventResp()],
    size: '20',
    total: () => {
      return +this?.size * 10 || 100
    },
  }
}
function RecommendBusinessPlanDTO() {
  return {
    distance: '@string(5,50)',
    handlerName: '@ctitle(5,10)',
    maxCount: '@integer(3,1000)',
    planDate: '@datetime',
    tenantId: '@guid',
  }
}
function SpecialCommentResp() {
  return {
    content: '@string(5,50)',
  }
}
function ToDoEventResp() {
  return {
    created: '@datetime',
    id: '@guid',
    identifier: /CLOSED|CREATED|FORWARDED/,
    operator: '@string(5,50)',
    payload: '',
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
  ApiResponseComPageToDoEventResp,
  ApiResponseMapStringObject,
  ApiResponseObject,
  ApiResponseUserResp,
  ComPageToDoEventResp,
  RecommendBusinessPlanDTO,
  SpecialCommentResp,
  ToDoEventResp,
  UpdateUserReq,
  UploadResult,
  UserResp,
}
