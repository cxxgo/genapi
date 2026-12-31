import Mock from 'better-mock'
export function ApiResponseObject() {
  return {
    code: 200,
    data: ApiResponseObjectData(),
    success: '@boolean',
    timestamp: '@datetime',
  }
}
export function ApiResponseObjectData() {}
export function ApiResponseUserResp() {
  return {
    code: 200,
    data: UserResp(),
    msg: '@string(5,50)',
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
    extra: '@string(5,50)',
    id: '@guid',
    name: '@ctitle(5,10)',
    status: /ACTIVE|DISABLED/,
    'tags|1-20': ['@string(5,50)'],
  }
}
