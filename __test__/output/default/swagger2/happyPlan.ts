const request: any = () => {}
import type { ApiResponseObject, HappyPlanAddCustomerReq } from './_interfaces.ts'

/** 定义名含中文与书名号泛型，需转拼音并规范化 */
export function happyPlanAddCustomerGet(data: HappyPlanAddCustomerReq, config?: any): Promise<ApiResponseObject> {
  return request.get('/api/happyPlan/addCustomer', data, config)
}
