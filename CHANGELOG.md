## 4.0.0 (2026-12-30)

* fix: 修复 formatter 未等待执行及 prettier CLI 路径失效问题 ([56a6628](https://github.com/cxxgo/genApi/commit/56a6628))
* fix: 生成接口名时移除下划线并将后续字母大写 ([9bc9448](https://github.com/cxxgo/genApi/commit/9bc9448))
* refactor: 将文档类型兜底改回 any，降低业务方使用成本 ([5cc9215](https://github.com/cxxgo/genApi/commit/5cc9215))
* refactor: 拆分 api 与 mock 生成职责并移除本地缓存 ([641d632](https://github.com/cxxgo/genApi/commit/641d632))
* refactor!: 以三槽位与 configParam 重构 createApiBody 并将类型兜底改为 unknown ([29aa9c4](https://github.com/cxxgo/genApi/commit/29aa9c4))
* refactor!: 以结构化参数分组与默认 apiBody 替换 pstr1/pstr2/pstr3，降低自定义接口签名成本 ([2e843bd](https://github.com/cxxgo/genApi/commit/2e843bd))
* perf: 优化多站点生成与 formatter 执行性能并完善文档 ([e79e95f](https://github.com/cxxgo/genApi/commit/e79e95f))
* feat: 支持 OpenAPI 3 文档解析并统一为 OAS3 处理 ([3b553a0](https://github.com/cxxgo/genApi/commit/3b553a0))
* feat: 改进生成过程状态日志并统一 formatter 执行阶段 ([f38f5b5](https://github.com/cxxgo/genApi/commit/f38f5b5))
* feat: 统一 CLI 日志样式并细化配置提示 ([12e6b4c](https://github.com/cxxgo/genApi/commit/12e6b4c))



## <small>3.0.5 (2026-08-20)</small>

* feat: 处理既有 in path 又有 in formData 情况 ([2e604a9](https://github.com/cxxgo/genApi/commit/2e604a9))



## <small>3.0.4 (2026-07-31)</small>

* feat: 如果路径中带短杠，apiName 短杠后面的单词处理为大写；解决输出的文件名的大小写敏感问题 /Emo-center,  将输出到 emoCenter 文件中 ([1fae7f7](https://github.com/cxxgo/genApi/commit/1fae7f7))
* feat: 导出 defaultFileName ([d9f6e04](https://github.com/cxxgo/genApi/commit/d9f6e04))



## <small>3.0.3 (2026-04-02)</small>

* feat: apiBody 参数选项新增 requestContentType ([bb16e0e](https://github.com/cxxgo/genApi/commit/bb16e0e))



## <small>3.0.2 (2025-10-16)</small>

* chore: 添加发布脚本 & changelog ([c53c5d1](https://github.com/cxxgo/genApi/commit/c53c5d1))
* docs: 修改注释 ([cbd1c35](https://github.com/cxxgo/genApi/commit/cbd1c35))
* docs: 更新 readme ([8838a16](https://github.com/cxxgo/genApi/commit/8838a16))
* feat: 只生成接口用到的 interface ([55c0210](https://github.com/cxxgo/genApi/commit/55c0210))
* feat: 没有需要生成的接口数据时加个提示 ([9fa6513](https://github.com/cxxgo/genApi/commit/9fa6513))
* feat: 添加 apiNameWithMethod 属性，允许使用者自由控制默认接口名称是否拼接 method ([ad4310e](https://github.com/cxxgo/genApi/commit/ad4310e))



## 3.0.0 (2025-07-23)

* feat: 默认 apiName 统一拼上 method ([4b7d479](https://github.com/cxxgo/genApi/commit/4b7d479))


