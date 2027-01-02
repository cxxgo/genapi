const { dts } = require('rollup-plugin-dts')
const typescript = require('rollup-plugin-typescript2')
// const json = require('@rollup/plugin-json')

module.exports = [
  {
    input: 'index.ts',
    output: {
      file: 'dist/index.js',
      format: 'cjs',
    },
    plugins: [
      typescript({
        include: ['index.ts', 'commander/**', 'core/**'],
      }),
    ],
  },
  {
    input: 'index.ts',
    output: [{ file: 'dist/type.d.ts', format: 'es' }],
    plugins: [dts()],
  },
]
