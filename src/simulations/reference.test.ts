import { describe, expect, it } from 'vitest'
import { trajectory } from './free-fall/model'
import { slopes } from './derivatives/model'
import { solution, indicators } from './ph/model'
import { catalogue } from './catalogue'
import { registry } from './registry'
import { checkDefinition, defaults, validate } from '../framework/contracts'

describe('ACT-01', () => {
  it.each([
    [4.9, 1],
    [19.6, 2],
    [44.1, 3],
    [78.4, 4],
  ])('clamps a %d m drop at impact', (height, expected) => {
    const path = trajectory(height, 0, 9.8)
    expect(path.duration).toBeCloseTo(expected, 10)
    const hit = path.sample(10)
    expect(hit.y).toBe(0)
    expect(hit.v).toBeCloseTo(-9.8 * expected, 10)
  })
  it('never reports a negative height one floating-point step before contact', () => {
    const path = trajectory(0.1, 18, 9.8)
    expect(path.sample(path.duration * (1 - Number.EPSILON / 2)).y).toBeGreaterThanOrEqual(0)
  })
  it('changes direction at the apex and respects signed initial velocity', () => {
    const path = trajectory(4.9, 9.8, 9.8)
    expect(path.sample(1)).toEqual({ t: 1, y: 9.8, v: 0 })
    expect(path.sample(0.9).v).toBeGreaterThan(0)
    expect(path.sample(1.1).v).toBeLessThan(0)
    expect(trajectory(10, -5, 10).duration).toBeCloseTo(1, 10)
  })
  it('gives the same position at a shared timestamp across frame rates', () => {
    const path = trajectory(19.6, 0, 9.8)
    for (const hz of [30, 60]) {
      for (let i = 0; i <= hz; i++)
        expect(path.sample(i / hz).y).toBeCloseTo(19.6 - 4.9 * (i / hz) ** 2, 10)
    }
    expect(() => trajectory(4, 0, 0)).toThrow()
  })
})
describe('ACT-02', () => {
  it('approaches the tangent from both sides', () => {
    for (const h of [-0.1, 0.1]) {
      const result = slopes(false, 1, h)
      expect(result.secant).toBeCloseTo(((1 + h) ** 2 - 1) / h, 10)
      expect(result.tangent).toBe(2)
      expect(result.normal).toBe(-0.5)
    }
    expect(slopes(false, 0, 0.1).normal).toBe('vertical')
    expect(() => slopes(false, 1, 0)).toThrow()
  })
  it('distinguishes a steep finite normal from a vertical one', async () => {
    const { default: lab } = await import('./derivatives')
    const output = lab.view({ curve: 0, a: 1e-310, h: 0.1 }, 0)
    expect(output.readings['Normal slope']).toBe('−1 / (2e-310)')
  })
  it('leaves both lines undefined at the corner', () => {
    for (const h of [-1, 1])
      expect(slopes(true, 0, h)).toMatchObject({ secant: h, tangent: null, normal: null })
  })
})
describe('ACT-03', () => {
  it('checks neutral water and acid/base classification without display rounding', () => {
    expect(solution(1e-7, 25)).toMatchObject({ kind: 'Neutral', ph: 7 })
    const warm = solution(Math.sqrt(2.5e-14), 37)
    expect(warm.ph).toBeCloseTo(6.80103, 5)
    expect(warm.kind).toBe('Neutral')
    expect(warm.bands).toHaveLength(0)
    expect(solution(1e-7, 37).kind).toBe('Basic')
    expect(solution(1.000001e-7, 25).kind).toBe('Acidic')
    expect(solution(1e-4, 25).poh).toBeCloseTo(10, 10)
    expect(() => solution(1e-7, 30)).toThrow()
    for (const h of [0, -1, Infinity, NaN]) expect(() => solution(h, 25)).toThrow()
  })
  it('classifies overlapping intervals and includes the endpoints', () => {
    const bands = solution(1e-4, 25).bands
    expect(bands).toHaveLength(6)
    expect(bands.filter((b) => b.result === 'Transition').map((b) => b.name)).toEqual([
      'Methyl orange',
      'Bromcresol green',
    ])
    for (const [i, [, lo, hi]] of indicators.entries()) {
      for (const edge of [lo, hi])
        expect(solution(10 ** -edge, 25).bands[i].result).toBe('Transition')
    }
  })
})
it('links each live module to its catalogue entry with valid defaults and presets', async () => {
  for (const [id, load] of Object.entries(registry)) {
    const lab = catalogue.find((entry) => entry.id === id)!
    const { default: def } = await load!()
    checkDefinition(def, id, lab.activity)
    const initial = defaults(def)
    for (const p of [initial, ...def.presets.map((preset) => preset.apply(initial))]) {
      for (const field of def.fields) expect(validate(field, String(p[field.key]))).toBeUndefined()
      expect(Object.keys(def.view(p, 0).readings).length).toBeGreaterThan(0)
    }
    expect(() =>
      checkDefinition(
        { ...def, fields: [{ ...def.fields[0], initial: Infinity }] },
        id,
        lab.activity,
      ),
    ).toThrow(id)
    expect(() => checkDefinition({ ...def, activity: 'ACT-99' }, id, lab.activity)).toThrow(id)
  }
})
