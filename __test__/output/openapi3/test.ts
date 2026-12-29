const request: any = () => {}
import type { ApiResponse, ApiResponseObject, RecommendBusinessPlanDTO } from './_interfaces.ts'

/** 无注释 */
export function testGetGet(data: { input?: string }): Promise<ApiResponseObject> {
  return request.get('/api/test/get', data)
}

/** 无注释 */
export function testRecommendBusinessTestPost(data: RecommendBusinessPlanDTO): Promise<ApiResponseObject> {
  return request.post('/api/test/recommendBusinessTest', data)
}

/** 查询附近项目商机 */
export function testSearchBusinessProjectDistinceGet(data: {
  arg0?: string
  arg1?: string
  arg2?: string
}): Promise<ApiResponse> {
  return request.get('/api/test/searchBusinessProjectDistince', data)
}

/** 无注释 */
export function testUpdateEsDataBatchGet(data: { arg0?: string; idList?: string[] }): Promise<ApiResponse> {
  return request.get('/api/test/updateEsDataBatch', data)
}
