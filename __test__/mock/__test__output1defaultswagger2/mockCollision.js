import Mock from 'better-mock'
import { ApiResponseStationADetail } from './_interfaces'

/** 验证跨站点命中 */
export const mockCollisionIdGet = () => Mock.mock(ApiResponseStationADetail())
