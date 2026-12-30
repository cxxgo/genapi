import type { IInterface } from '../types'
import path from 'node:path'
import { handleEnum, isExistInterface, sortByName, typeIsInterface, writeAndPrettify } from '../utils'

/** interface 写入 */
export async function writeInterface(interfaces: IInterface[], config: { outputDir: string }) {
  const { outputDir } = config
  let str = ''
  sortByName(interfaces, 'name').forEach((item) => {
    str += `export interface ${item.name} {\n`
    if (item?.properties && item.properties?.length) {
      sortByName(item.properties, 'name').forEach((it) => {
        const description = it.description ? `/** ${it.description} */` : ''
        let theType = ''
        if (it.enums?.length) {
          theType = handleEnum(it.enums)
        }
        else {
          if (typeIsInterface(it.type)) {
            // 没找到则处理成 unknown, 防止后端接口写了错误的 interface
            theType = isExistInterface(it.type, interfaces) ? it.type : 'unknown'
          }
          else {
            theType = it.type || 'unknown'
          }
        }

        str += description ? `${description}\n` : '' // 注释
        str += `${it.name}?: ${theType}${it.isArray ? '[]' : ''}\n` //  userName?: boolean
      })
    }
    str += '\n}\n'
  })
  const targetFile = path.join(outputDir, `_interfaces.ts`)
  await writeAndPrettify({ targetFile, content: str })
  return [targetFile]
}
