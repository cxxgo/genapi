import type { IParsered, UserConfig } from '../types'
import path from 'node:path'
import log from 'npmlog'
import { execAsync, groupApiByFileName } from '../utils'
import { finishStatus, initStatus, updateStatus } from '../utils/status'
import { writeApi } from './writeApi'
import { writeInterface } from './writeInterface'

const CWD = process.cwd()

export async function genApi(data: IParsered[], formatter?: UserConfig['formatter']) {
  const files = await genParaller(data)
  finishStatus()
  if (formatter && typeof formatter === 'function') {
    await runFormatter(files, formatter)
  }
}

function genParaller(data: IParsered[]): Promise<string[]> {
  return Promise.all(data.map(item => genStation(item)))
    .then(results => results.flat())
}

/** 生成单个站点的api */
async function genStation(data: IParsered): Promise<string[]> {
  const outputDir = path.join(CWD, data.outputDir) // 文件输出目录
  const apiGroup = groupApiByFileName(data.apis)
  const apiCount = (data.apis || []).length
  updateStatus(data.outputDir, 'loading', `${apiCount} 个接口生成中`, data.swaggerUrl)

  try {
    const apiFiles = await writeApi(apiGroup, data.interfaces, { outputDir, apiBody: data.apiBody!, httpTpl: data.httpTpl || '' })
    const interfaceFiles = await writeInterface(data.interfaces, { outputDir })
    updateStatus(data.outputDir, 'success', `${apiCount} 个接口生成完成`, data.swaggerUrl)
    return [...apiFiles, ...interfaceFiles]
  }
  catch (error) {
    updateStatus(data.outputDir, 'error', '接口生成失败', data.swaggerUrl)
    log.verbose('接口生成失败:', data.swaggerUrl, error)
    return []
  }
}

/** 统一执行用户配置的 formatter */
async function runFormatter(files: string[], formatter: NonNullable<UserConfig['formatter']>) {
  process.stdout.write('\n')
  initStatus(['formatter'])
  updateStatus('formatter', 'loading', 'formatter 执行中')
  try {
    for (const filePath of files) {
      const fmt = formatter({ filePath })
      if (!fmt)
        continue
      try {
        await execAsync(fmt)
      }
      catch (err) {
        console.error('自定义格式化失败:', filePath, err)
      }
    }
    updateStatus('formatter', 'success', 'formatter 执行完成')
  }
  catch (error) {
    updateStatus('formatter', 'error', 'formatter 执行失败')
    log.verbose('formatter 执行失败:', error)
  }
  finishStatus()
}
