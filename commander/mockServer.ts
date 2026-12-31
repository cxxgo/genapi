import { genMock } from '../core/genMock'
import { createMockServer } from '../core/genMock/createMockServer'
import { parser } from '../core/parser'
import { getErrorMessage } from '../core/utils'
import { loadUserConfig } from '../core/utils/config'
import { log } from '../core/utils/log'

export async function mockServer(options: {
  /** 用户传入的 config 配置文件路径 */
  config: string
}) {
  try {
    const config = await loadUserConfig(options.config, 'mock')

    process.stdout.write('\n')
    const allApiData = await parser(config, {
      loadingText: 'mock 数据生成中',
      errorText: 'mock数据生成失败',
    })
    await genMock(allApiData, config.mock, {
      showStatus: false,
      successText: 'mock 数据生成成功',
      errorText: 'mock数据生成失败',
    })
    createMockServer(config?.mock || {}, allApiData)
  }
  catch (error) {
    log.error(getErrorMessage(error))
    process.exitCode = 1
  }
}
