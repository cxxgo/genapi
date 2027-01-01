import path from 'node:path'
import readline from 'node:readline'
import { pathToFileURL } from 'node:url'
import { format } from 'node:util'

export type StatusTone = 'loading' | 'success' | 'error'
export type LogLevel = 'success' | 'info' | 'warn' | 'error'

const RESET = '\x1B[0m'
const FG = {
  black: '\x1B[30m',
  red: '\x1B[31m',
  green: '\x1B[32m',
  yellow: '\x1B[33m',
  blue: '\x1B[34m',
  white: '\x1B[37m',
} as const
const BG = {
  green: '\x1B[42m',
  yellow: '\x1B[43m',
  blue: '\x1B[44m',
  red: '\x1B[41m',
} as const

const LEVEL_STYLE: Record<LogLevel, { badge: string, fg: keyof typeof FG, bg: keyof typeof BG, prefixFg: keyof typeof FG }> = {
  success: { badge: 'success', fg: 'black', bg: 'green', prefixFg: 'green' },
  info: { badge: 'info', fg: 'white', bg: 'blue', prefixFg: 'blue' },
  warn: { badge: 'WARN', fg: 'black', bg: 'yellow', prefixFg: 'yellow' },
  error: { badge: 'ERR!', fg: 'white', bg: 'red', prefixFg: 'red' },
}

const SPINNER = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏']
const SPINNER_INTERVAL = 80
const ICON = { success: '✅', error: '❌' } as const
const ICON_COLOR = { success: FG.green, error: FG.red } as const
const STATUS_COLOR = { loading: FG.white, success: '', error: FG.red } as const
const OSC_START = '\x1B]8;;'
const OSC_END = '\x1B\\'
const OSC_RESET = '\x1B]8;;\x1B\\'

interface StatusLine {
  tone: StatusTone
  text: string
  uri?: string
}

const lines: StatusLine[] = []
const keyToIndex = new Map<string, number>()
const canUpdateInPlace = Boolean(process.stdout.isTTY)
let renderedLines = 0
let spinnerIndex = 0
let spinnerTimer: ReturnType<typeof setInterval> | undefined

/** 保留兼容入口（默认输出全部级别） */
export function setupLog() {}

/** 三段式日志：badge(颜色+背景) + prefix(级别前景色) + 可选 message(原色) */
function writeLog(level: LogLevel, prefix: string, args: unknown[]) {
  clearRenderedStatus()
  const style = LEVEL_STYLE[level]
  const badge = `${BG[style.bg]}${FG[style.fg]} ${style.badge} ${RESET}`
  const coloredPrefix = prefix ? `${FG[style.prefixFg]}${prefix}${RESET}` : ''
  const message = args.length ? format(...args) : ''
  const body = [coloredPrefix, message].filter(Boolean).join(' ')
  process.stdout.write(`${body.split(/\r?\n/).map(line => `${badge} ${line}`).join('\n')}\n`)
}

export const log = {
  success: (prefix: string, ...args: unknown[]) => writeLog('success', prefix, args),
  info: (prefix: string, ...args: unknown[]) => writeLog('info', prefix, args),
  warn: (prefix: string, ...args: unknown[]) => writeLog('warn', prefix, args),
  error: (prefix: string, ...args: unknown[]) => writeLog('error', prefix, args),
  blank: () => {
    clearRenderedStatus()
    process.stdout.write('\n')
  },
}

/** 初始化状态行（按站点顺序预留行） */
export function initStatus(keys: string[]) {
  lines.length = 0
  keyToIndex.clear()
  renderedLines = 0
  keys.forEach(key => ensureLine(key))
}

/** 原地更新指定站点的状态行 */
export function updateStatus(key: string, tone: StatusTone, message: string, docUrl?: string) {
  const index = ensureLine(key)
  const text = docUrl ? `${message} (${decodeUrl(docUrl)})` : message
  lines[index] = { tone, text, uri: docUrl && canUpdateInPlace ? toUri(docUrl) : undefined }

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

/** 普通日志输出前清空仍在原地刷新的状态行，避免后续 spinner 覆盖日志 */
function clearRenderedStatus() {
  if (renderedLines <= 0)
    return
  readline.cursorTo(process.stdout, 0)
  readline.moveCursor(process.stdout, 0, -renderedLines)
  for (let i = 0; i < renderedLines; i++) {
    readline.clearLine(process.stdout, 0)
    readline.cursorTo(process.stdout, 0)
    readline.moveCursor(process.stdout, 0, 1)
  }
  readline.moveCursor(process.stdout, 0, -renderedLines)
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
  return `${linkStart}${icon} ${STATUS_COLOR[item.tone]}${item.text}${RESET}${linkEnd}`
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
function toUri(docUrl: string) {
  if (/^https?:\/\//i.test(docUrl)) {
    return docUrl
  }
  return pathToFileURL(path.resolve(decodeUrl(docUrl))).href
}

function sanitizeUri(uri: string) {
  return [...uri]
    .filter(char => char.charCodeAt(0) >= 32 && char.charCodeAt(0) !== 127)
    .join('')
    .replace(/ /g, '%20')
}
