import fs from 'node:fs'
import path from 'node:path'
import axios from 'axios'
import YAML from 'yaml'

const CWD = process.cwd()

/** swagger 文档读取失败 */
export class SwaggerReadError extends Error {}

/** 读取接口文档（支持本地文件或 http(s) 地址、JSON 或 YAML 格式） */
export async function readSwagger(swaggerUrl: string, options?: { headers?: Record<string, string> }) {
  const errMsg = `swagger地址访问异常 \n${swaggerUrl}`
  try {
    let text: string
    if (/^https?:\/\//i.test(swaggerUrl)) {
      const res = await axios.get(swaggerUrl, {
        responseType: 'text',
        headers: options?.headers,
        timeout: 30000,
      })
      if (res.status !== 200) {
        throw new Error(errMsg)
      }
      text = res.data
    }
    else {
      const filePath = path.resolve(CWD, swaggerUrl)
      text = fs.readFileSync(filePath, 'utf-8')
    }
    return parseDocText(text)
  }
  catch (error) {
    throw new SwaggerReadError(error instanceof Error ? error.message : String(error))
  }
}

/** 解析 JSON / YAML 文本 */
function parseDocText(text: string) {
  try {
    return JSON.parse(text)
  }
  catch {
    return YAML.parse(text)
  }
}
