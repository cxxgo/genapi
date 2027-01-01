import type { IInterface, IMock } from '../types'
import type { IMockBranch } from './mockTypeUtils'
import path from 'node:path'
import { isExistInterface, sortByName, writeAndPrettify } from '../utils'
import { formatTypeExpr } from '../utils/typeExpr'
import { pickMockBranch } from './mockTypeUtils'
import { getFieldMockStr } from './mockUtils'

/** interface 写入 */
export async function writeMockInterface(interfaces: IInterface[], { outputDir, cmd = false, fieldRules }: { outputDir: string, cmd?: boolean, fieldRules?: IMock['fieldRules'] }) {
  const validNames = new Set(interfaces.map(item => item.name))
  let str = cmd ? '' : 'import Mock from "better-mock"\n'
  sortByName(interfaces, 'name').forEach((item) => {
    const hasSame = childTypeSameWithParent(item)
    if (hasSame) {
      let mockStrWithoutSameField = ''
      if (item?.properties && item.properties?.length) {
        const allProperties = sortByName(item.properties.filter(it => it.type !== item.name), 'name') //  过滤掉和父级 interface name 相同的属性
        allProperties.forEach((it) => {
          mockStrWithoutSameField += getInterfaceMock(it, fieldRules, item.name, interfaces, validNames)
        })
      }
      const returnWithoutSameField = `${mockStrWithoutSameField ? `{\n${mockStrWithoutSameField}\n}` : ''}`
      // 限制执行次数 2 次，避免函数循环调用导致栈溢出
      str += `${cmd ? '' : 'export'} function ${item.name}(n=2) {`
      str += `
          if (n <= 0) {return ${returnWithoutSameField}}
          n = n-1
        `
    }
    else {
      str += `${cmd ? '' : 'export'}  function ${item.name}() {`
    }
    if (item?.properties && item.properties?.length) {
      let mockRes = ''
      sortByName(item.properties, 'name').forEach((it) => {
        mockRes += getInterfaceMock(it, fieldRules, item.name, interfaces, validNames)
      })
      str += `\nreturn ${mockRes ? `{\n${mockRes}\n}` : ''}`
    }
    str += '\n}\n'
  })

  if (cmd) {
    const exportStr = interfaces.reduce((pre, cur, index) => {
      const last = index === interfaces.length - 1 ? '}' : ''
      pre = `${pre}${cur.name},\n${last}`
      return pre
    }, 'module.exports = {')

    str += exportStr
  }
  const targetFile = path.join(outputDir, cmd ? `_interfaces.cmd.js` : `_interfaces.js`)
  // 非当前工具内的 mock 数据不进行格式化
  await writeAndPrettify({ targetFile, content: str, noFormat: process.env.genapiRunEnv !== 'linkInTool' })
}

/**
  生成 mock
 @param model 格式如下
 * {
 *    name:"",   // 原始 key 处理后结果，如： ApiResponse
 *    type:"",   // 类型表达式，如 "string", "UserInterface", "A | B", "Record<string, A>"
 *    properties:[{
 *      name:"",
 *      isArray:false,
 *      type:"",
 *      description:""
 *    }]
 *  }
 */
function getInterfaceMock(
  model: IInterface,
  fieldRules: IMock['fieldRules'],
  parentInterface: string,
  allInterfaces: IInterface[],
  validNames: Set<string>,
  depth = 0,
) {
  if (depth > 4)
    return ''
  const { name, type, isArray, enums } = model

  let _mockStr = ''
  let isFn = false
  let _isCustome = false
  let isCode = false
  if (enums?.length) {
    _mockStr = `/${sortByName([...enums]).join('|')}/` // 处理枚举 /A|B|C/,
    isCode = true
  }
  else {
    const branch = pickMockBranch(formatTypeExpr(type || 'any', false), validNames)
    if (branch.kind === 'interface' && branch.name) {
      if (!isExistInterface(branch.name, allInterfaces)) {
        _mockStr = ''
      }
      else if (branch.name === parentInterface) {
        isFn = true
        _mockStr = `${branch.name}(n)` // 增加参数 n 用于控制执行次数，避免循环调用导致栈溢出
      }
      else {
        isFn = true
        _mockStr = `${branch.name}()`
      }
    }
    else if (branch.kind === 'map') {
      _mockStr = `{ key: ${getBranchMock(branch.inner || 'any', fieldRules, validNames, depth + 1)} }`
      isCode = true
    }
    else if (branch.kind === 'array') {
      _mockStr = `[${getBranchMock(branch.inner || 'any', fieldRules, validNames, depth + 1)}]`
      isCode = true
    }
    else if (branch.kind === 'literal') {
      _mockStr = branch.value || ''
      isCode = true
    }
    else if (branch.kind === 'primitive') {
      if (branch.type === 'object') {
        _mockStr = '{}'
        isCode = true
      }
      else {
        const { mockStr, isCustome } = getFieldMockStr({ name, type: branch.type || 'any', fieldRules })
        _mockStr = mockStr
        _isCustome = isCustome
        if (typeof mockStr === 'string' && mockStr.startsWith('/'))
          isCode = true
      }
    }
  }

  if (isArray) {
    if (isFn || _isCustome || isCode) {
      return `\'${name}|1-20\': [${_mockStr}],\n`
    }
    else {
      return `\'${name}|1-20\': [\'${_mockStr}\'],\n`
    }
  }
  else {
    if (isFn || _isCustome || isCode || enums?.length) {
      return `${name}: ${_mockStr},\n`
    }
    else {
      return `${name}: \'${_mockStr}\',\n`
    }
  }
}

/** 把联合/map 内部表达式转成合法的 mock 代码片段 */
export function getBranchMock(expr: string, fieldRules: IMock['fieldRules'], validNames: Set<string>, depth = 0): string {
  if (depth > 4)
    return '\'\''
  const branch: IMockBranch = pickMockBranch(expr, validNames)
  if (branch.kind === 'interface' && branch.name)
    return `${branch.name}()`
  if (branch.kind === 'literal')
    return branch.value || '\'\''
  if (branch.kind === 'map')
    return `{ key: ${getBranchMock(branch.inner || 'any', fieldRules, validNames, depth + 1)} }`
  if (branch.kind === 'array')
    return `[${getBranchMock(branch.inner || 'any', fieldRules, validNames, depth + 1)}]`
  if (branch.kind === 'primitive') {
    if (branch.type === 'object')
      return '{}'
    const { mockStr, isCustome } = getFieldMockStr({ name: 'value', type: branch.type || 'any', fieldRules })
    if (isCustome || (typeof mockStr === 'string' && mockStr.startsWith('/')))
      return mockStr
    return mockStr ? `'${mockStr}'` : '\'\''
  }
  return '\'\''
}

/**
 * 判断是否存在类型和当前 interface 相同的子属性
 *  如下数据，children 的类型为 XXX , 当前 interface 也是 XXX， 则函数返回 true
 *  interface XXX{
 *    children:XXX[],
 *    created:string
 *  }
 */
function childTypeSameWithParent(theInterface: IInterface) {
  const curName = theInterface.name
  return (theInterface.properties || []).find(item => item.type === curName)
}
