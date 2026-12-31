function ApiResponseObject() {
  return {
    code: 200,
    data: ApiResponseObjectData(),
    timestamp: '@datetime',
  }
}
function ApiResponseObjectData() {}
function HappyPlanAddCustomerReq() {
  return {
    'addCustomerList|1-20': [''],
    'dateList|1-20': [''],
  }
}
module.exports = { ApiResponseObject, ApiResponseObjectData, HappyPlanAddCustomerReq }
