import { it, expect } from 'vitest'
import { predictions } from './investigations/Predict'
import { catalogue } from './catalogue'
import { registry } from './registry'
import { defaults, validate } from '../framework/contracts'
import { contours, flow } from './expansion/physics'
import { filling } from './expansion/orbitals'
import { bottle, geometry } from './studio/chemistry'
import { dielectric } from './studio/physics'
import { convergence } from './studio/maths'

const directions: Record<string, number> = {
  32: 1,
  33: 0,
  34: 1,
  36: 0,
  38: -1,
  39: 0,
  40: 0,
  41: 0,
  42: -1,
  43: -1,
  44: 0,
  45: 0,
  46: -1,
  47: 1,
  49: 1,
  50: -1,
  53: -1,
  54: 1,
  55: 1,
  56: 0,
  58: -1,
  59: 0,
  61: 0,
  62: 1,
  63: 0,
  64: -1,
  65: 1,
  66: -1,
  67: 0,
  68: 1,
  69: -1,
  70: -1,
  71: -1,
  72: 0,
  73: -1,
  74: -1,
  76: -1,
  77: -1,
  78: 1,
  79: -1,
  80: 1,
  81: 1,
  82: 1,
  83: 1,
  84: -1,
  85: 1,
  86: -1,
  87: 1,
  88: 1,
  89: -1,
  90: 1,
  91: -1,
  92: -1,
  93: 1,
  94: 1,
  95: 0,
  96: -1,
  97: -1,
  98: -1,
  99: 1,
  100: 1,
  101: -1,
  102: -1,
  103: 1,
  104: 1,
  105: 1,
  106: 1,
  107: -1,
  108: -1,
  109: -1,
  110: -1,
  111: 1,
  112: 1,
  113: -1,
  114: 1,
  115: -1,
  116: -1,
  117: 1,
  118: -1,
  119: 1,
  120: 1,
  75: -1,
}
for (const [index, expected] of Object.entries(directions)) {
  it('checks both prediction setups for ACT-' + index, async () => {
    const entry = catalogue.find((l) => l.activity === 'ACT-' + index)!
    const { default: def } = await registry[entry.id]!()
    const [, key, a, b] = predictions[entry.activity]!
    const values = [a, b].map(([, params]) => {
      const inputs = { ...defaults(def), ...params }
      for (const f of def.fields) expect(validate(f, String(inputs[f.key]))).toBeUndefined()
      const result = def.view(inputs, 0)
      expect(result.recordIssue).toBeUndefined()
      return Number(result.readings[key])
    })
    expect(Math.sign(values[1] - values[0])).toBe(expected)
  })
}
it('traces the zero potential line and handles complete cancellation', () => {
  const p = { x1: -2, x2: 2, y1: 0, y2: 0, q1: 2, q2: -2 }
  const seg = contours(p, 0)
  expect(seg.length).toBeGreaterThan(30)
  expect(seg.flat().every(([x]) => Math.abs(x) < 1e-9)).toBe(true)
  expect(contours({ ...p, x1: 2 }, 0)).toHaveLength(0)
})
it('adds 19.62 kPa for a two metre water drop at equal speed', () => {
  const p = { inlet: 5, outlet: 5, density: 1000, speed: 1, pressure: 180, rise: -2 }
  expect(flow(p).pressure).toBeCloseTo(199.62)
  expect(flow({ ...p, rise: 2 }).pressure).toBeCloseTo(160.38)
})
it('fills degenerate orbitals before pairing and preserves electron counts', () => {
  expect(filling(1, 3).early).toBe(true)
  expect(filling(1, 9).parallel).toBe(false)
  for (const l of [0, 1, 2])
    for (let mask = 0; mask < 1024; mask++) {
      const f = filling(l, mask),
        g = filling(l, f.ground)
      if (g.early || !g.parallel || f.electrons !== g.electrons) throw Error('Failed ' + mask)
    }
})
it('reproduces both dielectric constraints for partial and full insertion', () => {
  const p = { k: 4, fill: 100, volts: 12, area: 100, gap: 2, study: 2 }
  const start = dielectric(p, 0),
    isolated = dielectric(p),
    connected = dielectric(p, 1, false)
  expect(isolated.v).toBeCloseTo(3)
  expect(isolated.q).toBeCloseTo(start.q)
  expect(connected.v).toBeCloseTo(12)
  expect(connected.q).toBeCloseTo(4 * start.q)
  expect(dielectric(p, 0.5).c / start.c).toBeCloseTo(2.5)
})
it('counts the 90 degree contacts at the two SF4 sites', () => {
  expect(geometry(7).contacts).toEqual([2])
  expect(geometry(7, true).contacts).toEqual([3])
  expect([7, 8, 9].map((i) => geometry(i).electrons)).toEqual([34, 36, 18])
})
it('rejects depleted bottles and corrects for dilution after five days', () => {
  const p = { percent: 100, oxygen: 9, waste: 16, incubation: 5 }
  expect(bottle(p).bod).toBeNull()
  expect(bottle({ ...p, percent: 25 }, 4).bod).toBeNull()
  expect(bottle({ ...p, percent: 25 }).bod).toBeCloseTo(16 * (1 - 0.78 ** 5), 9)
})
it('compares signed errors of integration rules at equal resolutions', () => {
  const p = { kind: 0, height: 2, length: 3, offset: 0, mode: 0 }
  const [left, mid, right] = convergence(p)
  expect(left[0][1]).toBe(-3)
  expect(right[0][1]).toBe(3)
  expect(mid.every(([, e]) => Math.abs(e) < 1e-10)).toBe(true)
  expect(convergence({ ...p, mode: 1 })[1][0][1]).toBeCloseTo(-Math.PI)
})
