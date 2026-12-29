const request: any = () => {}
import type { ApiResponseListBirdF2fKeyBorardListResp, SaveRandomReq } from './_interfaces.ts'

/** 获取甬道 */
export function birdf2fApiBirdf2fListPost(data: SaveRandomReq): Promise<ApiResponseListBirdF2fKeyBorardListResp> {
  return request.post('/api/birdf2f/api/birdf2f/list', data)
}
