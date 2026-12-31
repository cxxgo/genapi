const exec = require('node:child_process').exec

exec('rollup -c rollup.config.js', (error, stdout, stderr) => {
  if (error) {
    stdout && process.stdout.write(stdout)
    stderr && process.stderr.write(stderr)
    console.error('build failed:', error.message)
    process.exitCode = 1
  }
})
