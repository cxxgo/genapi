import type { IParsered, UserConfig } from '../types'
import path from 'node:path'
import { groupApiByFileName } from '../utils'
import { writeApi } from './writeApi'
import { writeInterface } from './writeInterface'

const CWD = process.cwd()

export async function genApi(data: IParsered[], formatter?: UserConfig['formatter']) {
  await genParaller(data, formatter)
}

function genParaller(data: IParsered[], formatter?: UserConfig['formatter']) {
  return Promise.all(data.map(item => genStation(item, formatter)))
}

/** 生成单个站点的api */
async function genStation(data: IParsered, formatter?: UserConfig['formatter']) {
  const outputDir = path.join(CWD, data.outputDir) // 文件输出目录
  const apiGroup = groupApiByFileName(data.apis)
  console.log(`总共 ${(data.apis || []).length} 个接口生成中...`)
  await writeApi(apiGroup, data.interfaces, { outputDir, apiBody: data.apiBody!, httpTpl: data.httpTpl || '', formatter })

  await writeInterface(data.interfaces, { outputDir, formatter })
}
