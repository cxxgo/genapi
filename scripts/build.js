const exec = require('node:child_process').exec
const log = require('npmlog')

exec('rollup -c rollup.config.js', (error, stdout, stderr) => {
  stdout && process.stdout.write(stdout)
  stderr && process.stderr.write(stderr)
  if (error) {
    log.error(error)
    process.exitCode = 1
  }
})
