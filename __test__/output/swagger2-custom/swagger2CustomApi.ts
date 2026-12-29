const myRequest = () => {}
import type {
  _123EmoCenterWhiteDetailResp,
  ApiResponse,
  ApiResponseBoolean,
  ApiResponseComPageContactResp,
  ApiResponseComPageXiLanHuaLieBiao,
  ApiResponseKeyBorardRespDuiXiang,
  ApiResponseListBirdF2fKeyBorardListResp,
  ApiResponseListGreenBookGratefulInfoResp,
  ApiResponseListJobCategoryConfigResp,
  ApiResponseListJuanXinCaiChiGuanTouShuiGuoDao,
  ApiResponseListListLong,
  ApiResponseListTreeLong,
  ApiResponseListWenJianShangChuanXiangYing,
  ApiResponseObject,
  ApiResponsePageSysDictDuiXiangNullZhiBuXuLieHua,
  ApiResponseResumeInfoMobileResp,
  ApiResponseVoid,
  BasePageReq,
  ContactReq,
  EarthDeptMetaRespeFanHuiMoXing,
  EntReSetReq,
  FileSystemResource,
  HappyPlanAddCustomerReq,
  JobAddDesktopReq,
  PageDesktopAddRecordReq,
  SaveRandomReq,
  TongGuoJuJueApproveReq,
} from './_interfaces.ts'

/** 获取甬道 */
export function birdf2fApiBirdf2fListPost(data) {
  return myRequest.post('/prefix/api/birdf2f/api/birdf2f/list', data)
}

/** 导出未激活成员甬道 */
export function desktopAddRecordExportPost(data) {
  return myRequest.post('/prefix/api/desktopAddRecord/export', data)
}

/** 这个接口出参树形结构，同样的children 结构导致 mock 函数死循环了 */
export function emoCenterApiAdminJobCategoryByParentIdsGet(data) {
  return myRequest.get('/prefix/Emo-Center/api/admin/job-Category//byParentIds', data)
}

/** 这个接口的入参既有 in path, 又有 in body */
export function emoCenterApiEmpowerEnterpriseReUpEntReSetEnterpriseIdPost(data) {
  const { enterpriseId, req } = data
  return myRequest.post(`/prefix/emo-center/api/empower/enterpriseRe/upEntReSet/${enterpriseId}`, data)
}

/** 这个接口注释、入参注释、出参注释 有特殊字符 ， 等，导致报错 */
export function emoCenterApiEnterpriseListGet(data) {
  return myRequest.get('/prefix/emo-center/api/enterprise/list', data)
}

/** 这个接口处理后的 parsedData 里的type为空，导出出现形如 'data|1-20': [()] 的错误mock数据 */
export function emoCenterApiFeeRuleGetCooperateTypeIdsByFeeIdGet(data) {
  return myRequest.get('/prefix/emo-center/api/feeRule/getCooperateTypeIdsByFeeId', data)
}

/** 这个接口的入参既有 in query,又有 in body */
export function emoCenterApiSearchRecordDeleteByKeywordsPost(data) {
  return myRequest.post('/prefix/emo-center/api/searchRecord/deleteByKeywords', data)
}

/** 这是一个 delete 请求 */
export function emoCenterApiV1TastyWorkHistoryIdDelete(data) {
  const { id } = data
  return myRequest.delete(`/prefix/emo-center/api/v1/tasty/work-history/${id}`, data)
}

/** 这是一个 put 请求 */
export function emoCenterAuthExecutePut(data) {
  return myRequest.put('/prefix/api/emo-center/auth/execute', data)
}

/** 返回数值是个数组而非对象 */
export function emoCenterEffectiveDeptGet(data) {
  return myRequest.get('/prefix/api/emo-center/effective/dept', data)
}

/** 参数在路径上 */
export function emoCenterWhiteGetWhiteIdGet(data) {
  const { whiteId } = data
  return myRequest.get(`/prefix/api/emo-center/white/get/${whiteId}`, data)
}

/** 这个接口出参type是object, 需要处理成any */
export function emoEmoEmployeeTreeGet(data) {
  return myRequest.get('/prefix/api/emo/emo/employee/tree', data)
}

/** 批量辟邪刀-小麦同意/拒绝 */
export function empowerDoorReDesktopOperEmTypeGet(data) {
  const { code, refuseReason, type } = data
  return myRequest.get(`/prefix/api/empower/doorRe/desktopOper/em/${type}`, data)
}

/** 文件上传 */
export function fileUploadPost(data) {
  return myRequest.post('/prefix/api/file/upload', data)
}

/** 获取旅客甬道 */
export function greenBookListGratefulInfoGet(data) {
  return myRequest.get('/prefix/api/greenBook/listGratefulInfo', data)
}

/** 这个接口的出参是个 error model, 在 interface 里找不到, 得处理成空字符串 */
export function happyPlanAddCustomerGet(data) {
  return myRequest.get('/prefix/api/happyPlan/addCustomer', data)
}

/** 常用联系人 */
export function hiallOftenContactPost(data) {
  return myRequest.post('/prefix/api/hiall/oftenContact', data)
}

/** 获取材料清单组信息（衣服视图，不含模板生成策略等背板字段） */
export function importBusinessConfigsBusinessKeyGet(data) {
  const { businessKey } = data
  return myRequest.get(`/prefix/api/import/business-configs/${businessKey}`, data)
}

/** 上传 JSON 文件保存材料清单 */
export function importBusinessConfigsBusinessKeyPut(data) {
  const { businessKey, file } = data
  return myRequest.put(`/prefix/api/import/business-configs/${businessKey}`, data)
}

/** 添加成员 */
export function jobAddDesktopPost(data) {
  return myRequest.post('/prefix/api/job/addDesktop', data)
}

/** 铜钱草热气球信息 */
export function keyBorardCatInfoGet(data) {
  return myRequest.get('/prefix/api/keyBorard/catInfo', data)
}

/** 这个接口的路径末尾有斜杠 */
export function mobilePersonResumeGet() {
  return myRequest.get('/prefix/api/mobile/person/resume/')
}

/** 通过/拒绝 */
export function requestApprovePost(data) {
  return myRequest.post('/prefix/api/request/approve', data)
}

/** 出行菜谱甬道-根据数据类型出行 */
export function sysDictV1TypeListPagePost(data) {
  const { basePageReq, parentId, type } = data
  return myRequest.post(`/prefix/api/sys-dict/v1/${type}/list/page`, data)
}

/** 添加token到缓存 */
export function tokenAddTokenToShangyunCachePost(data) {
  return myRequest.post('/prefix/api/token/addTokenToShangyunCache', data)
}

/** 校验token */
export function tokenCheckTokenPost(data) {
  return myRequest.post('/prefix/api/token/checkToken', data)
}

/** 批量导入 */
export function v1ConfigCredentialStandardUploadPost(data) {
  return myRequest.post('/prefix/thk/api/v1/config/credential-standard/upload', data)
}

/** 持罐头水果刀 */
export function v1TastyCredentialGet(data) {
  return myRequest.get('/prefix/thk/api/v1/tasty/credential', data)
}
