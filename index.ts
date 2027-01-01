import type { UserConfig } from './core/types'

export * from './commander/index'
export { createApiBody, defaultApiBody, renderApiParams } from './core/genApi/writeApi'
export * from './core/types'
export { getRunEnv } from './core/utils'
export { log, setupLog } from './core/utils/log'

interface IDefineConfig {
  /** 当前版本号 */
  version: string
}
export async function defineConfig(config: UserConfig | ((data: IDefineConfig) => UserConfig) | ((data: IDefineConfig) => Promise<UserConfig>) | Promise<UserConfig>) {
  return typeof config === 'function' ? await config({ version: process.env.genapiVersion || '' }) : config
}
