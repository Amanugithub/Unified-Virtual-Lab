import { expect, it } from 'vitest'
import { configure, hybrid, pair, transfer, discharge } from './models'
it('fills every neutral atom through Ca with expected unpaired counts', () => {
  const unpaired = [1, 0, 1, 0, 1, 2, 3, 2, 1, 0, 1, 0, 1, 2, 3, 2, 1, 0, 1, 0]
  unpaired.forEach((value, i) => {
    const { ground } = configure(i + 1)
    expect(configure(i + 1, ground)).toMatchObject({
      placed: i + 1,
      state: 'Ground state',
      unpaired: value,
    })
  })
})
it('accepts equivalent p orbitals and detects premature pairing and skipped levels', () => {
  expect(configure(6, 95).state).toBe('Ground state')
  expect(configure(6, 15 + 128 + 512).state).toBe('Ground state')
  expect(configure(6, 63).state).toBe('Check Hund')
  expect(configure(6, 15 + 16 + 128).state).toBe('Check Hund')
  expect(configure(6, 31 + 1024).state).toBe('Check Aufbau')
  expect(configure(6, 0).state).toBe('Check electron count')
})
it('uses equivalent unit directions and conserves the four orbitals', () => {
  for (const mix of [0, 1, 2]) {
    const { count, directions, pi, angle, percent } = hybrid({ mix })
    expect(pi + count).toBe(4)
    expect(angle).toBeCloseTo([180, 120, 109.47122][mix])
    expect(percent * count).toBeCloseTo(100)
    directions.forEach((a, i) =>
      directions.forEach((b, j) => {
        expect(a.reduce((s, x, k) => s + x * b[k], 0)).toBeCloseTo(i === j ? 1 : -1 / (count - 1))
      }),
    )
  }
})
it('matches the pair force to the potential gradient and the analytic minimum', () => {
  for (const kind of [0, 1, 2]) {
    const p = { kind, distance: 1.1, angle: 0 },
      r = pair(p)
    expect(pair(p, r.minimum).force).toBeCloseTo(0, 8)
    expect(pair(p, r.minimum).potential).toBeCloseTo(-r.well)
    expect(pair({ ...p, angle: 180 }).well).toBe(1)
    expect(r.force).toBeCloseTo(
      (pair(p, 1.099999).potential - pair(p, 1.100001).potential) / 0.000002,
      6,
    )
  }
})
it('counts limiting reactants separately from protons donated', () => {
  const p = { acid: 5, base: 2, progress: 100, example: 1 }
  expect(transfer(p)).toMatchObject({ acidLeft: 3, baseLeft: 0, protons: 2 })
  expect(transfer({ ...p, example: 2 })).toMatchObject({ extent: 2, protons: 0 })
})
it('balances electrons on each electrode and ignores hidden copper anodes in salt solutions', () => {
  const p = { charge: 96.485, solution: 0, anode: 0 }
  expect(discharge(p)).toMatchObject({ anodeAmount: 0.25, cathodeAmount: 0.5, anode: 'Oxygen' })
  expect(discharge({ ...p, anode: 1 })).toMatchObject({
    anodeAmount: 0.5,
    cathodeAmount: 0.5,
    active: true,
  })
  expect(discharge({ ...p, solution: 1, anode: 1 })).toMatchObject({
    cathode: 'Hydrogen',
    anode: 'Oxygen',
    active: false,
  })
  expect(discharge({ ...p, solution: 2 })).toMatchObject({ anodeAmount: 0.5, anode: 'Chlorine' })
})
