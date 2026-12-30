const request: any = () => {}
import type { ApiResponseObject, RecommendBusinessPlanDTO } from './_interfaces.ts'

/** 入参为单个 in body（定义引用），路径命中 exclude 规则 */
export function testRecommendBusinessTestPost(
  data: RecommendBusinessPlanDTO,
  config?: any
): Promise<ApiResponseObject> {
  return request.post('/api/test/recommendBusinessTest', data, config)
}
