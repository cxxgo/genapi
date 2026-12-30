# api 自动生成工具

支持 Swagger 2.0 与 OpenAPI 3.x 接口文档（JSON / YAML，本地文件或 http(s) 地址）。

## 安装

```shell
npm install @cxxgo/genapi -D
```

## 使用

### 1. 生成配置文件

```shell
genapi init
```

可选参数：

- `--force`：本地已存在 `genapi.config.ts` 或 `genapi.config.js` 时，覆盖原配置文件。
- `--verbose`：输出详细日志（`init`、`now`、`mock-server` 三个命令均支持）。

### 2. 生成 api

```shell
genapi now
```

可选参数：

- `-c, --config <configPath>`：自定义配置文件路径。默认读取当前目录下的 `genapi.config.ts` 或 `genapi.config.js`，如：`genapi now -c ./xxx/myApiConf.ts`。

### 3. 启动 mock 服务

```shell
genapi mock-server
```

每次启动都会重新读取配置、请求接口文档并生成 mock 数据，默认端口号 `8090`（被占用时自动顺延）。

可选参数：

- `-c, --config <configPath>`：自定义配置文件路径，用法与 `genapi now` 一致。

## 配置文件说明

配置分为**顶层配置**与 **`apiList` 站点配置**两层：每个站点都可以单独配置 `httpTpl`、`apiBody` 等选项，未配置时继承顶层配置；站点级配置优先级高于顶层配置。

### 1. 顶层配置选项

| 配置项      | 是否必传 | 类型                   | 默认值 | 说明                                                                       |
| ----------- | -------- | ---------------------- | ------ | -------------------------------------------------------------------------- |
| apiList     | Y        | Array                  | /      | 接口文档站点列表                                                           |
| apiBody     | N        | Function               | defaultApiBody | 自定义 api 结构，不配置时使用内置默认实现                          |
| httpTpl     | N        | String                 | /      | 文件头部引入内容（通常用于引入封装的请求方法）                             |
| pathRewrite | N        | Function               | /      | 接口路径重写                                                               |
| apiName     | N        | Function               | /      | 自定义接口名称生成规则                                                     |
| fileName    | N        | String 或 Function     | /      | 自定义接口所属文件名称                                                     |
| typeMap     | N        | Record<string, string> | /      | 接口出入参类型映射                                                         |
| docFormat   | N        | String                 | auto   | 文档格式：auto（自动识别）、swagger2、openapi3                             |
| headers     | N        | Record<string, string> | /      | 请求接口文档地址时携带的请求头（如鉴权 token）                             |
| mock        | N        | Object                 | /      | mock 服务配置，见下文                                                      |
| formatter   | N        | Function               | /      | 自定义格式化命令，在所有文件写入并完成 prettier 格式化后统一执行           |

### 2. `apiList` 站点配置选项

| 配置项     | 是否必传 | 类型                    | 默认值 | 说明                                                       |
| ---------- | -------- | ----------------------- | ------ | ---------------------------------------------------------- |
| swaggerUrl | Y        | String                  | /      | 接口文档 json / yaml 地址（服务端地址或本地文件路径）     |
| outputDir  | Y        | String                  | /      | 生成结果的输出目录，相对当前工作目录                       |
| gen        | N        | boolean                 | true   | 是否生成该站点的 api（设为 false 则跳过）                  |
| exclude    | N        | String 或 Regexp 或数组 | /      | 无需生成的接口，匹配接口原始路径                           |
| include    | N        | String 或 Regexp 或数组 | /      | 只需生成的接口，匹配接口原始路径；优先级比 exclude 低      |

此外，顶层配置中的 `httpTpl`、`apiBody`、`pathRewrite`、`apiName`、`fileName`、`typeMap`、`docFormat`、`headers` 均可在单个站点中单独配置并覆盖顶层值。

### 3. `mock` 配置选项

| 配置项     | 是否必传 | 类型                      | 默认值 | 说明                                                                 |
| ---------- | -------- | ------------------------- | ------ | -------------------------------------------------------------------- |
| port       | N        | Number                    | 8090   | 本地 mock 服务端口号，被占用时自动顺延                               |
| rewrite    | N        | Function                  | /      | mock 服务匹配接口路径时的重写规则                                    |
| fieldRules | N        | Record<string, any>       | /      | 自定义 mock 生成规则，值可为字符串、数字、正则或函数，参考 [mockjs](http://mockjs.com/examples.html) |

### 4. 配置项详解

#### `apiBody` 自定义 api 结构

`apiBody` 可省略，默认使用内置实现 `defaultApiBody`，按 `request.<method>(url, data, config)` 生成接口（带第三参 `config?: any`，用于透传请求封装配置）；`httpTpl` 中引入的请求方法名需与之一致。

常用定制直接用 `createApiBody` 的三个渲染槽位，无需手写整个函数模板：

```ts
import { createApiBody } from '@cxxgo/genapi'

{
  apiBody: createApiBody({
    configParam: { name: 'config', type: 'CustomRequestConfig' },
    withContentTypeHeader: true,
    renderCall: ({ method, rendered, configArg }) =>
      `myRequest.${method}(${rendered.urlLiteral}, ${rendered.requestData || 'undefined'}, ${configArg})`,
  }),
}
```

| 选项 | 类型 | 默认值 | 说明 |
| ---- | ---- | ------ | ---- |
| configParam | `{ name: string, type: string } \| false` | `{ name: 'config', type: 'any' }` | 第三参名称与类型；`false` 表示函数不暴露第三参 |
| withContentTypeHeader | boolean | `false` | `multipart/form-data` 时把 `Content-Type` 合并进 `configArg`，用户传入的 `config.headers` 优先生效；与 `configParam: false` 正交，此时传固定请求头对象 |
| renderSignature | `(ctx: IApiBodyContext) => string` | `({ rendered }) => rendered.signature` | 只负责 data 形参；第三参由模板自动拼接 |
| renderReturnType | `(ctx: IApiBodyContext) => string` | `({ returnType }) => \`: Promise<${returnType}>\`` | 只负责函数返回类型标注；返回空字符串可交由调用处的泛型推导 |
| renderCall | `(ctx: IApiBodyContext) => string` | `request.<method>(urlLiteral, data, configArg)` | 只负责调用表达式 |

需要完全接管函数体时，直接使用 `apiBody` 回调，参数类型为 `IApiBodyContext`（`IApiBodyParam` 的超集，额外提供 `returnType`、`rendered`、`configParam`、`configArg`）：

```ts
{
  apiBody: ({ name, summary, rendered, returnType }: IApiBodyContext) => `
    /** ${summary || '无注释'} */
    export function ${name}(${rendered.signature}): Promise<${returnType}> {
      ${rendered.pathVars}
      return request.get(${rendered.urlLiteral}, ${rendered.requestData || 'undefined'})
    }`,
}
```

`paramGroups` 由工具按参数所在位置分组并判定拼装模式（各组均按 `name` 排序）：

| 字段 | 类型 | 说明 |
| ---- | ---- | ---- |
| mode | `'empty' \| 'single-body' \| 'all-path' \| 'query-body' \| 'mixed' \| 'raw'` | 参数拼装模式：无参数 / 单个 body / 全 path / 全 query·body·formData / path 与其它混合 / 其它兜底 |
| all | `IParams[]` | 参与默认签名渲染的全部参数（已过滤 `header` / `cookie`） |
| header / cookie / path / query / body / formData | `IParams[]` | 按位置分组的参数列表；`header` 与 `cookie` 不参与默认签名，可在自定义 `apiBody` 中取用 |

`IParams` 的 `name` 经 `handleWeirdName` 规范化为合法 TS 标识符，`originName` 保留文档原始参数名（如 HTTP 头名 `X-Token`）；`in` 支持 `header`、`body`、`query`、`path`、`formData`、`cookie`。当同名参数以不同 `in` 同时出现（如 `/users/{id}?id=xxx`）时，`path` 参数保留原名以匹配 URL 模板，其余同名参数自动追加位置后缀（如 `idQuery`）避免重复声明，请求数据中仍用 `originName` 还原原始键名。

`renderApiParams(paramGroups, url)` 返回渲染好的代码片段：`signature`（函数形参）、`requestData`（请求数据参数）、`pathVars`（路径参数解构语句）、`urlLiteral`（已按是否含 `${}` 选好引号的 url 字面量）。

回调上下文（类型为 `IApiBodyContext`，继承 `IApiBodyParam`）：

| 参数               | 说明                                                                 |
| ------------------ | -------------------------------------------------------------------- |
| url                | 接口路径（`pathRewrite` 处理后的路径）                               |
| originUrl          | 接口原始路径（接口文档上的路径）                                     |
| method             | 请求方法（小写，如 `get`、`post`）                                   |
| summary            | 服务端写的接口注释，可能为空字符串                                   |
| name               | 接口名称（`apiName` 规则生成的结果，默认带 method 后缀）             |
| outputInterface    | 接口出参的元素类型（数组出参时为 `items` 类型），无对应模型时为 `unknown` |
| outputType         | 出参类型：`object` 或 `array`；为 `array` 时返回类型追加 `[]`        |
| parameters         | 接口所有入参（含 `header` / `cookie`，按 `name` 排序）               |
| paramGroups        | 结构化参数分组与拼装模式，见上文                                     |
| requestContentType | 请求头 `Content-Type`，如 `application/json`、`multipart/form-data` |
| returnType         | 已追加 `[]` 的出参类型，无对应模型时为 `unknown`                    |
| rendered           | `renderApiParams(paramGroups, url)` 的结果，见上文                   |
| configParam        | 第三参声明，如 `config?: CustomRequestConfig`；无第三参时为空字符串  |
| configArg          | 第三参实参，如 `config` 或含 `Content-Type` 合并的对象               |

#### `pathRewrite` 接口路径重写

常见场景：接口文档上的路径（下文称“原始路径”）是 `/api/user/list`，但实际访问路径需要加前缀 `/prefix/api/user/list`。

```ts
{
  pathRewrite: ({ url }) => `/prefix${url}`,
}
```

#### `apiName` 自定义接口名称生成规则

默认规则：去除原始路径开头的 `/api`，将其余路径段按小驼峰拼接，并**统一追加请求方法**（首字母大写）；如果结果命中 JS 关键字则追加 `Fn`。例如：

- `/api/user/info/{id}` + `get` → `userInfoIdGet`
- `/api/user/changePswd` + `post` → `userChangePswdPost`
- `/app-event-center/manageRuleConfig/list` + `get` → `appEventCenterManageRuleConfigListGet`

可通过 `apiName` 自定义：

```ts
{
  apiName: ({ url, originUrl, method, defaultApiName }) => {
    // 默认名称已包含 method 后缀，如 userInfoIdGet
    return defaultApiName
  },
}
```

#### `fileName` 自定义接口所属文件名称

默认规则：取去除原始路径开头可能存在的 `/api` 后的第一个路径段，并转为小驼峰。例如：

- `/api/user/info/{id}` 和 `/api/user/changePswd` 会写入 `user.ts`
- `/api/user-center/create` 会写入 `userCenter.ts`
- 如果接口路径有统一前缀，如 `/prefix/api/dept/list`，则写入 `prefix.ts`
- 若没有可用路径段，兜底写入 `index.ts`

可通过 `fileName` 自定义：

```ts
{
  fileName: ({ url, originUrl, defaultFileName }) => {
    return 'myApi' // 将所有接口都放到 myApi.ts 文件里
  },
}
```

#### `typeMap` 自定义服务端数据类型和前端类型的映射

默认映射关系（`simpleTypeMap` 按文档中的 `type` 或 `format` 取值）：

| 服务端类型 / format | 前端 ts 类型 |
| ------------------- | ------------ |
| integer、int32、Int32、float、number | number |
| long、int64、Int64、double、string、String、byte、uuid、date、date-time、Date、uri、url | string |
| boolean、Boolean | boolean |
| file、binary | File |
| object、Object | unknown |

自定义示例（顶层或站点级均可配置）：

```ts
{
  typeMap: {
    int64: 'number', // int64 类型的字段将被定义成 number
  },
}
```

映射出的自定义类型会被视为基础类型，不会被误判成 interface 降级为 `unknown`。

#### `formatter` 自定义格式化命令

仅在顶层配置，在所有文件写入并完成 prettier 格式化后执行。回调参数为 `filePath`（当前文件路径）和 `filePaths`（本次生成的所有文件路径），返回值可以是命令字符串或命令数组；相同命令会自动去重，只执行一次。

生成多个站点时，推荐使用 `filePaths` 合并成一条命令，避免每个文件都冷启动一次 ESLint：

```ts
{
  formatter: ({ filePaths }) => `eslint --fix ${filePaths.map(filePath => `"${filePath}"`).join(' ')}`,
}
```

如果文件很多，也可以返回多条分批命令（避免超出系统命令行长度限制）：

```ts
{
  formatter: ({ filePaths }) => {
    const chunkSize = 50
    return Array.from({ length: Math.ceil(filePaths.length / chunkSize) }, (_, i) =>
      `eslint --fix ${filePaths.slice(i * chunkSize, (i + 1) * chunkSize).map(filePath => `"${filePath}"`).join(' ')}`,
    )
  },
}
```

仍兼容按单文件返回命令的写法（`({ filePath }) => \`eslint --fix "${filePath}"\``），多条不同命令会以最多 4 条并发执行。

## 示例

### 1. 简单示例

```ts
import { type UserConfig } from '@cxxgo/genapi'

const config: UserConfig = {
  apiList: [
    {
      swaggerUrl: '', // 接口文档 json / yaml 地址或本地文件路径
      outputDir: '/src/api', // 生成结果的输出路径，相对项目根目录
    },
  ],
  httpTpl: "import request from '@/utils/request'", // 文件头部引入的内容；apiBody 省略时默认使用 request.<method>(url, data, config)
}

export default config
```

基于以上配置，假如有以下三个接口：

```
get:   /api/user/info/{id}
post:  /api/user/changePswd
get:   /api/dept/list
```

将生成以下文件：

```
|-src
  |-api
     _interfaces.ts  // 自动生成的类型文件，名称固定为 _interfaces
     user.ts         // 接口文件
     dept.ts         // 接口文件
```

`src/api/user.ts` 内容：

```ts
import request from '@/utils/request'
import type { ExampleModel1, ExampleModel2 } from './_interfaces.ts'

/** 获取用户信息 */
export function userInfoIdGet(data: { id?: string }, config?: any): Promise<ExampleModel1> {
  const { id } = data
  return request.get(`/api/user/info/${id}`, undefined, config)
}

/** 用户修改密码 */
export function userChangePswdPost(data: ExampleModel2, config?: any): Promise<unknown> {
  return request.post('/api/user/changePswd', data, config)
}
```

`src/api/dept.ts` 内容：

```ts
import request from '@/utils/request'
import type { ExampleModel4 } from './_interfaces.ts'

/** 获取部门列表 */
export function deptListGet(config?: any): Promise<ExampleModel4> {
  return request.get('/api/dept/list', undefined, config)
}
```

### 2. 更多配置示例

```ts
import { type UserConfig } from '@cxxgo/genapi'

const config: UserConfig = {
  apiList: [
    {
      swaggerUrl: 'http://xxx1',
      outputDir: '/src/api1',
      gen: true,
      exclude: [/api\/test/, '/api/xxx/xxx'],
    },
    {
      swaggerUrl: 'http://xxx2',
      outputDir: '/src/api2',
      gen: true,
      include: [/api\/user/, '/api/dept/list'],
      // 站点级配置覆盖顶层配置
      httpTpl: "import myRequest from '@/utils/myRequest'",
      pathRewrite: ({ url }) => `/prefix${url}`,
      fileName: ({ defaultFileName }) => defaultFileName,
      apiName: ({ defaultApiName }) => defaultApiName,
      typeMap: {
        int64: 'number',
      },
    },
  ],
  httpTpl: "import request from '@/utils/request'",
  // apiBody: createApiBody({ client: 'myRequest', withContentTypeHeader: true }), // 需要换客户端名或开启 contentType 头时使用
  formatter: ({ filePaths }) => `eslint --fix ${filePaths.map(filePath => `"${filePath}"`).join(' ')}`,
  mock: {
    port: 8090, // mock 服务端口号，默认 8090
    rewrite: ({ url }) => `/api${url}`, // mock 服务匹配接口路径时的重写规则
    fieldRules: {
      code: 200, // 完全匹配，值为数字
      size: '20', // 完全匹配，值为字符串
      created: '@datetime', // 完全匹配，值为 mock 字符串，参考 http://mockjs.com/examples.html
      total: () => 100, // 完全匹配，值为函数
      '/url/': '@url', // 正则匹配，值为 mock 字符串
      loginStatus: 'ONLINE|OFFLINE|', // 随机取一项，末尾竖线表示可为空字符串
    },
  },
}

export default config
```

## 使用 mock 服务

**使用方式 1：启动本地 mock 服务**

执行 `genapi mock-server`，会启动本地 mock 服务（如 `http://localhost:8090`，端口被占用时自动顺延）：

- 访问 `http://localhost:8090/` 可查看所有生成的接口列表；
- 直接请求对应的接口路径即可获得 mock 数据（跨域已开放）；
- 使用自定义配置文件时需同时传 `-c <configPath>`。

**使用方式 2：在项目中拦截 XHR / fetch**

运行过 `genapi mock-server` 后会在 `node_modules/@cxxgo/genapi/mock/` 下生成 mock 数据文件，随后在项目入口文件中引入即可拦截请求：

```ts
import '@cxxgo/genapi/mock/index'
```

基于 [better-mock](https://www.npmjs.com/package/better-mock)，XHR 和 fetch 请求均可以拦截。
