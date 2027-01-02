import type { IMock } from '../types'
import path from 'node:path'
import { getRunEnv } from '../utils/index'

interface BuiltinMockRule {
  /** 针对归一化字段名（camelCase/snake_case 统一为下划线小写）的匹配 */
  pattern: RegExp
  /** 适用的 TS 类型；省略表示任意类型由 mock 函数内部区分 */
  types?: string[]
  mock: string | ((name: string, type: string) => string)
}

/** 把 userId / user_id / typeNumberFormatDouble 统一成 user_id / type_number_format_double */
function normalizeFieldName(name: string) {
  return String(name || '')
    .replace(/([a-z\d])([A-Z])/g, '$1_$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1_$2')
    .toLowerCase()
}

/** 内置规则按优先级从高到低排列；用户自定义 fieldRules 优先级最高 */
const BUILTIN_MOCK_RULES: BuiltinMockRule[] = [
  {
    pattern: /(^|_)(datetime|timestamp|date|time)($|_)|(^|_)(createdat|updatedat|createtime|updatetime|expiretime|birthday|deletedat|lastlogin|lastmodified)($|_)|(^|_)(created|updated|create|update|expire|deleted)_(at|time|date)($|_)/,
    types: ['string', 'number'],
    mock: (_name, type) => type === 'number' ? '@integer(1600000000,1800000000)' : '@datetime',
  },
  {
    pattern: /(^|_)(id|uuid|guid)($|_)/,
    types: ['string', 'number'],
    mock: (_name, type) => type === 'number' ? '@integer(1,10000)' : '@guid',
  },
  {
    pattern: /(^|_)(username|realname|nickname|fullname|author|creator|operator|handler|owner|user)($|_)/,
    types: ['string'],
    mock: '@cname',
  },
  {
    pattern: /(^|_)(department|dept|org|organization)($|_)/,
    types: ['string'],
    mock: getRandomOneFromArr('财务部|研发部|产品部|设计部|技术部|测试部|运维部|品牌部|企划部|人事部'),
  },
  {
    pattern: /(^|_)(province)($|_)/,
    types: ['string'],
    mock: '@province',
  },
  {
    pattern: /(^|_)(city)($|_)/,
    types: ['string'],
    mock: '@city',
  },
  {
    pattern: /(^|_)(county)($|_)/,
    types: ['string'],
    mock: '@county',
  },
  {
    pattern: /(^|_)(area|region)($|_)/,
    types: ['string'],
    mock: '@city(true)',
  },
  {
    pattern: /(^|_)(address|addr)($|_)/,
    types: ['string'],
    mock: '@county(true)',
  },
  {
    pattern: /(^|_)(email|mail)($|_)/,
    types: ['string'],
    mock: '@email',
  },
  {
    pattern: /(^|_)(phone|mobile|tel|telephone)($|_)/,
    types: ['string'],
    mock: '/1[3-9]\\d{9}/',
  },
  {
    pattern: /(^|_)(url|link|avatar|img|image|pic|picture|icon|logo|thumbnail|cover|photo)($|_)/,
    types: ['string'],
    mock: '@image(200x100, @color, @color)',
  },
  {
    pattern: /(^|_)(color|colour)($|_)/,
    types: ['string'],
    mock: '@color',
  },
  {
    pattern: /(^|_)(ip|ipaddress|ipv4|ipv6)($|_)/,
    types: ['string'],
    mock: '@ip',
  },
  {
    pattern: /(^|_)(description|desc|remark|content|summary|detail|note|message|msg|comment|intro)($|_)/,
    types: ['string'],
    mock: '@ctitle(10,50)',
  },
  {
    pattern: /(^|_)(name|title|label)($|_)/,
    types: ['string'],
    mock: '@ctitle(5,10)',
  },
  {
    pattern: /(^|_)(ratio|percent|rate|proportion)($|_)/,
    types: ['number', 'string'],
    mock: (_name, type) => type === 'number' ? '@float(0,1)' : '/^(?:0|1|0\\.\\d+)$/',
  },
  {
    pattern: /(^|_)(count|counts|amount|total|sum|quantity|num)($|_)/,
    types: ['number', 'string'],
    mock: (_name, type) => type === 'number' ? '@integer(10,10000)' : '/^(?:[1-9]\\d{1,3}|10000)$/',
  },
  {
    pattern: /(^|_)(size|limit|pagesize)($|_)/,
    types: ['number', 'string'],
    mock: (_name, type) => type === 'number' ? '@integer(10,50)' : '/^[1-9]\\d?$/',
  },
  {
    pattern: /(^|_)(page|current|pageno|pagenum|pageindex)($|_)/,
    types: ['number', 'string'],
    mock: (_name, type) => type === 'number' ? '@integer(1,10)' : '/^(?:[1-9]|10)$/',
  },
  {
    pattern: /(^|_)(price|cost|fee|balance|money|salary)($|_)/,
    types: ['number', 'string'],
    mock: (_name, type) => type === 'number' ? '@float(1,1000)' : '/^\\d{1,4}\\.\\d{1,2}$/',
  },
  {
    pattern: /(^|_)(score|rating|grade)($|_)/,
    types: ['number', 'string'],
    mock: (_name, type) => type === 'number' ? '@integer(60,100)' : '/^\\d{2,3}$/',
  },
  {
    pattern: /(^|_)(age)($|_)/,
    types: ['number', 'string'],
    mock: (_name, type) => type === 'number' ? '@integer(18,60)' : '/^\\d{2}$/',
  },
  {
    pattern: /(^|_)(year)($|_)/,
    types: ['number', 'string'],
    mock: (_name, type) => type === 'number' ? '@integer(2000,2027)' : '/^20\\d{2}$/',
  },
  {
    pattern: /(^|_)(sort|order|weight|priority|rank|index)($|_)/,
    types: ['number', 'string'],
    mock: (_name, type) => type === 'number' ? '@integer(1,100)' : '/^[1-9]\\d?$/',
  },
  {
    pattern: /(^|_)(hour|hours|minute|minutes|second|seconds|sec|secs)($|_)/,
    types: ['number', 'string'],
    mock: (_name, type) => type === 'number' ? '@integer(0,300)' : '/^(?:[0-9]|[1-9]\\d|[12]\\d{2}|300)$/',
  },
  {
    pattern: /(^|_)(distance|duration|height|width|length)($|_)/,
    types: ['number', 'string'],
    mock: (_name, type) => type === 'number' ? '@float(1,1000)' : '/^\\d{1,4}(\\.\\d{1,2})?$/',
  },
  {
    pattern: /(^|_)(min|mins|max)($|_)/,
    types: ['number', 'string'],
    mock: (_name, type) => type === 'number' ? '@integer(0,300)' : '/^(?:[0-9]|[1-9]\\d|[12]\\d{2}|300)$/',
  },
  {
    pattern: /(^|_)(status|state|level)($|_)/,
    types: ['number', 'string'],
    mock: (_name, type) => type === 'number' ? '@integer(0,3)' : '/^[0-3]$/',
  },
  {
    pattern: /(^|_)(is|has|enabled|disabled|active|deleted|visible|success|valid|available|allow)($|_)/,
    types: ['boolean'],
    mock: '@boolean',
  },
]

/** 获取简单数据类型的 mock */
export function getFieldMockStr({ name, type, fieldRules }: { name: string, type: string, fieldRules?: IMock['fieldRules'] }) {
  const customeMockStr = getCustomMockStr(name, fieldRules)
  if (customeMockStr !== undefined && customeMockStr !== false)
    return { mockStr: customeMockStr, isCustome: true }

  const normalizedName = normalizeFieldName(name)
  for (const rule of BUILTIN_MOCK_RULES) {
    if (rule.types && !rule.types.includes(type))
      continue
    if (!rule.pattern.test(normalizedName))
      continue
    const mockStr = typeof rule.mock === 'function' ? rule.mock(normalizedName, type) : rule.mock
    return { mockStr, isCustome: false }
  }

  // 根据类型简单处理
  if (type === 'number')
    return { mockStr: '@integer(3,1000)', isCustome: false }
  if (type === 'string')
    return { mockStr: '@string(5,50)', isCustome: false }
  if (type === 'boolean')
    return { mockStr: '@boolean', isCustome: false }
  // 类型未知（any / unknown / void 等）统一给 null，不伪装成具体字符串
  return { mockStr: 'null', isCustome: true }
}

/** 用户自定义的 mock 规则 */
export function getCustomMockStr(name: string, fieldRules?: IMock['fieldRules']) {
  // 不存在用户自定义的 mock 规则
  if (!fieldRules || !Object.keys(fieldRules).length)
    return false

  const findRule = Object.keys(fieldRules).find((rule) => {
    // 正则 '/url/' 或 '/url/i'
    if (rule.startsWith('/')) {
      const lastSlash = rule.lastIndexOf('/')
      if (lastSlash > 0) {
        try {
          return new RegExp(rule.slice(1, lastSlash), rule.slice(lastSlash + 1)).test(name)
        }
        catch {
          return false
        }
      }
    }
    // 完全匹配 'userName': '@cname'
    return rule === name
  })
  if (findRule === undefined)
    return undefined

  const res = fieldRules[findRule]
  // 字符串加引号并转义，其它情况（数字，正则，函数）直接返回
  if (typeof res === 'string')
    return `'${res.replace(/\\/g, '\\\\').replace(/'/g, '\\\'')}'`
  return res
}

/**
 * 从竖线分隔的数据中随机取一项  Mock.mock({ 'regexp': /abc|eed|/})
 * @param str 竖线分隔的字符串，如： 'FORWARD|REPLY|'
 * @return 正则： /FORWARD|REPLY|/
 */
function getRandomOneFromArr(str: string) {
  return `/${str}/`
}

/** 获取 mock 数据输出路径 */
export async function getMockPath() {
  const env = await getRunEnv()
  let mockPath = ''
  // link方式在本工具内运行（执行：npm run test）, mock 数据输出到 __test__ 目录下
  if (env === 'linkInTool') {
    mockPath = path.join(process.cwd(), '__test__/mock')
  }
  // link方式在使用者项目内运行，cwd 指向使用者项目目录, mock 数据输出到本项目 /mock 目录下
  else if (env === 'linkInUserProject') {
    const basename = path.basename(process.cwd()) // 运行目录路径最后一个斜杠后的内容
    mockPath = path.join(process.cwd(), `node_modules/@cxxgo/genapi/mock/${basename}`)
  }
  // 非link方式在使用者项目内运行, __dirname 指向使用者项目目录下的 node_modules/@cxxgo/genapi/dist 目录
  else {
    mockPath = path.join(__dirname, '../mock')
  }
  return mockPath
}
