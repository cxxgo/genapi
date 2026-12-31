import Mock from 'better-mock'
import { EdgeComposition, EdgeLeaf, Ext1ExternalRoot } from './_interfaces'

/** path 级参数与操作级同名覆盖、参数 $ref/content、requestBody $ref、201 与 default 响应及 +json 媒体类型 */
export const edgeCompositionPut = () => Mock.mock(EdgeComposition())

/** 路径参数 $ref 与外部文件 $ref 双向引用 */
export const edgeExternalIdDelete = () => Mock.mock(Ext1ExternalRoot())

/** HEAD 方法与无 content 的 204/default 响应 */
export const edgeHeadHead = () => Mock.mock('')

/** OPTIONS 方法、表单请求体与 responses/headers $ref 多媒体类型 */
export const edgeOptionsOptions = () => Mock.mock(EdgeComposition())

/** 202 响应与顶层 oneOf 联合 schema */
export const edgeTopTypesPatch = () => Mock.mock(EdgeLeaf())

/** TRACE 方法、二进制请求体与顶层数组 schema 出参 */
export const edgeTraceTrace = () => Mock.mock({ 'theArray|1-10': [EdgeLeaf()] }).theArray
