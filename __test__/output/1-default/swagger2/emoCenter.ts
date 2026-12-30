const request: any = () => {}
import type {
  ApiResponseBoolean,
  ApiResponseComPageXiLanHuaLieBiao,
  ApiResponseVoid,
  EarthDeptMetaRespeFanHuiMoXing,
} from './_interfaces.ts'

/** 入参注释含特殊字符与换行，且有枚举 */
export function emoCenterApiEnterpriseListGet(
  data: {
    // 市
    city?: string
    // UN_COOPERATE("未合作"), IN_COOPERATE("合作中"), EXPIRE_COOPERATE("合作到期"), TERMINATE_COOPERATING("终止合作中"), TERMINATE_LOG_OFF("终止待注销"), FORWARD_LOG_OFF("终止已注销"), EXPIRE_LOG_OFF("到期已注销"),
    cooperateStatus?:
      | 'EXPIRE_COOPERATE'
      | 'EXPIRE_LOG_OFF'
      | 'FORWARD_LOG_OFF'
      | 'IN_COOPERATE'
      | 'TERMINATE_COOPERATING'
      | 'TERMINATE_LOG_OFF'
      | 'UN_COOPERATE'
  },
  config?: any
): Promise<ApiResponseComPageXiLanHuaLieBiao> {
  return request.get('/emo-center/api/enterprise/list', data, config)
}

/** DELETE 请求，入参为单个 in path（int64） */
export function emoCenterApiV1TastyWorkHistoryIdDelete(
  data: { id?: string },
  config?: any
): Promise<ApiResponseBoolean> {
  const { id } = data
  return request.delete(`/emo-center/api/v1/tasty/work-history/${id}`, undefined, config)
}

/** PUT 请求，入参 body 定义缺失时降级为 any */
export function emoCenterAuthExecutePut(data: unknown, config?: any): Promise<ApiResponseVoid> {
  return request.put('/api/emo-center/auth/execute', data, config)
}

/** 入参为 int64 query，出参是数组 */
export function emoCenterEffectiveDeptGet(
  data: { platformEnterpriseId?: string; platformSkyId?: string },
  config?: any
): Promise<EarthDeptMetaRespeFanHuiMoXing[]> {
  return request.get('/api/emo-center/effective/dept', data, config)
}
