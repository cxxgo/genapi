import Mock from 'better-mock'
export function ApiResponseComPageToDoEventResp() {
  return {
    code: 200,
    data: ComPageToDoEventResp(),
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
export function ApiResponseMapStringObject() {
  return {
    code: 200,
    data: '',
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
export function ApiResponseObject() {
  return {
    code: 200,
    data: '',
    msg: '@string(5,50)',
    success: '@boolean',
    timestamp: '@datetime',
    traceId: '@guid',
  }
}
export function ApiResponseUserResp() {
  return {
    code: 200,
    data: UserResp(),
    msg: '@string(5,50)',
  }
}
export function ComPageToDoEventResp() {
  return {
    current: '@string(5,50)',
    'records|1-20': [ToDoEventResp()],
    size: '20',
    total: () => {
      return +this?.size * 10 || 100
    },
  }
}
export function RecommendBusinessPlanDTO() {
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
export function SpecialCommentResp() {
  return {
    content: '@string(5,50)',
  }
}
export function ToDoEventResp() {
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
export function UpdateUserReq() {
  return {
    name: '@ctitle(5,10)',
  }
}
export function UploadResult() {
  return {
    url: '@url',
  }
}
export function UserResp() {
  return {
    extra: '',
    id: '@guid',
    name: '@ctitle(5,10)',
    status: /ACTIVE|DISABLED/,
    'tags|1-20': ['@string(5,50)'],
  }
}
