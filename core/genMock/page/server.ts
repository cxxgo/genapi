import type { ServerResponse } from 'node:http'
import type { IMock, IParsered } from '../../types'

const METHOD_COLORS: Record<string, string> = {
  get: '#50cc61',
  post: '#2196f3',
  delete: '#da5656',
}

/** 渲染 mock 服务首页（纯静态 HTML 列表） */
export function mockPageServer(allApiData: IParsered[], mockConfig: IMock, res: ServerResponse) {
  const sections = handleData(allApiData, mockConfig).map((item) => {
    const rows = (item.apis || []).map((api) => {
      const method = escapeHtml(api.method)
      const color = METHOD_COLORS[api.method] || '#9e9e9e'
      const url = escapeHtml(api.url)
      const urlHtml = api.method === 'get' ? `<a href="${url}">${url}</a>` : `<span>${url}</span>`
      return `<div class="api"><span class="method" style="background-color:${color}">${method}</span>${urlHtml}<span class="summary">${escapeHtml(api.summary)}</span></div>`
    }).join('')
    return `<div class="doc">${escapeHtml(item.docUrl)}</div>${rows}`
  }).join('')

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
  res.end(`<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8">
    <link rel="icon" type="image/x-icon" href="/favicon.ico">
    <title>mock</title>
    <style>
      body { margin: 20px; font-family: sans-serif; }
      .doc { margin: 20px 0 8px; font-size: 16px; font-weight: bold; word-break: break-all; }
      .api { display: flex; align-items: center; margin: 8px 0; font-size: 14px; color: #333; word-break: break-all; }
      .method { min-width: 56px; margin-right: 8px; padding: 3px 0; text-align: center; color: #fff; border-radius: 4px; user-select: none; }
      .api a { color: #1677ff; }
      .summary { margin-left: 16px; color: #999; }
    </style>
  </head>
  <body>
    <div>mock服务启动成功！🚀🚀🚀</div>
    <div id="app">${sections}</div>
  </body>
</html>`)
}

/**
 * 根据 mock 配置里的 rewrite 方法重写 url
 * 比如原本的 url 为 /xxx/xxx , 重写为 /prefix/xxx/xxx, 那么本地 mock 服务页面展示的将是 /prefix/xxx/xxx
 */
function handleData(allApiData: IParsered[], mockConfig: IMock) {
  return allApiData.map((item) => {
    const apis = (item.apis || []).map((it) => {
      return {
        ...it,
        url:
          mockConfig?.rewrite && typeof mockConfig.rewrite === 'function'
            ? mockConfig.rewrite({ url: it.url })
            : it.url,
      }
    })
    return {
      ...item,
      apis,
    }
  })
}

function escapeHtml(value: unknown) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
