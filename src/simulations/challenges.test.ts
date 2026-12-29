import { gradeChallenge, checkState, state } from '../../api/models'
import { quiz } from '../../api/questions'
import { fresh } from '../framework/contracts'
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
  { angle: -90 },
  { mode: 1, angle: 270 },
  { network: 2 },
  { z: 26, n: 30 },
  { type: 1, bias: 0.55 },
  { kind: 3, bonds: 2, order: 1 },
  { nutrients: 0, waste: 10, air: 0.6 },
  { kind: 3 },
  { coat: 2, scratch: 1, days: 20, salt: 1, zinc: 60 },
  { kind: 3, steps: 6 },
  { op: 2, a: 0 },
  { method: 1, groups: 3 },
  { mode: 1, extra: 500 },
  { mode: 2, branch: 1 },
  { mode: 1, kind: 3, sweep: 360 },
  { mu: 0.25, travel: 100 },
  { speed: 6, radius: 3 },
  { heat: 1800 },
  { height: 3, tilt: 30 },
  { secondary: 200 },
  { impact: 0 },
  { wave: 300, bias: 2 },
  { atom: 3, charge: -1 },
  { cat: 1, area: 2 },
  { dose: 12 },
  { ay: 4 },
  { a: 3 },
  { rule: 1, x: 2 },
  { shape: 1, depth: 25 },
  { fee: 60, people: 4 },
  { left: 30, right: 60, pull: 52 },
  { x: 2, angle: 90, earth: 15 },
  { current: -2, core: 2, gap: 1 },
  { hot: 10, emissivity: 0 },
  { clearance: 6 },
  { medium: 2, spacing: 0.5 },
  { volts: -20, shear: 80 },
  { kind: 3, pkb: 4.76 },
  { kind: 2, c: 0.003, volts: -2 },
  { kind: 1, water: 7, protons: 14, iron: 6 },
  { kind: 1, temp: 35, external: 10 },
  { hardness: 4, dose: 24, time: 60 },
  { angle: 45, trial: 4.95 },
  { discount: 20, units: 67 },
  { mode: 1, ship: 10 },
  { device: 1, ms: 100 },
  { mode: 2, volts: 9 },
  { bridge: 1, cap: 1000 },
  { bias: 30, swing: 20 },
  { kind: 2, cells: 6, hydrogen: 50, hours: 4 },
  { angle: 150 },
  { speed: -1, accel: 1 },
  { radius: 2, mass: 4 },
  { density: 1100 },
  { device: 1, temp: 550 },
  { z: 6, mask: 95 },
  { mix: 0 },
  { kind: 2, distance: 0.833 },
  { lens: 2, example: 2, progress: 100 },
  { solution: 1, charge: 200 },
  { kind: 1, links: 9 },
  { heat: 100, load: 100, cross: 100 },
  { rain: 70, cover: 100, day: 30 },
  { absorption: 90, albedo: 37 },
  { mode: 2, time: 24, catalyst: 5 },
  { first: 3, second: 7, power: 2 },
  { reverse: 1, stage: 100, answer: 2 },
  { layers: 2 },
  { gross: 12000, deduction: 4000 },
  { route: 3, yieldPct: 75 },
  { kind: 1, left: 1, right: 1, product: 8 },
  { kind: 1, charge: 8, efficiency: 100 },
  { ammonia: 95, lift: 10, time: 18 },
  { stone: 10, salt: 20, recycle: 95 },
  { cullet: 100 },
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
    checkState(def, state.parse(fresh(def)))
    expect(
      gradeChallenge(def, {
        inputs,
        batch,
        time: i === 0 ? 1.2 : (def.clock?.duration(inputs) ?? 0),
        custom: activity === 'ACT-08' ? '110000' : undefined,
      }).passed,
    ).toBe(true)
    const q = quiz(def)
    expect(q.correct).toBeOneOf([0, 1, 2])
    expect(new Set(q.options).size).toBe(3)
    expect(q.why).toBeTruthy()
  })
}
