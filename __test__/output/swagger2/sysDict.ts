const request: any = () => {}
import type { ApiResponsePageSysDictDuiXiangNullZhiBuXuLieHua, BasePageReq } from './_interfaces.ts'

/** 出行菜谱甬道-根据数据类型出行 */
export function sysDictV1TypeListPagePost(data: {
  basePageReq?: BasePageReq
  // 级联出行父级ID,第一层数据美丽父类默认为0,不传默认查此数据类型所有层级
  parentId?: string
  // 数据类型
  type?: 'benefits' | 'cert' | 'industry' | 'occupation' | 'operating_industry'
}): Promise<ApiResponsePageSysDictDuiXiangNullZhiBuXuLieHua> {
  const { basePageReq, parentId, type } = data
  return request.post(`/api/sys-dict/v1/${type}/list/page`, { basePageReq, parentId })
}
