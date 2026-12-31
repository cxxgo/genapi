import Mock from 'better-mock'
export function ApiResponseObject() {
  return {
    code: 200,
    data: ApiResponseObjectData(),
    timestamp: '@datetime',
  }
}
export function ApiResponseObjectData() {}
export function HappyPlanAddCustomerReq() {
  return {
    'addCustomerList|1-20': [''],
    'dateList|1-20': [''],
  }
}
