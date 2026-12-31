import Mock from 'better-mock'
export function ApiResponseObject() {
  return {
    code: 200,
    data: ApiResponseObjectData(),
    timestamp: '@datetime',
  }
}
export function ApiResponseObjectData() {}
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
