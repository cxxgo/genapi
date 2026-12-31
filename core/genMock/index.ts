import type { IApiGroup, IMock, IParsered } from '../types'
import path from 'node:path'
import log from 'npmlog'
import { getErrorMessage, groupApiByFileName } from '../utils'
import { cleanDir } from '../utils/file'
import { finishStatus, initStatus, updateStatus } from '../utils/status'
import { getMockPath } from './mockUtils'
import { writeMockApi } from './writeMockApi'
import { writeMockIndex } from './writeMockIndex'
import { writeMockInterface } from './writeMockInterface'

let MOCK_OUTPUT_DIR = '' // mock 数据输出路径

/** 生成 mock 数据 */
export async function genMock(data: IParsered[], mockConfig: IMock, options?: {
  /** 是否自行输出 loading 状态，默认 true */
  showStatus?: boolean
  /** 完成文案，默认 'mock 数据生成完成' */
  successText?: string
  /** 失败文案，默认 'mock 数据生成失败' */
  errorText?: string
}) {
  const showStatus = options?.showStatus !== false
  const successText = options?.successText ?? 'mock 数据生成完成'
  const errorText = options?.errorText ?? 'mock 数据生成失败'
  MOCK_OUTPUT_DIR = await getMockPath()
  log.verbose('mock 数据输出路径', MOCK_OUTPUT_DIR)
  if (showStatus) {
    process.stdout.write('\n')
    initStatus(['mock'])
    updateStatus('mock', 'loading', 'mock 数据生成中')
  }
  try {
    cleanDir(MOCK_OUTPUT_DIR)
    await genMockParaller(data, mockConfig)
    if (showStatus) {
      updateStatus('mock', 'success', successText)
    }
    else {
      data.forEach(item => updateStatus(item.outputDir, 'success', successText, item.swaggerUrl))
    }
  }
  catch (error) {
    if (showStatus) {
      updateStatus('mock', 'error', errorText)
    }
    else {
      data.forEach(item => updateStatus(item.outputDir, 'error', errorText, item.swaggerUrl))
    }
    throw new Error(`${errorText}: ${getErrorMessage(error)}`)
  }
  finally {
    finishStatus()
  }
}

/** 生成所有站点的 mock 数据 */
function genMockParaller(data: IParsered[], mockConfig: IMock) {
  const fn: any[] = []
  const groupApiList: { outputDir: string, stationFlag: string, apiGroup: IApiGroup[] }[] = [] // 所有站点的 apiGroup 数据
  data.forEach((item) => {
    const apiGroup = groupApiByFileName(item.apis)
    groupApiList.push({ outputDir: item.outputDir, stationFlag: item.stationFlag, apiGroup })
    fn.push(genStationMock(item, apiGroup, mockConfig))
  })
  // 将所有站点的 mock 接口写入入口文件 mock/index.js
  fn.push(writeMockIndex(groupApiList, { mockRootPath: MOCK_OUTPUT_DIR }))
  return Promise.all(fn)
}

/** 生成单个站点的 mock数据 */
async function genStationMock(data: IParsered, apiGroup: IApiGroup[], mockConfig: IMock) {
  const outputDir = path.join(MOCK_OUTPUT_DIR, data.stationFlag) // xxx/mock/station0
  await Promise.all([
    writeMockApi(apiGroup, { absOutputDir: outputDir, fieldRules: mockConfig?.fieldRules }),
    writeMockInterface(data.interfaces, { outputDir, fieldRules: mockConfig?.fieldRules }),
    writeMockInterface(data.interfaces, { outputDir, fieldRules: mockConfig?.fieldRules, cmd: true }), // cmd格式， 用于 mock server
  ])
}
