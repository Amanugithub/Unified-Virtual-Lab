import { execFileSync } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

// Optional local development cluster. Never initialize, stop or migrate the system cluster.
const root = join(homedir(), '.local', 'share', 'unified-virtual-lab')
const cluster = join(root, 'database')
const key = join(root, 'local-password')
const port = 55492
const run = (cmd, ...args) => execFileSync(cmd, args, { stdio: 'inherit' })
if (process.argv[2] === 'stop') {
  run('pg_ctl', '-D', cluster, 'stop', '-m', 'fast')
} else {
  process.umask(0o077)
  mkdirSync(root, { recursive: true, mode: 0o700 })
  if (!existsSync(join(cluster, 'PG_VERSION'))) {
    if (!existsSync(key)) writeFileSync(key, randomBytes(32).toString('hex'), { flag: 'wx' })
    run(
      'initdb',
      '-D',
      cluster,
      '-U',
      'uvl',
      '--auth=scram-sha-256',
      '--pwfile=' + key,
      '--encoding=UTF8',
      '--locale=C',
    )
  }
  const password = readFileSync(key, 'utf8').trim()
  process.env.DATABASE_URL = 'postgresql://uvl:' + password + '@127.0.0.1:' + port + '/postgres'
  process.env.NODE_ENV = 'development'
  if (!existsSync(join(cluster, 'postmaster.pid'))) {
    run(
      'pg_ctl',
      '-D',
      cluster,
      '-l',
      join(root, 'postgres.log'),
      '-o',
      '-p ' + port + " -h 127.0.0.1 -k ''",
      'start',
    )
  }
  run('npm', 'run', 'db:migrate')
  run('npm', 'run', 'api:build')
  await import('../build/api.mjs')
}
