import log from 'npmlog'

let initialized = false

/** 初始化 CLI 日志级别与样式（npmlog 为单例，仅首次生效） */
export function setupLog() {
  if (initialized)
    return
  initialized = true

  log.level = 'info'
  log.addLevel('success', 4500, { fg: 'black', bg: 'green' })
  log.addLevel('info', 2000, { fg: 'white', bg: 'blue' })
  log.addLevel('warn', 4000, { fg: 'black', bg: 'yellow' }, 'WARN')
  log.addLevel('error', 5000, { fg: 'white', bg: 'red' }, 'ERR!')
  log.addLevel('verbose', 1000, { fg: 'white', bg: 'magenta' }, 'verb')

  // prefix 使用对应级别的前景色（无背景色）
  const PREFIX_STYLE = {
    success: { fg: 'green' },
    info: { fg: 'blue' },
    warn: { fg: 'yellow' },
    error: { fg: 'red' },
  }
  const emitLog = log.emitLog
  log.emitLog = function (m) {
    const prevStyle = this.prefixStyle
    this.prefixStyle = PREFIX_STYLE[m.level] || prevStyle
    try {
      emitLog.call(this, m)
    }
    finally {
      this.prefixStyle = prevStyle
    }
  }
}
