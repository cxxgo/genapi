import Mock from 'better-mock'
import { ApiResponseCaiLiaoQingDanZuYiFuShiTu, ApiResponseVoid } from './_interfaces'

/** 响应 200 无 schema，出参降级为 any */
export const importBusinessConfigsBusinessKeyGet = () => Mock.mock(ApiResponseCaiLiaoQingDanZuYiFuShiTu())

/** PUT 请求，入参既有 in path 又有 in formData，有 contentType */
export const importBusinessConfigsBusinessKeyPut = () => Mock.mock(ApiResponseVoid())
