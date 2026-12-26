import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID as uuid } from 'node:crypto'
import { spawn } from 'node:child_process'
import { setTimeout as delay } from 'node:timers/promises'

test('Student accounts, versioned library, reports and independent grading', async (t) => {
  assert.ok(process.env.DATABASE_URL, 'Set DATABASE_URL to a migrated test database.')
  const origin = 'http://127.0.0.1:4311'
  const server = spawn(process.execPath, ['build/api.mjs'], {
    env: { ...process.env, PORT: '4311', HOST: '127.0.0.1', NODE_ENV: 'test', APP_ORIGIN: origin },
    stdio: ['ignore', 'ignore', 'inherit'],
  })
  t.after(() => server.kill())
  for (let i = 0; i < 100; i++) {
    if (server.exitCode !== null) assert.fail('API startup failed')
    if (
      await fetch(origin + '/api/health').then(
        (r) => r.ok,
        () => false,
      )
    )
      break
    await delay(100)
  }
  const client = () => {
    let cookie = ''
    return async (path, body, status, method = body ? 'POST' : 'GET', headers = {}) => {
      const r = await fetch(origin + '/api/' + path, {
        method,
        headers: { cookie, origin, 'X-UVL': '1', 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify(body),
      })
      if (r.headers.has('set-cookie')) cookie = r.headers.get('set-cookie').split(';')[0]
      assert.equal(r.status, status, path)
      return r.headers.get('content-type')?.includes('application/json') ? r.json() : r.text()
    }
  }
  const first = client(),
    other = client(),
    second = client()
  const credentials = () => ({ username: 'lab_' + uuid().slice(0, 20), password: uuid() })
  const a = credentials(),
    b = credentials()
  await first('account', undefined, 401)
  await first('auth/register', a, 403, 'POST', { origin: 'http://localhost:4321' })
  const { student, recoveryCode } = await first('auth/register', a, 201)
  assert.equal(student.password, undefined)
  assert.equal(recoveryCode.length, 43)
  await other('auth/register', b, 201)
  await second('auth/login', a, 201)
  await first('account', { grade: 12, name: 'Learner' }, 200, 'PATCH')
  assert.equal((await second('account', undefined, 200)).grade, 12)
  const lab = 'SIM-PH-08',
    base = { lab, key: lab, mutation: uuid(), revision: 0, kind: 'star', data: true }
  const save = (user, change, status = 201) => user('library/sync', change, status)
  await first('library/sync', base, 401, 'POST', { 'X-Student': uuid() })
  assert.equal((await save(first, base)).revision, 1)
  assert.equal((await save(first, base)).revision, 1)
  assert.equal(
    (await save(second, { ...base, mutation: uuid(), data: null }, 409)).current.revision,
    1,
  )
  assert.equal(
    (await save(first, { ...base, mutation: uuid(), revision: 1, data: null })).data,
    null,
  )
  assert.deepEqual(await other('library', undefined, 200), [])
  const trial = { inputs: { left: 30, right: 60, weight: 60, pull: 52 }, time: 0 }
  const session = { ...trial, step: 0, attempt: 1, complete: false, rows: [] }
  await save(first, { ...base, kind: 'lab', data: { ...session, time: 180 } }, 400)
  await save(first, { ...base, kind: 'lab', data: { ...session, complete: true } }, 400)
  await save(first, { ...base, kind: 'lab', data: { ...session, custom: 'x' } }, 400)
  const note = {
    ...base,
    kind: 'notebook',
    key: uuid(),
    data: {
      session,
      pair: [],
      title: 'Test',
      notes: '<script>test</script>',
      hypothesis: 'Expected',
    },
  }
  await save(first, note)
  const report = 'library/reports/' + note.key
  await other(report, undefined, 404)
  assert.match(await second(report, undefined, 200), /&lt;script&gt;/)
  const route = 'learning/' + lab + '/'
  const q = await first(route + 'quiz', undefined, 200)
  assert.equal(q.correct, undefined)
  const attempt = { id: uuid(), kind: 'challenge', trial }
  await first(route + 'attempts', { ...attempt, passed: true }, 400)
  assert.equal((await first(route + 'attempts', attempt, 201)).passed, true)
  await second(route + 'attempts', attempt, 201)
  assert.equal((await first('learning/summary', undefined, 200)).attempts, 1)
  await first(route + 'attempts', { id: uuid(), kind: 'quiz', choice: 0 }, 201)
  assert.equal((await first('learning/summary', undefined, 200)).attempts, 2)
  const mastery = await first('learning/summary', undefined, 200)
  assert.equal(mastery.mastered, 1)
  assert.equal(mastery.streak, 1)
  assert.equal(
    mastery.recommendations.some((i) => i.lab === lab),
    false,
  )
  await first(route + 'attempts', { id: uuid(), kind: 'quiz', choice: 2 }, 201)
  const review = await first('learning/summary', undefined, 200)
  assert.equal(review.mastered, 0)
  assert.equal(review.recommendations[0].lab, lab)
  const reset = { ...a, password: uuid(), code: recoveryCode }
  const replacement = await first('auth/recover', reset, 201)
  assert.notEqual(replacement.recoveryCode, recoveryCode)
  await second('account', undefined, 401)
  await first('auth/recover', reset, 401)
  await first('auth/login', a, 401)
  await first('auth/login', { ...a, password: reset.password }, 201)
  await first('account/credentials', { current: reset.password, password: a.password }, 201)
  await first('account', undefined, 401)
  await first('auth/login', a, 201)
  await first('account', { password: a.password }, 200, 'DELETE')
  await first('account', undefined, 401)
  await other('auth/logout', {}, 201)
  await other('account', undefined, 401)
  await other('auth/login', b, 201)
  await other('account', { password: b.password }, 200, 'DELETE')
})
