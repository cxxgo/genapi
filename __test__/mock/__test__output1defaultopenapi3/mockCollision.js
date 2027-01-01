import Mock from 'better-mock'
import { ApiResponseStationBDetail } from './_interfaces'

/** 验证跨站点命中 */
export const mockCollisionSpecialGet = () => Mock.mock(ApiResponseStationBDetail())
