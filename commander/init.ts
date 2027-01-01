import fs from 'node:fs'
import { DEFAULT_CONFIG_PATH } from '../core/constant'
import { getErrorMessage, writeAndPrettify } from '../core/utils'
import { log } from '../core/utils/log'
import { apiConfigTpl_ts } from './template'

/**
 * 初始化配置文件
 * @param options 初始化选项
 * @param options.force 为 true 时强制覆盖本地配置文件
 */
export async function init(options: { force?: boolean }) {
  const configFilePath = DEFAULT_CONFIG_PATH.ts

  try {
    if (options?.force || !fs.existsSync(configFilePath)) {
      await writeConfigFile(configFilePath)
    }
    else {
      log.warn('本地已经存在配置文件, 如需覆盖，请添加 --force 参数')
    }
  }
  catch (error) {
    log.error(getErrorMessage(error))
    process.exitCode = 1
  }
}

/** 将 apiconfig 写入到本地 */
async function writeConfigFile(configFilePath: string) {
  try {
    await writeAndPrettify({ targetFile: configFilePath, content: apiConfigTpl_ts })
    log.success('配置文件创建成功')
  }
  catch (error) {
    throw new Error(`配置文件创建失败: ${getErrorMessage(error)}`)
  }
}
