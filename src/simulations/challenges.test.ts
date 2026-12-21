import { expect, it } from 'vitest'
import { defaults, validate, type Inputs } from '../framework/contracts'
import { registry } from './registry'
import { catalogue } from './catalogue'

// Independent examples. Every task needs both an unsolved opening and a reachable goal.
const examples: Inputs[] = [
  { velocity: 9.8 },
  { curve: 1, a: 0 },
  { h: 10 ** -6.5 },
  { ax: 1, ay: 1, bx: 2, by: 3 },
  { family: 3, x: -1, h: -1 },
  { v0: 24 },
  { b: 1, c: 1, d: 0, e: 0 },
  {},
  { angle: 45, speed: 14.3 },
  { hot: 5 },
  { mode: 2, mass: 0.25 },
  { volume: 0.016628 },
  { from: 2, to: 3 },
  { a: 0, b: 3 },
  { current: 2 },
  { curve: 1 },
  { level: 0 },
  { kind: 1, step: -0.5 },
  { a: 1, b: 0 },
  { seconds: 20 },
  { kind: 3, x: 0 },
  { a: -2 },
  { b: 0, d: 0 },
  { push: 0, sliding: 1 },
  { r2: 2 },
  { b: 30 },
  { e: 0 },
  { share: 25.24 },
  { c: 0.001, base: 1 },
  { added: 10.05 },
  { q2: 2 },
  { turns: 200 },
  { bounce: 0 },
  { mass: 4 },
  { outlet: 4 },
  { site: 2 },
  { n: 3, l: 2 },
  { z: 17 },
  { metal: 1, nonmetal: 2, positive: 3, negative: 2 },
  { bridge: 1 },
  { tilt: 60 },
  { freq: 3 },
  { size: 10, resource: 40 },
  { mode: 2 },
  { n: 6, r: 3, order: 1 },
]
for (const [i, { id, activity }] of catalogue.entries()) {
  it(activity + ' has a reachable independent challenge', async () => {
    const { default: def } = await registry[id]!()
    const initial = defaults(def)
    expect(def.view(initial, 0).challenge?.met).toBe(false)
    const inputs = { ...initial, ...examples[i] }
    for (const f of def.fields) expect(validate(f, String(inputs[f.key]))).toBeUndefined()
    const batch = def.batch ? { outcomes: def.batch(inputs), run: 1 } : undefined
    const view =
      activity === 'ACT-08'
        ? def.custom!.view(inputs, '110000', batch)
        : def.view(inputs, i === 0 ? 1.2 : (def.clock?.duration(inputs) ?? 0), batch)
    expect(view.challenge?.met).toBe(true)
  })
}
