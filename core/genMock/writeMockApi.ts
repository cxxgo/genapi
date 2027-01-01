import type { IApiGroup, IInterface } from '../types'
import path from 'node:path'
import { sortByName, writeAndPrettify } from '../utils'
import { pickMockBranch } from './mockTypeUtils'
import { getFieldMockStr } from './mockUtils'
import { getBranchMock } from './writeMockInterface'

/**
 * mock写入
 * @param {*} apiGroup  [{fileName:"user", apis:[]}, {fileName:"role", apis:[]}]
 */
export async function writeMockApi(apiGroup: IApiGroup[], { absOutputDir, fieldRules, interfaces = [] }: { absOutputDir: string, fieldRules?: any, interfaces?: IInterface[] }) {
  const validNames = new Set(interfaces.map(item => item.name))
  for (const item of apiGroup) {
    const fileName = item.fileName
    let apiStr = ''
    let fileUsedInterface: string[] = [] // 当前文件用到的 interface

    sortByName(item.apis, 'name').forEach((api) => {
      const { name, summary, outputInterface, outputType } = api

      const _summary = summary ? `/** ${summary} */\n` : ''
      let _outputInterface = ''
      // 不存在出参
      if (!outputInterface || outputInterface === 'any') {
        _outputInterface = '""'
      }
      else {
        const branch = pickMockBranch(outputInterface, validNames)
        if (branch.kind === 'interface' && branch.name) {
          fileUsedInterface.push(branch.name)
          _outputInterface = `${branch.name}()`
        }
        else if (branch.kind === 'map') {
          _outputInterface = `{ key: ${getBranchMock(branch.inner || 'any', fieldRules, validNames)} }`
        }
        else if (branch.kind === 'literal') {
          _outputInterface = branch.value || '""'
        }
        else if (branch.kind === 'array') {
          _outputInterface = `[${getBranchMock(branch.inner || 'any', fieldRules, validNames)}]`
        }
        else {
          const { isCustome, mockStr } = getFieldMockStr({ name, type: branch.type || 'any', fieldRules })
          _outputInterface = isCustome || (typeof mockStr === 'string' && mockStr.startsWith('/')) ? mockStr : `\'${mockStr}\'`
        }
      }

      // 出参是数组
      if (outputType === 'array') {
        // export const xxx = () => Mock.mock({ 'theArray|1-10': [ EarthDeptMetaRespeFanHuiMoXing() ] }).theArray
        const curStr = `${_summary}export const ${name} = () => Mock.mock({ 'theArray|1-10': [ ${_outputInterface} ]}).theArray\n\n`
        apiStr += curStr
      }
      // 出参数对象
      else {
        // export const xxx = () => Mock.mock(EarthDeptMetaRespeFanHuiMoXing())
        const curStr = `${_summary}export const ${name} = () => Mock.mock(${_outputInterface})\n\n`
        apiStr += curStr
      }
    })

    // interface 引入
    let importStr = `import Mock from 'better-mock'\n`
    fileUsedInterface = sortByName([...new Set(fileUsedInterface)])
    if (fileUsedInterface.length) {
      importStr += `import {`
      fileUsedInterface.forEach((item, index) => {
        importStr += index === 0 ? `${item}` : `,${item}`
      })
      importStr += `} from './_interfaces'\n`
    }
    const targetFile = path.join(absOutputDir, `${fileName}.js`)
    // 非当前工具内的 mock 数据不进行格式化
    await writeAndPrettify({ targetFile, content: `${importStr}\n${apiStr}\n`, noFormat: process.env.genapiRunEnv !== 'linkInTool' })
  }
}
