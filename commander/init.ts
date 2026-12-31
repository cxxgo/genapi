import fs from 'node:fs'
import { DEFAULT_CONFIG_PATH } from '../core/constant'
import { getErrorMessage, writeAndPrettify } from '../core/utils'
import { log } from '../core/utils/log'
import { apiConfigTpl_js, apiConfigTpl_ts } from './template'

/**
 * 初始化配置文件
 * @param force 强制覆盖本地配置文件
 */
export async function init(options) {
  const configFilePath = DEFAULT_CONFIG_PATH.ts // 默认生成 ts 配置文件
  const existConfPath = Object.values(DEFAULT_CONFIG_PATH).find(confPath => fs.existsSync(confPath))

  try {
    // 强制初始化，覆盖本地 apiconfig
    if (options?.force) {
      await writeConfigFile(existConfPath || configFilePath)
    }
    else {
      if (existConfPath) {
        log.warn('本地已经存在配置文件, 如需覆盖，请添加 --force 参数')
      }
      else {
        await writeConfigFile(configFilePath)
      }
    }
  }
  catch (error) {
    log.error(getErrorMessage(error))
    process.exitCode = 1
  }
}

/** 将 apiconfig 写入到本地 */
async function writeConfigFile(configFilePath) {
  try {
    const ext = configFilePath.split('.').pop() // 后缀 ts or js
    await writeAndPrettify({ targetFile: configFilePath, content: ext === 'ts' ? apiConfigTpl_ts : apiConfigTpl_js })
    log.success('配置文件创建成功')
  }
  catch (error) {
    throw new Error(`配置文件创建失败: ${getErrorMessage(error)}`)
  }
}
