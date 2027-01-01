import type { IMock, IParsered } from '../types'
import http from 'node:http'
import path from 'node:path'
import Mock from 'better-mock'
import { MOCK_SERVER_PORT } from '../constant'
import { portIsOccupied } from '../utils'
import { log } from '../utils/log'
import { getMockPath } from './mockUtils'
import { ssrServer } from './ssr/server'
import { staticServer } from './ssr/staticServer'

interface MockRoute {
  method: string
  url: string
  regex?: RegExp
  staticSegments: number
  totalSegments: number
  order: number
  stationFlag: string
  outputInterface: string
  outputType: string
}

export async function createMockServer(mockConfig: IMock, allApiData: IParsered[]) {
  const MOCK_OUTPUT_DIR = await getMockPath()
  const port = await portIsOccupied(mockConfig.port || MOCK_SERVER_PORT)
  const routes = buildMockRoutes(mockConfig, allApiData)
  warnDuplicateRoutes(routes)
  const server = http.createServer()

  server.on('request', async (req, res) => {
    const _url = (req.url || '').split('?')[0]
    const _method = req.method || ''

    // 访问首页
    if (_url === '/') {
      ssrServer(allApiData, mockConfig, res)
    }
    else if (_url === '/favicon.ico') {
      staticServer('/static/favicon.ico', res)
    }
    // 访问静态资源目录
    else if (_url.split('/')[1] === 'static') {
      staticServer(_url, res)
    }
    // 访问接口
    else {
      res.writeHead(200, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': '*',
        'Access-Control-Allow-Methods': '*',
      })

      const matched = findMockRoute(routes, req.url || '', _method)
      if (matched) {
        try {
          const { stationFlag, outputInterface, outputType } = matched
          const cmdInterfacePath = path.join(MOCK_OUTPUT_DIR, stationFlag, './_interfaces.cmd.js') // 'D:\____own____\genApi\mock' +  'station0'
          delete require.cache[require.resolve(cmdInterfacePath)] // 删除require缓存, 保证拿到最新的mock数据
          // eslint-disable-next-line ts/no-require-imports
          const theInterface = require(cmdInterfacePath)
          const interfaceFn = theInterface[outputInterface] // interface.GreenBookGratefulInfoResp
          if (interfaceFn && typeof interfaceFn === 'function') {
            // 接口返回数据是个数组
            if (outputType === 'array') {
              const mockObj = Mock.mock({ 'theArray|1-10': [interfaceFn()] }).theArray // Mock.mock({ 'theArray|1-10': [ EarthDeptMetaRespeFanHuiMoXing() ] }).theArray
              res.end(JSON.stringify(mockObj))
            }
            else {
              const mockObj = Mock.mock(interfaceFn()) // Mock.mock(interface.GreenBookGratefulInfoResp())
              res.end(JSON.stringify(mockObj))
            }
          }
          else {
            res.end()
          }
        }
        catch (error) {
          res.end(`接口解析出错 ${error}`)
        }
      }
      else {
        if (_method.toLowerCase() === 'options') {
          res.end()
        }
        else {
          res.end(`资源不存在${_url}`)
        }
      }
    }
  })

  server.listen(port, () => {
    log.blank()
    log.success('mock 服务已启动', `http://localhost:${port}`)
  })
}

/** 启动时预编译所有站点的路由，rewrite 只执行一次 */
function buildMockRoutes(mockConfig: IMock, allApiData: IParsered[]): MockRoute[] {
  const routes: MockRoute[] = []
  let order = 0
  ;(allApiData || []).forEach((item) => {
    (item.apis || []).forEach((theOne) => {
      let url = theOne.url.split('?')[0]
      if (mockConfig?.rewrite && typeof mockConfig.rewrite === 'function')
        url = mockConfig.rewrite({ url })
      url = url.split('?')[0]
      const segments = url.split('/').filter(Boolean)
      const dynamic = /\$\{[^}]+\}/.test(url)
      routes.push({
        method: theOne.method.toLowerCase(),
        url,
        regex: dynamic ? buildDynamicRouteRegex(url) : undefined,
        staticSegments: segments.filter(segment => !segment.includes('${')).length,
        totalSegments: segments.length,
        order: order++,
        stationFlag: item.stationFlag,
        outputInterface: theOne.outputInterface,
        outputType: theOne.outputType,
      })
    })
  })
  return routes
}

/** 转义正则元字符 */
function escapeRegExp(str: string) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** 把 /api/x/${id}/y 转成 ^/api/x/[^/]+/y$：占位符只匹配单个路径段，字面量按原样匹配 */
function buildDynamicRouteRegex(url: string) {
  const pattern = url
    .split(/(\$\{[^}]+\})/g)
    .map(part => /^\$\{[^}]+\}$/.test(part) ? '[^/]+' : escapeRegExp(part))
    .join('')
  return new RegExp(`^${pattern}$`)
}

/** 精确匹配优先；动态匹配按静态段多、总段多、声明顺序兜底 */
function findMockRoute(routes: MockRoute[], reqUrl: string, reqMethod: string) {
  const url = reqUrl.split('?')[0]
  const method = reqMethod.toLowerCase()
  const candidates = routes.filter(route => route.method === method)
  const exact = candidates.find(route => !route.regex && route.url === url)
  if (exact)
    return exact
  return candidates
    .filter(route => route.regex && route.regex.test(url))
    .sort((a, b) => (b.staticSegments - a.staticSegments) || (b.totalSegments - a.totalSegments) || (a.order - b.order))[0]
}

/** 存在路径与方法完全相同的接口时给出告警，仍按 apiList 顺序命中前者 */
function warnDuplicateRoutes(routes: MockRoute[]) {
  const groups = new Map<string, MockRoute[]>()
  routes.forEach((route) => {
    const key = `${route.method} ${route.url}`
    const list = groups.get(key)
    if (list)
      list.push(route)
    else
      groups.set(key, [route])
  })
  const duplicates = [...groups.values()].filter(list => list.length > 1)
  if (!duplicates.length)
    return
  log.blank()
  duplicates.forEach((list) => {
    const route = list[0]
    log.warn(`${list.length} 个接口路径与方法完全相同接口`, `${route.method.toUpperCase()} ${route.url}`)
  })
}
