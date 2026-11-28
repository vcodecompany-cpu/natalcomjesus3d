import { spawn } from 'node:child_process'
import { parseArgs } from 'node:util'

process.env.VERCEL_ENV ??= 'development'
await import('./build.mjs')

const { values } = parseArgs({ options: {
  host: { type: 'string', default: '127.0.0.1' },
  port: { type: 'string', default: '3000' },
  strictPort: { type: 'boolean' },
} })

const server = spawn('python3', ['-m', 'http.server', '--bind', values.host, '--directory', 'dist', values.port], { stdio: 'inherit' })
server.on('error', (error) => {
  console.error(error.message)
  process.exitCode = 1
})
server.on('exit', (code) => { process.exitCode = code ?? 0 })
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.kill(signal))
