import type { IMock, IParsered } from '../types'
import path from 'node:path'
import { getErrorMessage } from '../utils'
import { cleanDir } from '../utils/file'
import { finishStatus, initStatus, log, updateStatus } from '../utils/log'
import { getMockPath } from './mockUtils'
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
  if (showStatus) {
    log.blank()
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
      data.forEach(item => updateStatus(item.outputDir, 'success', successText, item.docUrl))
    }
  }
  catch (error) {
    if (showStatus) {
      updateStatus('mock', 'error', errorText)
    }
    else {
      data.forEach(item => updateStatus(item.outputDir, 'error', errorText, item.docUrl))
    }
    throw new Error(`${errorText}: ${getErrorMessage(error)}`)
  }
  finally {
    finishStatus()
  }
}

/** 生成所有站点的 mock 数据 */
function genMockParaller(data: IParsered[], mockConfig: IMock) {
  return Promise.all(data.map(item => genStationMock(item, mockConfig)))
}

/** 生成单个站点的 mock 数据（CommonJS 格式，供 mock 服务 require） */
async function genStationMock(data: IParsered, mockConfig: IMock) {
  const outputDir = path.join(MOCK_OUTPUT_DIR, data.stationFlag) // xxx/mock/station0
  await writeMockInterface(data.interfaces, { outputDir, fieldRules: mockConfig?.fieldRules })
}
