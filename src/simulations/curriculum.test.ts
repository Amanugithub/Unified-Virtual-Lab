import { it, expect } from 'vitest'
import { network, type Board } from './investigations/network'
import { orbit } from './investigations/mechanics'
import { assay, dimer } from './investigations/chemistry'
import { mix, exchange } from './calorimetry/model'
import { gas } from './gas/model'
import { lines, transition } from './spectra/model'
import { solve } from './linear/model'
function connect(edges: number[][], probes: Board['probes'] = [3, 4], v = 12) {
  return network({ branches: edges.map(([a, b, ohms]) => ({ a, b, ohms })), probes }, v)
}
it('measures a signed probe voltage and conserved currents across ideal wires', () => {
  const series = [
    [3, 4, 2],
    [4, 5, 4],
  ]
  expect(connect(series)!.probe).toBeCloseTo(4, 10)
  expect(connect(series, [4, 3])!.probe).toBeCloseTo(-4, 10)
  const parallel = connect([
    [3, 0, 0],
    [0, 5, 2],
    [3, 4, 4],
    [4, 5, 0],
  ])!
  expect(parallel.current).toBeCloseTo(9, 10)
  expect(parallel.amps).toEqual([null, 6, 3, null])
  expect(connect(series, [3, 5], 0)!.resistance).toBeCloseTo(6, 10)
})
it('prevents shorted measurements and isolates floating networks', () => {
  expect(
    connect([
      [3, 4, 0],
      [5, 4, 0],
    ]),
  ).toBeNull()
  expect(
    connect([
      [3, 1, 4],
      [6, 7, 3],
    ]),
  ).toMatchObject({ current: 0, resistance: null, probe: null })
})
it('balances a bridge and conserves power when it is unbalanced', () => {
  const edges = [
    [3, 1, 4],
    [1, 5, 4],
    [3, 7, 4],
    [7, 5, 4],
    [1, 7, 6],
  ]
  expect(connect(edges)!.amps.at(-1)).toBeCloseTo(0, 12)
  edges[3][2] = 8
  const r = connect(edges, [1, 7])!
  expect(r.probe!).toBeLessThan(0)
  expect(r.amps.reduce<number>((w, i, j) => w + i! ** 2 * edges[j][2], 0)).toBeCloseTo(
    12 * r.current,
    10,
  )
})
it('preserves mass and satisfies the updated equilibrium law', () => {
  for (const settings of [
    [1, 300, 0],
    [0.5, 300, 0],
    [1, 360, 0],
    [4, 250, 3],
  ] as const) {
    const [v, t, d] = settings,
      r = dimer(v, t, d)
    expect(r.free + 2 * r.paired).toBeCloseTo((3 + d) / v, 10)
    expect(r.paired / r.free ** 2).toBeCloseTo(r.k, 10)
  }
  expect(dimer(0.5, 300, 0).direction).toBe('Toward dimer')
  expect(dimer(1, 360, 0).direction).toBe('Toward monomer')
  expect(dimer(1, 300, 1).direction).toBe('Toward dimer')
})
it('checks both titration volume and calculated concentration', () => {
  expect(assay(0, 12.85, 0.128)).toMatchObject({ close: true, correct: true })
  expect(assay(0, 14, 0.14).close).toBe(false)
  expect(assay(1, 7.45, 0.12).correct).toBe(false)
  expect(assay(2, 16.3, 0.163).ph).toBeCloseTo(7, 10)
})
it('conserves heat throughout a partial exchange with iron', () => {
  const p = { cold: 20, hot: 200, material: 3, sample: 0.05, water: 0.4 }
  expect(mix(p).capacity).toBeCloseTo(448, 10)
  const m = exchange(p, 0.42)
  expect(0.05 * 448 * (200 - m.solid)).toBeCloseTo(0.4 * 4186 * (m.water - 20), 9)
  expect(exchange(p, 1).solid).toBeCloseTo(mix(p).final, 10)
})
it('compares orbital periods and speed at equal time offsets', () => {
  const mars = orbit({ a: 1.523, e: 0.093, phase: 0 })
  expect(mars.period).toBeCloseTo(1.88, 2)
  expect(mars.at(180).speed).toBeLessThan(mars.speed)
  expect(mars.at(180).r * mars.at(180).speed).toBeCloseTo(mars.r * mars.speed, 10)
})
it('heats a sealed rigid gas without moving the piston', () => {
  const r = gas({ volume: 0.024942, temperature: 600, mode: 2 })
  expect(r.actual).toBe(0.024942)
  expect(r.pressure).toBeCloseTo(200, 10)
})
it('reverses spectral lines without changing wavelength', () => {
  for (const i of [1, 2, 3, 4])
    for (const l of lines(i)) {
      expect(l.wavelength).toBe(transition(i, l.upper).wavelength)
    }
  expect(lines(2)[0].wavelength).toBeCloseTo(657, -1)
})
it('solves lower bounds, a third limit, minimum edges and unbounded descent', () => {
  const p = {
    a: 1,
    b: 2,
    c: 4,
    d: 2,
    e: 1,
    f: 4,
    u: 2,
    v: 3,
    firstSign: 1,
    secondSign: 1,
    minimize: 1,
  }
  expect(solve(p).best).toBeCloseTo(20 / 3, 10)
  expect(solve({ ...p, g: 1, h: 0, k: 2, third: 2 }).best).toBeCloseTo(7, 10)
  expect(solve({ ...p, u: 1, v: 2 }).status).toBe('Optimal edge')
  expect(solve({ ...p, u: -1 }).status).toBe('Unbounded objective')
})
