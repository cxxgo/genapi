function ApiResponseObject() {
  return {
    code: 200,
    data: ApiResponseObjectData(),
    success: '@boolean',
    timestamp: '@datetime',
  }
}
function ApiResponseObjectData() {}
function ApiResponseUserResp() {
  return {
    code: 200,
    data: UserResp(),
    msg: '@string(5,50)',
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
    id: '@guid',
    name: '@ctitle(5,10)',
    status: /ACTIVE|DISABLED/,
    'tags|1-20': ['@string(5,50)'],
  }
}
module.exports = {
  ApiResponseObject,
  ApiResponseObjectData,
  ApiResponseUserResp,
  UpdateUserReq,
  UploadResult,
  UserResp,
}
