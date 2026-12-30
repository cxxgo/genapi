import { defineConfig } from '../index'

export default defineConfig(({ version }) => {
  return {
    httpTpl: 'const request:any=()=>{}',
    apiList: [
      // 默认测试
      {
        swaggerUrl: './__test__/json/swagger2.json',
        outputDir: './__test__/output/swagger2',
        gen: true,
      },
      {
        swaggerUrl: './__test__/json/openapi3.json',
        outputDir: './__test__/output/openapi3',
        gen: true,
      },
      // 自定义测试
      {
        swaggerUrl: './__test__/json/swagger2.json',
        outputDir: './__test__/output/swagger2-custom',
        httpTpl: 'const myRequest=()=>{}',       
        // exclude: [/credential-standard/],
        gen: true,
        fileName: () => {
          return 'swagger2CustomApi'
        },
        // 添加前缀
        pathRewrite: ({ url }) => {
          return `/prefix${url}`
        },
        // 自定义接口名称生成规则
        apiName: ({ url, method, defaultApiName }) => {
          return defaultApiName.replace('thkApi', '').replace(/^\S/, s => s.toLowerCase())
        },
        typeMap: {
          int64: 'number',
          'date-time': 'Date',
        },
        apiBody: ({ url, method, summary, name, parameters, pstr3 }) => {
          const quotationMark = pstr3 ? '`' : '\''
          const data = parameters.length ? 'data' : ''
          return `
        /** ${summary || '后端没写注释'} */
        export function ${name}  (${data}){
          ${pstr3 || ''}
          return myRequest.${method}(${quotationMark}${url}${quotationMark}, ${data})
        }`
        },
      },
      {
        swaggerUrl: './__test__/json/openapi3.json',
        outputDir: './__test__/output/openapi3-custom',
        httpTpl: 'const myRequest=()=>{}',
        exclude: [/^\/api\/test\//],
        gen: true,
        fileName: () => {
          return 'openapi3CustomApi'
        },
        // 添加前缀
        pathRewrite: ({ url }) => {
          return `/prefix${url}`
        },
        // 自定义接口名称生成规则
        apiName: ({ url, method, defaultApiName }) => {
          return defaultApiName.replace(/^\S/, s => s.toLowerCase())
        },
        typeMap: {
          int64: 'number',
          'date-time': 'Date',
        },
        apiBody: ({ url, method, summary, name, parameters, pstr3 }) => {
          const quotationMark = pstr3 ? '`' : '\''
          const data = parameters.length ? 'data' : ''
          return `
        /** ${summary || '后端没写注释'} */
        export function ${name}  (${data}){
          ${pstr3 || ''}
          return myRequest.${method}(${quotationMark}${url}${quotationMark}, ${data})
        }`
        },
      },
    ],
    apiBody: ({ url, method, summary, name, parameters, outputInterface, outputType, pstr1, pstr2, pstr3 ,requestContentType}) => {
      const quotationMark = pstr3 ? '`' : '\''
      const output = outputType === 'array' ? `${outputInterface}[]` : outputInterface
      const header = requestContentType === 'multipart/form-data' ? `,{headers:{ 'Content-Type': '${requestContentType}' }}`:''
      return `
        /** ${summary || '无注释'} */
        export function ${name}  (${pstr1}) :Promise<${output}>{
          ${pstr3 || ''}
          return request.${method}(${quotationMark}${url}${quotationMark}, ${pstr2}${header})
        }`
    },
    // 是否生成 mock 数据
    // mock: false,
    mock: {
      port: 8088,
      // rewrite: (path) => `/event-center${path}`,
      /** 自定义 mock 生成规则 */
      fieldRules: {
      // 完全匹配，值为数字
        'code': 200,
        // 完全匹配，值为字符串
        'size': '20',
        // 完全匹配，值为mock字符串
        'created': '@datetime',
        // 完全匹配，值为函数
        'total': () => {
          return +this.size * 10 || 100
        },
        // 正则匹配，值为mock字符串
        '/url/': '@url',
        // 正则匹配，值为正则, 若不期望生成空字符串，去除末尾的竖线即可
        '/ApplyType|applyType/': /FORWARD|REPLY|/,
      },
    },
    // formatter: ({ filePaths }) => `eslint --fix ${filePaths.map(filePath => `"${filePath}"`).join(' ')}`,
  }
},
)
