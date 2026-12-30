import type { UserConfig } from '../types'
import fs from 'node:fs'
import log from 'npmlog'
import { loadConfig as unconfigLoad } from 'unconfig'
import { DEFAULT_CONFIG_PATH } from '../constant'

/** 加载配置文件 */
export async function loadConfig(configPath: string): Promise<{ config?: any, sources?: any, error?: unknown }> {
  try {
    const { config, sources } = await unconfigLoad({
      sources: [
        {
          files: configPath,
          // default extensions
          extensions: ['ts', 'mts', 'cts', 'js', 'mjs', 'cjs', 'json', ''],
        },
      ],
    })
    return { config: typeof config === 'function' ? await config() : config, sources }
  }
  catch (error) {
    return { error }
  }
}

/**
 * 获取配置文件路径
 * @param optionConfig 用户通过 --config 参数传入的路径
 */
export function getConfigPath(optionConfig?: string) {
  // 传了，但是路径不存在
  if (optionConfig && !fs.existsSync(optionConfig)) {
    log.error(`通过--config参数传入的配置文件 ${optionConfig} 不存在`)
    return
  }
  // 优先判断用户是否通过 --config 参数传入了配置文件
  const configFilePath
    = optionConfig && fs.existsSync(optionConfig)
      ? optionConfig
      : Object.values(DEFAULT_CONFIG_PATH).find(confPath => fs.existsSync(confPath))

  if (!configFilePath) {
    log.error('缺少配置文件，执行 genapi init 生成')
    return
  }
  return configFilePath
}

/**
 * 解析并加载配置文件（now 与 mock-server 共用）
 * @param optionConfig 用户通过 --config 参数传入的路径
 * @param target 生成目标，用于区分提示文案
 */
export async function loadUserConfig(optionConfig?: string, target: 'api' | 'mock' = 'api'): Promise<UserConfig | undefined> {
  const configFilePath = getConfigPath(optionConfig)
  if (!configFilePath)
    return

  const { config, error } = await loadConfig(configFilePath)
  if (error) {
    const reason = error instanceof Error ? (error.message || error.stack || '') : String(error)
    log.error(`配置文件加载失败：${reason}`)
    return
  }
  if (!(config as UserConfig | undefined)?.apiList) {
    log.error('配置文件加载失败：配置文件中未找到有效的 apiList 配置')
    return
  }
  const subject = target === 'api' ? '接口' : 'mock 数据'
  if (!config.apiList.length) {
    log.warn(`没有需要生成的${subject}：apiList 为空，请至少配置一个接口文档站点`)
    console.log()
    return
  }
  if (config.apiList.every(item => item.gen === false)) {
    log.warn(`没有需要生成的${subject}：apiList 中所有站点均设置了 gen: false，请至少为一个站点配置 gen: true`)
    console.log()
    return
  }
  return config
}
