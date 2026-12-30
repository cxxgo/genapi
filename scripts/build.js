const exec = require('node:child_process').exec
const log = require('npmlog')

exec('rollup -c rollup.config.js', (error, stdout, stderr) => {
  error && log.error(error)
})
