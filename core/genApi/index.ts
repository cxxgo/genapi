import type { IParsered, UserConfig } from '../types'
import path from 'node:path'
import log from 'npmlog'
import { STATION_CONCURRENCY } from '../constant'
import { execAsync, groupApiByFileName, mapWithConcurrency } from '../utils'
import { finishStatus, initStatus, updateStatus } from '../utils/status'
import { defaultApiBody, writeApi } from './writeApi'
import { writeInterface } from './writeInterface'

const CWD = process.cwd()
const FORMATTER_CONCURRENCY = 4

export async function genApi(data: IParsered[], formatter?: UserConfig['formatter']) {
  const files = await genParaller(data)
  finishStatus()
  if (formatter && typeof formatter === 'function') {
    await runFormatter(files, formatter)
  }
}

function genParaller(data: IParsered[]): Promise<string[]> {
  return mapWithConcurrency(data, STATION_CONCURRENCY, item => genStation(item))
    .then(results => results.flat())
}

/** 生成单个站点的api */
async function genStation(data: IParsered): Promise<string[]> {
  const outputDir = path.join(CWD, data.outputDir) // 文件输出目录
  const apiGroup = groupApiByFileName(data.apis)
  const apiCount = (data.apis || []).length

  try {
    const apiFiles = await writeApi(apiGroup, data.interfaces, { outputDir, apiBody: data.apiBody || defaultApiBody, httpTpl: data.httpTpl || '' })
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
  initStatus(['formatter'])
  updateStatus('formatter', 'loading', 'formatter 执行中')
  try {
    // 收集命令并去重：批量写法（基于 filePaths）会返回同一条命令，只启动一次进程
    const commands = new Map<string, string>()
    files.forEach((filePath) => {
      const fmt = formatter({ filePath, filePaths: files })
      if (!fmt) {
        return
      }
      const cmds = Array.isArray(fmt) ? fmt : [fmt]
      cmds.forEach((cmd) => {
        if (cmd && !commands.has(cmd))
          commands.set(cmd, filePath)
      })
    })

    const queue = [...commands.keys()]
    const workers = Array.from({ length: Math.min(FORMATTER_CONCURRENCY, queue.length) }, async () => {
      while (queue.length) {
        const cmd = queue.shift()!
        try {
          await execAsync(cmd)
        }
        catch (err) {
          log.error('自定义格式化失败:', commands.get(cmd), err)
        }
      }
    })
    await Promise.all(workers)
    updateStatus('formatter', 'success', 'formatter 执行完成')
  }
  catch (error) {
    updateStatus('formatter', 'error', 'formatter 执行失败')
    log.verbose('formatter 执行失败:', error)
  }
  finishStatus()
}
