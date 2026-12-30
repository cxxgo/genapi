import { genApi } from '../core/genApi'
import { parser } from '../core/parser'
import { loadUserConfig } from '../core/utils/config'

export async function now(options: {
  /** 用户传入的 config 配置文件路径 */
  config: string
}) {
  const config = await loadUserConfig(options.config, 'api')
  if (!config)
    return

  const parseredData = await parser(config)
  await genApi(parseredData, config.formatter)
  console.log()
}
