import Mock from 'better-mock'
import {
  _123EmoCenterWhiteDetailResp,
  ApiResponse,
  ApiResponseBoolean,
  ApiResponseCaiLiaoQingDanZuYiFuShiTu,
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
  EarthDeptMetaRespeFanHuiMoXing,
  FileSystemResource,
} from './_interfaces'

/** 获取甬道 */
export const birdf2fApiBirdf2fListPost = () => Mock.mock(ApiResponseListBirdF2fKeyBorardListResp())

/** 导出未激活成员甬道 */
export const desktopAddRecordExportPost = () => Mock.mock(FileSystemResource())

/** 这个接口出参树形结构，同样的children 结构导致 mock 函数死循环了 */
export const emoCenterApiAdminJobCategoryByParentIdsGet = () => Mock.mock(ApiResponseListJobCategoryConfigResp())

/** 这个接口的入参既有 in path, 又有 in body */
export const emoCenterApiEmpowerEnterpriseReUpEntReSetEnterpriseIdPost = () => Mock.mock(ApiResponseVoid())

/** 这个接口注释、入参注释、出参注释 有特殊字符 ， 等，导致报错 */
export const emoCenterApiEnterpriseListGet = () => Mock.mock(ApiResponseComPageXiLanHuaLieBiao())

/** 这个接口处理后的 parsedData 里的type为空，导出出现形如 'data|1-20': [()] 的错误mock数据 */
export const emoCenterApiFeeRuleGetCooperateTypeIdsByFeeIdGet = () => Mock.mock(ApiResponseListListLong())

/** 这个接口的入参既有 in query,又有 in body */
export const emoCenterApiSearchRecordDeleteByKeywordsPost = () => Mock.mock(ApiResponseVoid())

/** 这是一个 delete 请求 */
export const emoCenterApiV1TastyWorkHistoryIdDelete = () => Mock.mock(ApiResponseBoolean())

/** 这是一个 put 请求 */
export const emoCenterAuthExecutePut = () => Mock.mock(ApiResponseVoid())

/** 返回数值是个数组而非对象 */
export const emoCenterEffectiveDeptGet = () =>
  Mock.mock({ 'theArray|1-10': [EarthDeptMetaRespeFanHuiMoXing()] }).theArray

/** 参数在路径上 */
export const emoCenterWhiteGetWhiteIdGet = () => Mock.mock(_123EmoCenterWhiteDetailResp())

/** 这个接口出参type是object, 需要处理成any */
export const emoEmoEmployeeTreeGet = () => Mock.mock(ApiResponseListTreeLong())

/** 批量辟邪刀-小麦同意/拒绝 */
export const empowerDoorReDesktopOperEmTypeGet = () => Mock.mock(ApiResponseVoid())

/** 文件上传 */
export const fileUploadPost = () => Mock.mock(ApiResponseListWenJianShangChuanXiangYing())

/** 获取旅客甬道 */
export const greenBookListGratefulInfoGet = () => Mock.mock(ApiResponseListGreenBookGratefulInfoResp())

/** 这个接口的出参是个 error model, 在 interface 里找不到, 得处理成空字符串 */
export const happyPlanAddCustomerGet = () => Mock.mock(ApiResponseObject())

/** 常用联系人 */
export const hiallOftenContactPost = () => Mock.mock(ApiResponseComPageContactResp())

/** 获取材料清单组信息（衣服视图，不含模板生成策略等背板字段） */
export const importBusinessConfigsBusinessKeyGet = () => Mock.mock(ApiResponseCaiLiaoQingDanZuYiFuShiTu())

/** 上传 JSON 文件保存材料清单 */
export const importBusinessConfigsBusinessKeyPut = () => Mock.mock(ApiResponseVoid())

/** 添加成员 */
export const jobAddDesktopPost = () => Mock.mock(ApiResponseBoolean())

/** 铜钱草热气球信息 */
export const keyBorardCatInfoGet = () => Mock.mock(ApiResponseKeyBorardRespDuiXiang())

/** 这个接口的路径末尾有斜杠 */
export const mobilePersonResumeGet = () => Mock.mock(ApiResponseResumeInfoMobileResp())

/** 通过/拒绝 */
export const requestApprovePost = () => Mock.mock(ApiResponse())

/** 出行菜谱甬道-根据数据类型出行 */
export const sysDictV1TypeListPagePost = () => Mock.mock(ApiResponsePageSysDictDuiXiangNullZhiBuXuLieHua())

/** 添加token到缓存 */
export const tokenAddTokenToShangyunCachePost = () => Mock.mock('')

/** 校验token */
export const tokenCheckTokenPost = () => Mock.mock('@boolean')

/** 批量导入 */
export const v1ConfigCredentialStandardUploadPost = () => Mock.mock(ApiResponseBoolean())

/** 持罐头水果刀 */
export const v1TastyCredentialGet = () => Mock.mock(ApiResponseListJuanXinCaiChiGuanTouShuiGuoDao())
