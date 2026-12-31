import Mock from 'better-mock'

/** 入参注释含特殊字符与换行，且有枚举 */
export const emoCenterApiEnterpriseListGet = () => Mock.mock('')

/** DELETE 请求，入参为单个 in path（int64） */
export const emoCenterApiV1TastyWorkHistoryIdDelete = () => Mock.mock('')

/** PUT 请求，入参 body 定义缺失时降级为 any */
export const emoCenterAuthExecutePut = () => Mock.mock('')

/** 入参为 int64 query，出参是数组 */
export const emoCenterEffectiveDeptGet = () => Mock.mock({ 'theArray|1-10': [''] }).theArray
