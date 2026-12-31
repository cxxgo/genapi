import fs from 'node:fs'
import path from 'node:path'
import axios from 'axios'
import YAML from 'yaml'

const CWD = process.cwd()
const MAX_DEPTH = 10
const SECTIONS = ['schemas', 'parameters', 'requestBodies', 'responses', 'headers'] as const
const HTTP_METHODS = ['get', 'post', 'put', 'delete', 'patch', 'head', 'options', 'trace']

interface ImportOptions {
  docUrl?: string
  headers?: Record<string, string>
}

interface LoadedDoc {
  prefix: string
  base: string
  fileKey: string
}

/** 补齐 OpenAPI 3 文档结构，合并外部 $ref 文档并内联复用组件 */
export async function normalizeOpenApi3(doc: any, options: ImportOptions = {}) {
  if (!doc || typeof doc !== 'object')
    throw new Error('接口文档内容不是有效的对象')
  if (!doc.paths || typeof doc.paths !== 'object')
    doc.paths = {}
  if (!doc.components || typeof doc.components !== 'object')
    doc.components = {}
  SECTIONS.forEach((section) => {
    if (!doc.components[section] || typeof doc.components[section] !== 'object')
      doc.components[section] = {}
  })

  const mainBase = getBase(options.docUrl)
  const mainKey = options.docUrl ? resolveTarget(options.docUrl, mainBase) : ''
  const imports = new Map<string, LoadedDoc>()
  const loading = new Set<string>()

  await rewriteRefs(doc, doc, mainBase, mainKey, mainKey, options, imports, loading, 0)
  inlineComponentRefs(doc)
  return doc
}

function getBase(docUrl?: string) {
  if (!docUrl)
    return CWD
  if (/^https?:\/\//i.test(docUrl)) {
    const idx = docUrl.lastIndexOf('/')
    return idx > 0 ? docUrl.slice(0, idx + 1) : docUrl
  }
  return path.dirname(path.resolve(CWD, docUrl))
}

function getBaseFromKey(fileKey: string) {
  if (/^https?:\/\//i.test(fileKey)) {
    const idx = fileKey.lastIndexOf('/')
    return idx > 0 ? fileKey.slice(0, idx + 1) : fileKey
  }
  return path.dirname(fileKey)
}

function resolveTarget(file: string, base: string) {
  if (/^https?:\/\//i.test(file))
    return file
  if (/^https?:\/\//i.test(base))
    return new URL(file, base).href
  return path.resolve(base, file)
}

function isExternalFile(file: string) {
  return /^https?:\/\//i.test(file) || /^\.{0,2}\//.test(file) || /\.(json|ya?ml)(\?.*)?$/i.test(file)
}

function parseRef(ref: string): { file: string, pointer: string } {
  const idx = ref.indexOf('#')
  if (idx < 0)
    return { file: ref, pointer: '' }
  return { file: ref.slice(0, idx), pointer: ref.slice(idx + 1) }
}

function getSectionName(pointer: string): { section: string, name: string } {
  const parts = pointer.replace(/^\//, '').split('/')
  const section = parts[1]
  const name = parts.slice(2).map(token => decodeURIComponent(token).replace(/~1/g, '/').replace(/~0/g, '~')).join('/')
  return { section: SECTIONS.includes(section as any) ? section : 'schemas', name }
}

async function loadExternalDoc(fileKey: string, options: ImportOptions): Promise<any> {
  if (/^https?:\/\//i.test(fileKey)) {
    const res = await axios.get(fileKey, { responseType: 'text', headers: options.headers, timeout: 30000 })
    return parseDocText(res.data)
  }
  return parseDocText(fs.readFileSync(fileKey, 'utf-8'))
}

function parseDocText(text: string) {
  try {
    return JSON.parse(text)
  }
  catch {
    return YAML.parse(text)
  }
}

/** 递归重写文档中指向外部文件与组件段的 $ref */
async function rewriteRefs(
  node: any,
  mainDoc: any,
  base: string,
  currentKey: string,
  mainKey: string,
  options: ImportOptions,
  imports: Map<string, LoadedDoc>,
  loading: Set<string>,
  depth: number,
) {
  if (!node || typeof node !== 'object' || depth > MAX_DEPTH)
    return
  if (Array.isArray(node)) {
    for (const item of node)
      await rewriteRefs(item, mainDoc, base, currentKey, mainKey, options, imports, loading, depth)
    return
  }
  for (const key of Object.keys(node)) {
    const value = node[key]
    if (key === '$ref' && typeof value === 'string') {
      const { file, pointer } = parseRef(value)
      if (!file) {
        // 外部文档内的本地引用：指向主文档则保持原样，指向自身则加导入前缀
        if (currentKey !== mainKey && pointer.startsWith('/components/')) {
          const { section, name } = getSectionName(pointer)
          if (name && imports.has(currentKey)) {
            const prefix = imports.get(currentKey)!.prefix
            node[key] = `#/components/${section}/${prefix}${name}`
          }
        }
        continue
      }
      // 仅处理真实的文件/URL 引用，忽略 swagger2openapi 产生的非法裸名 $ref
      if (!isExternalFile(file))
        continue
      const targetKey = resolveTarget(file, base)
      if (targetKey === mainKey) {
        node[key] = `#${pointer}`
        continue
      }
      const imported = await importExternal(targetKey, mainDoc, mainKey, options, imports, loading, depth + 1)
      if (imported) {
        const { section, name } = getSectionName(pointer)
        node[key] = name ? `#/components/${section}/${imported.prefix}${name}` : `#${pointer}`
      }
    }
    else {
      await rewriteRefs(value, mainDoc, base, currentKey, mainKey, options, imports, loading, depth)
    }
  }
}

/** 导入外部文档，合并其 components 到主文档，返回分配的前缀 */
async function importExternal(
  fileKey: string,
  mainDoc: any,
  mainKey: string,
  options: ImportOptions,
  imports: Map<string, LoadedDoc>,
  loading: Set<string>,
  depth: number,
): Promise<LoadedDoc | null> {
  if (imports.has(fileKey))
    return imports.get(fileKey)!
  if (depth > MAX_DEPTH || loading.has(fileKey))
    return null
  loading.add(fileKey)
  try {
    const extDoc = await loadExternalDoc(fileKey, options)
    if (!extDoc || typeof extDoc !== 'object') {
      const empty: LoadedDoc = { prefix: '', base: getBaseFromKey(fileKey), fileKey }
      imports.set(fileKey, empty)
      return empty
    }
    if (!extDoc.components || typeof extDoc.components !== 'object')
      extDoc.components = {}
    const prefix = `Ext${imports.size + 1}_`
    const loaded: LoadedDoc = { prefix, base: getBaseFromKey(fileKey), fileKey }
    imports.set(fileKey, loaded)
    await rewriteRefs(extDoc, mainDoc, loaded.base, fileKey, mainKey, options, imports, loading, depth)
    SECTIONS.forEach((section) => {
      const target = mainDoc.components[section] || (mainDoc.components[section] = {})
      Object.entries(extDoc.components[section] || {}).forEach(([name, schema]) => {
        target[`${prefix}${name}`] = schema
      })
    })
    return loaded
  }
  finally {
    loading.delete(fileKey)
  }
}

/** 内联 parameters / requestBodies / responses / headers 的本地 $ref */
function inlineComponentRefs(doc: any) {
  const getLocal = (ref: string) => {
    if (!ref.startsWith('#/components/'))
      return null
    const { section, name } = getSectionName(ref.slice(1))
    if (!SECTIONS.includes(section as any) || !name)
      return null
    return doc.components[section]?.[name] ?? null
  }

  const inlineNode = (node: any, section: string, depth = 0) => {
    if (!node || typeof node !== 'object' || depth > MAX_DEPTH)
      return
    const ref = node.$ref
    if (typeof ref === 'string' && ref.startsWith(`#/components/${section}/`)) {
      const target = getLocal(ref)
      if (target && typeof target === 'object') {
        const merged = JSON.parse(JSON.stringify(target))
        delete node.$ref
        Object.assign(node, merged)
        if (node.$ref === ref)
          delete node.$ref
        inlineNode(node, section, depth + 1)
      }
    }
  }

  const inlineParameters = (params: any[], depth = 0) => {
    if (!Array.isArray(params) || depth > MAX_DEPTH)
      return
    params.forEach(item => inlineNode(item, 'parameters', depth))
  }

  const visitOperation = (op: any) => {
    if (!op || typeof op !== 'object')
      return
    inlineParameters(op.parameters)
    inlineNode(op.requestBody, 'requestBodies')
    const responses = op.responses
    if (responses && typeof responses === 'object') {
      Object.keys(responses).forEach((code) => {
        const resp = responses[code]
        inlineNode(resp, 'responses')
        if (resp?.headers && typeof resp.headers === 'object') {
          Object.keys(resp.headers).forEach((headerName) => {
            inlineNode(resp.headers[headerName], 'headers')
          })
        }
      })
    }
  }

  Object.values(doc.paths || {}).forEach((pathItem: any) => {
    if (!pathItem || typeof pathItem !== 'object')
      return
    inlineParameters(pathItem.parameters)
    HTTP_METHODS.forEach(method => visitOperation(pathItem[method] || pathItem[method.toUpperCase()]))
  })
}
