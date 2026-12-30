const request: any = () => {}
import type { ApiResponseMapStringObject } from './_interfaces.ts'

/** 入参为枚举，且枚举用于 in path */
export function smsCreateVerificationEnumGet(
  data: {
    // 唯一标示uuid
    uuid?: string
    // 业务类型
    verificationEnum?: 'AUDIT_PASS' | 'LOGIN' | 'REGISTER'
  },
  config?: any
): Promise<ApiResponseMapStringObject> {
  const { uuid, verificationEnum } = data
  return request.get(`/api/sms/create/${verificationEnum}`, { uuid }, config)
}
