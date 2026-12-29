const request: any = () => {}
import type { ApiResponseMapStringObject } from './_interfaces.ts'

/** 获取校验对象 */
export function smsCreateVerificationEnumGet(data: {
  // 唯一标示uuid
  uuid?: string
  // 业务类型
  verificationEnum?:
    | 'ACTIVITY_BINDING'
    | 'AUDIT_PASS'
    | 'AUDIT_REFUSE'
    | 'CHANNEL_LOGIN'
    | 'INVITE_LOGIN'
    | 'LOGIN'
    | 'PHONE_VALIDATE'
    | 'REGISTER'
    | 'RETRIEVE_PASSWORD'
    | 'SUPER_ACCEPT'
    | 'SUPER_TRANSFER'
    | 'UPDATE_PASSWORD'
}): Promise<ApiResponseMapStringObject> {
  return request.get('/api/sms/create/${verificationEnum}', data)
}
