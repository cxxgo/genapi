import { createApiBody, defineConfig, renderApiParams } from '../index'
import type { IApiBodyParam, UserConfig } from '../index'

/** 完全自定义 apiBody：用 paramGroups.header + originName 还原 HTTP 头名 */
function customApiBody({ url, method, summary, name, outputInterface, outputType, paramGroups }: IApiBodyParam) {
  const { urlLiteral } = renderApiParams(paramGroups, url)
  const destructure = [...paramGroups.path, ...paramGroups.header].map(p => p.name)
  const headerConfig = paramGroups.header.length
    ? `{ ...config, headers: { ${paramGroups.header.map(p => `'${p.originName}': ${p.name}`).join(', ')}, ...config?.headers } }`
    : 'config'
  const returnType = `${outputInterface || 'any'}${outputType === 'array' ? '[]' : ''}`
  return `
    ${summary ? `/** ${summary} */` : ''}
    export function ${name}(data: any, config?: any): Promise<${returnType}> {
      ${destructure.length ? `const { ${destructure.join(', ')} } = data` : ''}
      return myRequest.${method}(${urlLiteral}, data, ${headerConfig})
    }`
}

/** 每种配置组合都会分别用 swagger2 与 openapi3 生成一份对照输出 */
const combos: { dirName: string, apiBody?: UserConfig['apiBody'], httpTpl?: string, fileName?: string }[] = [
  // 1. 默认 apiBody：client=request, withConfig=true, withContentTypeHeader=false（保留默认 fileName）
  { dirName: 'default' },
  // 2. withConfig=true + withContentTypeHeader=true
  { dirName: 'with-content-type', fileName: 'index', apiBody: createApiBody({ withContentTypeHeader: true }) },
  // 3. withConfig=false + withContentTypeHeader=false
  { dirName: 'no-config', fileName: 'index', apiBody: createApiBody({ withConfig: false }) },
  // 4. withConfig=false + withContentTypeHeader=true + 自定义 client
  {
    dirName: 'no-config-with-content-type',
    fileName: 'index',
    httpTpl: 'const myRequest:any=()=>{}',
    apiBody: createApiBody({ client: 'myRequest', withConfig: false, withContentTypeHeader: true }),
  },
  // 5. 仅自定义 client，默认 withConfig=true
  {
    dirName: 'custom-client',
    fileName: 'index',
    httpTpl: 'const myRequest:any=()=>{}',
    apiBody: createApiBody({ client: 'myRequest' }),
  },
  // 6. 完全自定义 apiBody：header / originName / paramGroups
  {
    dirName: 'custom-api-body',
    fileName: 'index',
    httpTpl: 'const myRequest:any=()=>{}',
    apiBody: customApiBody,
  },
]

const docs = {
  swagger2: './__test__/json/swagger2.json',
  openapi3: './__test__/json/openapi3.json',
}

export default defineConfig(({ version }) => {
  return {
    httpTpl: 'const request:any=()=>{}',
    apiList: combos.flatMap(combo => (Object.keys(docs) as Array<keyof typeof docs>).map((docKey) => {
      const station: UserConfig['apiList'][number] = {
        swaggerUrl: docs[docKey],
        outputDir: `./__test__/output/${combo.dirName}/${docKey}`,
        gen: true,
        ...(combo.httpTpl ? { httpTpl: combo.httpTpl } : {}),
        ...(combo.fileName ? { fileName: combo.fileName } : {}),
        ...(combo.apiBody ? { apiBody: combo.apiBody } : {}),
      }
      return station
    })),
    mock: {
      port: 8088,
      /** 自定义 mock 生成规则 */
      fieldRules: {
        'code': 200,
        'size': '20',
        'created': '@datetime',
        'total': () => {
          return +(this as any)?.size * 10 || 100
        },
        '/url/': '@url',
        '/ApplyType|applyType/': /FORWARD|REPLY|/,
      },
    },
    // formatter: ({ filePaths }) => `eslint --fix ${filePaths.map(filePath => `"${filePath}"`).join(' ')}`,
  }
},
)
