import { it, expect } from 'vitest'
import { relay, diode, rectify, transistor, discharge } from './models'
import { catalogue } from '../catalogue'
import { registry } from '../registry'
import { defaults } from '../../framework/contracts'

it('pulls in after one half-life and repeatedly interrupts a bell coil', () => {
  const p = { power: 1, volts: 6, turns: 400, gap: 1, device: 0, ms: 15 }
  expect(relay(p).pickup).toBeCloseTo(20 * Math.log(2), 9)
  expect(relay(p).lamp).toBe(true)
  expect(relay({ ...p, gap: 2 }).pickup).toBeNull()
  expect(relay({ ...p, device: 1 }).current).toBe(0)
  expect(relay({ ...p, device: 1 }, 100).strikes).toBe(3)
  expect(relay({ ...p, power: 0 }).lamp).toBe(false)
})
it('respects diode polarity, sensor compliance and shunt current balance', () => {
  const p = { mode: 0, volts: 5, color: 0, ohms: 310, reverse: 0, light: 100, load: 1000, limit: 3 }
  expect(diode(p).current).toBeCloseTo(10, 9)
  expect(diode({ ...p, reverse: 1 }).current).toBe(0)
  expect(diode({ ...p, mode: 1, ohms: 4000 }).output).toBe(5)
  const z = diode({ ...p, mode: 2 })
  expect(z.current + 3).toBeCloseTo(2000 / 310, 9)
  expect(diode({ ...p, mode: 2, volts: 1 }).current).toBeCloseTo(0, 9)
})
it('matches ideal half and full wave integrals within sampling error and checks RC decay', () => {
  const p = { peak: 10, hz: 50, cap: 0, drop: 0, bridge: 0, load: 1000 }
  expect(rectify(p).mean).toBeCloseTo(10 / Math.PI, 3)
  const full = rectify({ ...p, bridge: 1 })
  expect(full.mean).toBeCloseTo(20 / Math.PI, 3)
  expect(full.sample(0.75).output).toBeCloseTo(10, 9)
  const smooth = rectify({ ...p, bridge: 1, cap: 100, drop: 0.7 })
  expect(smooth.sample(0.25).output).toBeCloseTo(8.6, 9)
  // Input remains below the stored voltage from 0.4 to 0.5 cycles (2 ms).
  expect(smooth.sample(0.4).charging).toBe(false)
  expect(smooth.sample(0.5).output).toBeCloseTo(
    smooth.sample(0.4).output * Math.exp(-0.002 / 0.1),
    9,
  )
  for (const fault of [1, 2]) {
    const broken = rectify({ ...p, bridge: 1, fault })
    expect(broken.frequency).toBe(50)
    expect(broken.mean).toBeCloseTo(10 / Math.PI, 3)
    expect(broken.sample(fault === 1 ? 0.25 : 0.75).output).toBe(0)
  }
  expect(smooth.ripple).toBeLessThan(full.ripple)
  expect(smooth.sample(0).output).toBeCloseTo(smooth.sample(2).output, 9)
})
it('conserves emitter current and clips at both supply limits', () => {
  const p = { bias: 20, swing: 0, beta: 100, supply: 6, resistance: 1, phase: 0, pnp: 0 }
  expect(transistor(p).emitter).toBeCloseTo(2.02, 9)
  expect(transistor({ ...p, pnp: 1 }).vce).toBe(-4)
  expect(transistor({ ...p, bias: 100 }).vce).toBeCloseTo(0.2, 9)
  expect(transistor({ ...p, swing: 30 }, 270).state).toBe('Cutoff')
})
it('integrates voltage over delivered charge and accounts for finite fuel per cell', () => {
  const p = { kind: 0, cells: 2, capacity: 2, amps: 1, hours: 2, hydrogen: 20 }
  expect(discharge(p).energy).toBeCloseTo(4 * (1.55 - 0.16 - 0.275), 9)
  expect(discharge(p, 9).power).toBe(0)
  const fuel = discharge({ ...p, kind: 2 })
  expect(fuel.runtime).toBeCloseTo((0.04 * 96485) / 3600, 9)
  expect(fuel.consumed).toBeCloseTo(20, 9)
})
it.each(catalogue.slice(90, 95))(
  '$title has finite readings across control limits',
  async ({ id }) => {
    const { default: d } = await registry[id]!()
    for (const edge of ['min', 'max'] as const) {
      for (const p of [
        Object.fromEntries(d.fields.map((f) => [f.key, f[edge]])),
        ...d.fields.map((f) => ({ ...defaults(d), [f.key]: f[edge] })),
      ])
        expect(Object.values(d.view(p, 0).readings).join(' ')).not.toMatch(/NaN|Infinity|undefined/)
    }
  },
)
