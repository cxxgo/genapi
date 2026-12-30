const request: any = () => {}
import type { ApiResponseObject } from './_interfaces.ts'

/** 同名参数分别声明为 in path 与 in query（path 与 query 同时取值） */
export function usersIdGet(
  data: {
    // 路径用户 ID
    id?: string
    // 查询条件 ID
    idQuery?: number
  },
  config?: any
): Promise<ApiResponseObject> {
  const { id, idQuery } = data
  return request.get(`/api/users/${id}`, { id: idQuery }, config)
}
