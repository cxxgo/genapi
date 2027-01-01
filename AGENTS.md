# AGENTS.md

本文件面向在本仓库中工作的 AI 助手，说明项目结构、生成链路、兼容性约定与验证方式。面向使用者的完整配置文档见 `README.md`。

## 项目定位

`@cxxgo/genapi` 是一个接口代码生成工具（CLI + 编程式 API），读取 Swagger 2.0 / OpenAPI 3.x 文档（JSON / YAML，本地文件或 http(s) 地址），生成 TypeScript 接口函数、`_interfaces.ts` 类型声明以及本地 mock 服务。

## 常用命令

| 命令 | 说明 |
| ---- | ---- |
| `pnpm build` | 通过 `scripts/build.js` 调用 Rollup 打包 `dist/index.js`、`dist/type.d.ts`、`static/client.js` |
| `pnpm test` | `test:gen` + `test:mock-server` 的完整回归：build、`pnpm link --global`、用 `__test__/genapi.config.ts --clean` 重新生成全部输出与 mock 快照 |
| `pnpm test:gen` | 仅重新生成接口输出（build + link + `--clean`），不生成 mock |
| `pnpm test:mock-server` | 按测试配置生成 mock 服务数据 |
| `npx eslint "core/**/*.ts"` | 代码规范检查（`@antfu/eslint-config`） |
| `npx tsc --noEmit` | 类型检查（`tsconfig.json` 覆盖 `index.ts`、`commander`、`core`） |

注意：

- `pnpm test` 内部调用的 `test:gen` 含 `--clean`，会清空 `__test__/genapi.config.ts` 中所有站点的输出目录；不要把它当作普通构建命令频繁执行。
- 修改代码后默认只做最窄范围检查（ESLint、必要时 `tsc --noEmit`）；只有需要验证生成产物或用户明确要求时才运行 `pnpm test`。
- 生成产物（如 `__test__/output`、`__test__/mock`）需要与解析逻辑保持同步；新增接口、HTTP 方法或类型语法时，记得同步测试配置里的 stub。

## 目录结构

```text
bin/index.js                 CLI 入口
index.ts                     包入口，导出 commander、类型、createApiBody 等
commander/                   init / now / mock-server 命令实现
core/
  types.ts                   UserConfig、IApiModel、IInterface、IApiBodyContext 等核心类型
  parser/                    文档读取、归一化、schema 解析与 api/interface 模型构建
    readSwagger.ts           读取本地/远程 JSON/YAML
    normalize/               版本检测与统一归一化为 OpenAPI 3
      swagger2.ts            Swagger 2 → OAS3 转换（swagger2openapi）+ 元信息垫片
      openapi3.ts            本地/外部 $ref 合并、组件引用内联、循环保护
      schema.ts              SchemaResolver：组合类型、类型表达式、派生 interface
      ref.ts                 $ref 名称解析与 mediaType 选择
    handleInterface.ts       components.schemas → IInterface[]
    handleApiModel.ts        paths → IApiModel[]
    index.ts                 parser 主流程、站点并发、getStationInterfaces 递归收集
  genApi/                    生成 _interfaces.ts 与各接口 .ts 文件
    writeApi.ts              createApiBody / defaultApiBody / renderApiParams / 写接口文件
    writeInterface.ts        写 _interfaces.ts
  genMock/                   生成 mock 数据、mock 注册与本地 mock 服务（含 ssr 页面）
  utils/                     typeExpr.ts（类型表达式）、config、file、log 等
__test__/
  genapi.config.ts           回归生成配置（多种 apiBody 组合 × swagger2/openapi3 + YAML）
  json/                      回归样本：swagger2.json、openapi3.json、openapi3.external.json、openapi3.yaml
  output/                    生成结果快照
  mock/                      mock 结果快照
scripts/build.js             Rollup 构建入口
```

## 核心链路与关键约定

链路：`readSwagger` → `normalizeSpec`（`swagger2ToOpenApi3` 或直接使用 OAS3，再 `normalizeOpenApi3`）→ `handleInterface` + `handleApiModel` → `getStationInterfaces` 只保留被实际引用的 interface → `genApi` / `genMock`。

修改解析或生成逻辑时请遵守以下已确认的业务约束：

1. **interface 属性一律输出可选（`?:`）**：后端 Swagger 的 `required` 声明不可靠。解析侧可以保留 `required` 标记，但 `core/genApi/writeInterface.ts` 输出属性时统一用 `${name}?: ${type}`，不要改回按 `required` 输出必填。
2. **Swagger 2 转换垫片不可随意删除**：`swagger2.ts` 在调用 `swagger2openapi` 前会记录 `x-genapi-originalName`、`x-genapi-consumes`、`x-genapi-bodyDesc` 并编码不安全定义名，转换后还原名称、内联 `requestBodies`。`x-genapi-consumes` 用于保留被转换器丢弃的操作级 `consumes`（无 body 参数的接口尤其依赖它决定 `requestContentType`）。
3. **兼容编码后的裸 `originalRef`**：`swagger2openapi` 对含中文 / `«»` 等定义名可能输出编码后的裸 `originalRef`（无 `#/components/schemas/` 前缀），`SchemaResolver.getRefTarget` 已通过 `nameIndex`、一次/二次 `decodeURIComponent` 和 `toInterfaceName` 归一化兼容。改动 `$ref` 解析时务必用真实业务文档或 `__test__/json/swagger2.json` 回归，避免 `_interfaces.ts` 被生成为空文件。
4. **类型表达式贯通全链路**：`core/utils/typeExpr.ts` 统一表示联合、`Record<string, T>`、元组、数组、`null` 和字面量；`getStationInterfaces` 通过 `extractTypeNames` 递归收集，`genMock` 按表达式分支生成 mock。新增类型语法要同时检查 interface 收集、import 生成和 mock 生成三处。
5. **响应选择规则**：优先 `200`，其次其他 `2xx`/`2XX`，再兜底 `default`；mediaType 通过 `selectContent` 选择（优先 JSON）。
6. **不假定 `--clean` 安全**：业务项目输出目录里可能有手写文件（如 `_im.ts`、`_crm.ts`），删除旧生成文件时应只删确认的残留文件，不要建议全局 `--clean`。

## 代码风格与提交

- 使用 `@antfu/eslint-config`：无分号、单引号、2 空格缩进；IDE 保存时由 ESLint 自动修复（见 `.vscode/settings.json`）。
- 需要输出日志或空行时统一使用项目自带的 `log`（`core/utils/log.ts` 的 `success` / `info` / `warn` / `error` / `blank`），不要直接用 `console.*` 或 `process.stdout.write('\n')`，以保持日志徽章与状态行统一。
- 改完代码后按实际情况判断是否同步更新 `README.md`：内部实现调整或小功能可不改；涉及需求描述、对外配置、默认类型映射、路由匹配等行为变化时必须同步更新文档，避免文档与实现不一致。
- `eslint.config.js` 忽略 `./__test__` 与 `./README.md`；`lint-staged` 对暂存的 `*.{ts,js}` 执行 `eslint --fix`。
- Git 钩子由 husky 管理：pre-commit 跑 `lint-staged`，commit-msg 跑 `@commitlint/config-conventional`（要求 conventional commit 格式）。
- 提交信息使用中文描述：`<type>: <中文说明>`，如 `feat: 补充 swagger2 组合类型样本`；`<type>` 沿用 conventional 的英文前缀（`feat`、`fix`、`refactor` 等），subject 用中文，避免中英混写。
- `.gitignore` 已忽略 `dist`、`temp`、`mock`、`static/client.js`、根目录 `genapi.config.ts` 等生成或本地文件。

## 扩充回归样本的方针

新增解析场景时，要同时在 `__test__/json/openapi3.json` 和 `__test__/json/swagger2.json` 补充对应的测试样本（必要时另配合 `openapi3.external.json` / `openapi3.yaml`），尽量在 `components` / `definitions` 中集中构造 schema，用尽量少的接口路径覆盖尽可能多的场景；然后运行 `pnpm test` 同步更新 `__test__/output` 与 `__test__/mock` 快照，检查生成 TS 的类型检查和 mock 注册数量是否与接口数量对齐。
