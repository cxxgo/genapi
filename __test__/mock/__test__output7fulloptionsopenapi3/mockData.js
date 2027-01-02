function ApiResponseObject() {
  return {
    code: 200,
    data: null,
    success: '@boolean',
    timestamp: '@integer(1600000000,1800000000)',
  }
}
function ApiResponseUserResp() {
  return {
    code: 200,
    data: UserResp(),
    msg: '@ctitle(10,50)',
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
    extra: '@string(5,50)',
    id: '@integer(1,10000)',
    name: '@ctitle(5,10)',
    status: /ACTIVE|DISABLED/,
    'tags|1-20': ['@string(5,50)'],
  }
}
module.exports = { ApiResponseObject, ApiResponseUserResp, UpdateUserReq, UploadResult, UserResp }
