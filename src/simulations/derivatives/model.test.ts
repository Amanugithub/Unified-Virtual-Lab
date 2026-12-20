import { it, expect } from 'vitest'
import { parseFunction, sampleFunction } from '../functions/expression'
import { measure, curves, approachRows } from './model'
import { fit, ticks } from './viewport'
import lab from './index'

it('differentiates each preset independently of the secant', () => {
  const expected = [2, 1, 0, Math.cos(1), -Math.sin(1), Math.E, 1, 0.5, -1, 2, 0, 0.5]
  expect(curves.length).toBe(expected.length)
  expected.forEach((slope, curve) => {
    for (const h of [-0.2, 0.0001]) {
      const m = measure({ a: 1, h, curve })
      expect(m.tangent).toBeCloseTo(slope, 12)
      expect(m.secant).toBeCloseTo((m.fn.at(1 + h) - m.fn.at(1)) / h, 10)
    }
  })
})
it.each([
  ['sin(2x)+x^3', -1, 2 * Math.cos(2) + 3],
  ['x^x', 2, 4 * (1 + Math.log(2))],
  ['(x+2)/(x-1)', 2, -3],
  ['e^(-x)', 0, -1],
  ['cos(x)*exp(x)', 1, Math.E * (Math.cos(1) - Math.sin(1))],
  ['sqrt(4x)', 4, 0.5],
  ['ln(x^2)', -2, -1],
  ['abs(x)', -1, -1],
  ['tan(x)', Math.PI / 4, 2],
  ['floor(x)+ceil(x)', 0.5, 0],
  ['asin(x)-acos(x)', 0, 2],
  ['log(x)', 10, 1 / (10 * Math.LN10)],
  ['(x-2)^0', 2, 0],
] as const)('applies the differentiation rules for %s', (source, a, result) => {
  expect(parseFunction(source).derivative(a)).toBeCloseTo(result, 11)
})
it('distinguishes unavailable tangents from undefined sample points', () => {
  const inputs = { a: 0, h: 0.1, curve: 0 }
  for (const rule of ['sqrt(x)', 'floor(x)', 'abs(x)']) {
    const view = lab.custom!.view(inputs, rule)
    expect(view.recordIssue).toBeUndefined()
    expect(view.readings['Tangent slope']).toEqual('Undefined')
  }
  for (const source of ['1/x', 'ln(x)', '1/(x-0.1)', 'sqrt(-1)', 'exp(100x+100)']) {
    expect(lab.custom!.view(inputs, source).recordIssue).toBeTruthy()
  }
  const rows = approachRows(measure({ ...inputs, curve: 1 }))
  for (const row of rows) expect([row.left, row.right]).toEqual([-1, 1])
})
it('fits the origin and the two points on desktop and mobile with uniform scales', () => {
  for (const aspect of [0.8, 1, 1.65]) {
    for (const [curve] of curves.entries()) {
      for (const h of [-10, -0.1, 0.0001, 0.5, 10]) {
        const m = measure({ a: 1, h, curve })
        const { cx, cy, span } = fit(m, aspect)
        for (const x of [0, m.a, m.b]) expect(Math.abs(x - cx)).toBeLessThan((span * aspect) / 2)
        for (const y of [0, m.ya, m.yb].filter(Number.isFinite))
          expect(Math.abs(y - cy)).toBeLessThan(span / 2)
        expect(ticks(cy - span / 2, cy + span / 2, 320).length).toBeGreaterThan(1)
      }
    }
  }
})
it('keeps gaps separate after panning and zooming', () => {
  const pieces = sampleFunction(parseFunction('1/(x-3)').at, 2, 4, -50, 50)
  expect(pieces.length).toBeGreaterThan(1)
  for (const piece of pieces) expect(piece[0][0] < 3 && piece.at(-1)![0] > 3).toBe(false)
})
