import path from 'node:path'
import readline from 'node:readline'
import { pathToFileURL } from 'node:url'

export type StatusTone = 'loading' | 'success' | 'error'

interface StatusLine {
  tone: StatusTone
  text: string
  uri?: string
}

const COLOR: Record<StatusTone, string> = {
  loading: '\x1B[37m',
  success: '',
  error: '\x1B[31m',
}
const ICON: Record<Exclude<StatusTone, 'loading'>, string> = {
  success: '✅',
  error: '❌',
}
const ICON_COLOR: Record<Exclude<StatusTone, 'loading'>, string> = {
  success: '\x1B[32m',
  error: '\x1B[31m',
}
const SPINNER = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏']
const SPINNER_INTERVAL = 80
const RESET = '\x1B[0m'
const OSC_START = '\x1B]8;;'
const OSC_END = '\x1B\\'
const OSC_RESET = '\x1B]8;;\x1B\\'

const lines: StatusLine[] = []
const keyToIndex = new Map<string, number>()
const canUpdateInPlace = Boolean(process.stdout.isTTY)
let renderedLines = 0
let spinnerIndex = 0
let spinnerTimer: ReturnType<typeof setInterval> | undefined

/** 初始化状态行（按站点顺序预留行） */
export function initStatus(keys: string[]) {
  lines.length = 0
  keyToIndex.clear()
  renderedLines = 0
  keys.forEach(key => ensureLine(key))
}

/** 原地更新指定站点的状态行 */
export function updateStatus(key: string, tone: StatusTone, message: string, swaggerUrl?: string) {
  const index = ensureLine(key)
  const text = swaggerUrl ? `${message} (${decodeUrl(swaggerUrl)})` : message
  lines[index] = { tone, text, uri: swaggerUrl && canUpdateInPlace ? toUri(swaggerUrl) : undefined }

  if (canUpdateInPlace) {
    render()
    syncSpinner()
  }
  else if (tone !== 'loading') {
    process.stdout.write(`${formatLine(lines[index])}\n`)
  }
}

/** 状态区结束，后续日志从新行开始 */
export function finishStatus() {
  stopSpinner()
  renderedLines = 0
}

function ensureLine(key: string) {
  let index = keyToIndex.get(key)
  if (index === undefined) {
    index = lines.length
    keyToIndex.set(key, index)
    lines.push({ tone: 'loading', text: '' })
  }
  return index
}

function syncSpinner() {
  const hasLoading = lines.some(item => item.tone === 'loading' && item.text)
  if (hasLoading && !spinnerTimer) {
    spinnerTimer = setInterval(() => {
      spinnerIndex = (spinnerIndex + 1) % SPINNER.length
      render()
    }, SPINNER_INTERVAL)
    spinnerTimer.unref?.()
  }
  else if (!hasLoading) {
    stopSpinner()
  }
}

function stopSpinner() {
  if (spinnerTimer) {
    clearInterval(spinnerTimer)
    spinnerTimer = undefined
  }
}

function render() {
  if (renderedLines > 0) {
    readline.cursorTo(process.stdout, 0)
    readline.moveCursor(process.stdout, 0, -renderedLines)
  }
  lines.forEach((item) => {
    readline.clearLine(process.stdout, 0)
    process.stdout.write(`${formatLine(item)}\n`)
  })
  renderedLines = lines.length
}

function formatLine(item: StatusLine) {
  const icon = item.tone === 'loading' ? SPINNER[spinnerIndex] : `${ICON_COLOR[item.tone]}${ICON[item.tone]}${RESET}`
  const linkStart = item.uri ? `${OSC_START}${sanitizeUri(item.uri)}${OSC_END}` : ''
  const linkEnd = item.uri ? OSC_RESET : ''
  return `${linkStart}${icon} ${COLOR[item.tone]}${item.text}${RESET}${linkEnd}`
}

function decodeUrl(url: string) {
  try {
    return decodeURIComponent(url)
  }
  catch {
    return url
  }
}

/** http(s) 地址原样使用，本地路径转为绝对 file:// URI */
function toUri(swaggerUrl: string) {
  if (/^https?:\/\//i.test(swaggerUrl)) {
    return swaggerUrl
  }
  return pathToFileURL(path.resolve(decodeUrl(swaggerUrl))).href
}

function sanitizeUri(uri: string) {
  return [...uri]
    .filter(char => char.charCodeAt(0) >= 32 && char.charCodeAt(0) !== 127)
    .join('')
    .replace(/ /g, '%20')
}
