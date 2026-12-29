const request: any = () => {}
import type { ApiResponseVoid } from './_interfaces.ts'

/** 批量辟邪刀-小麦同意/拒绝 */
export function empowerDoorReDesktopOperEmTypeGet(data: {
  code?: string
  refuseReason?: string
  type?: 'AGREE' | 'REFUSE'
}): Promise<ApiResponseVoid> {
  const { code, refuseReason, type } = data
  return request.get(`/api/empower/doorRe/desktopOper/em/${type}`, { code, refuseReason })
}
