export const apiConfigTpl_ts = `import { defineConfig } from '@cxxgo/genapi';

export default defineConfig({
  apiList: [
    {
      docUrl: '',
      outputDir: '/src/api',
    },
  ],
  httpTpl: "import request from '@/utils/request'",
  mock: {
    fieldRules: {
      code: 200,
      current: 1,
      size: 20,
      total: '@integer(1, 50)',
    },
  },
})
`
