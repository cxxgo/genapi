const request: any = () => {}
import type { ApiResponseResumeInfoMobileResp } from './_interfaces.ts'

/** 路径末尾有斜杠且无入参 */
export function mobilePersonResumeGet(config?: any): Promise<ApiResponseResumeInfoMobileResp> {
  return request.get('/api/mobile/person/resume/', undefined, config)
}
