const request: any = () => {}
import type { ApiResponseBoolean, JobAddDesktopReq } from './_interfaces.ts'

/** 添加成员 */
export function jobAddDesktopPost(data: JobAddDesktopReq[]): Promise<ApiResponseBoolean> {
  return request.post('/api/job/addDesktop', data)
}
