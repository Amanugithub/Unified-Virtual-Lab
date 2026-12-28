import { gasShift } from './GasShift'
import { Formula } from '../../framework/Math'
import { Chart, type Point } from '../../framework/Chart'
import { fmt, type Definition, type Row } from '../../framework/contracts'
import { duration, reaction } from './model'

function stage({ inputs, time, events = [] }: Row) {
  if (inputs.a !== 1 || inputs.b !== 2) return
  if (!events.length) return 'Initial balance'
  const [event] = events
  if (events.length !== 1 || event.kind !== 'dose' || event.value !== 1) return
  if (time === event.time) return 'Immediate response'
  const { B, limit } = reaction(inputs, events).at(time)
  if (Math.abs(B - limit) <= 0.001) return 'New equilibrium'
}
function Particles({ a, b }: { a: number; b: number }) {
  const count = a + b === 0 ? 0 : Math.round((36 * a) / (a + b))
  return (
    <svg
      className="plane"
      viewBox="0 0 434 98"
      role="img"
      aria-label={
        'Schematic proportions. Circles A: ' + fmt(a) + ' mol/L. Squares B: ' + fmt(b) + ' mol/L.'
      }
    >
      <rect width="434" height="98" rx="16" fill="var(--night-inset, #edf6f2)" />
      {a + b > 0 &&
        Array.from({ length: 36 }, (_, i) => {
          const x = 18 + (i % 12) * 36 + 3 * Math.sin(i * 9),
            y = 19 + Math.floor(i / 12) * 30 + 3 * Math.cos(i * 4)
          return (i * 13) % 36 < count ? (
            <circle key={i} cx={x} cy={y} r="8" fill="#197660" />
          ) : (
            <rect key={i} x={x - 7} y={y - 7} width="14" height="14" fill="#6950a4" rx="3" />
          )
        })}
    </svg>
  )
}
export default {
  custom: gasShift,
  id: 'SIM-CH-18',
  activity: 'ACT-14',
  version: '1',
  source: 'Chemistry 11 Unit 5 · Activities 5.2–5.3 and equilibrium shifts',
  notes:
    'Illustrative A ⇌ B at fixed temperature and volume. All rate constants are synthetic. The two rates are kf[A] and kr[B]. The limit for B is two thirds of the total. Particles show approximate proportions. Curves show the calculated path through five seconds after the last change. Each intervention pauses time. Reset clears the active timeline.',
  fields: [
    { key: 'a', label: 'Initial A (mol/L)', min: 0, max: 5, initial: 1, step: 0.1 },
    { key: 'b', label: 'Initial B (mol/L)', min: 0, max: 5, initial: 2, step: 0.1 },
  ],
  presets: [],
  clock: {
    duration,
    step: 0.1,
    actions: [
      { label: 'Add 1 mol/L A', kind: 'dose', value: 1 },
      { label: 'Add 0.5 mol/L A', kind: 'dose', value: 0.5 },
      { label: 'Rates ×2', kind: 'scale', value: 2 },
      { label: 'Rates ×1', kind: 'scale', value: 1 },
    ],
  },
  view(p, time, _, events = []) {
    const model = reaction(p, events),
      s = model.at(time),
      end = duration(p, events)
    const trace = model.trace(end)
    const values = (key: 'A' | 'B' | 'forward' | 'reverse') =>
      trace.map((q): Point => [q.t, q[key]])
    const marks = events.map((e) => e.time)
    const past = events.filter((e) => e.time <= time)
    const log = past
      .map(
        (e) =>
          fmt(e.time) +
          ' s · ' +
          (e.kind === 'dose' ? '+' + e.value + ' mol/L A' : 'rates ×' + e.value),
      )
      .join(' / ')
    const stable = Math.abs(s.B - s.limit) <= 0.001
    const constants = 2 * s.factor + ' and ' + s.factor + ' s⁻¹'
    return {
      challenge: {
        goal: 'Make the reverse reaction faster than the forward reaction.',
        hint: 'Start with a large concentration of B and inspect the rates.',
        why: 'B is being consumed faster than it forms.',
        met: s.reverse > s.forward + 1e-8,
      },
      scene: (
        <>
          <div className="math-view">
            <strong>
              <Formula tex="\ce{A <=> B}" /> ·{' '}
              {stable ? 'Within equilibrium tolerance' : 'Approaching equilibrium'}
            </strong>
            <p>
              Synthetic constants · forward {2 * s.factor} <Formula tex="\mathrm{s^{-1}}" /> ·
              reverse {s.factor} <Formula tex="\mathrm{s^{-1}}" />
            </p>
            <Particles a={s.A} b={s.B} />
            <small>Circles A · squares B · schematic proportions</small>
          </div>
          <div className="plots">
            <Chart
              apply={['Jump to time', (seek) => ({ seek })]}
              title="Concentrations (mol/L)"
              xLabel="Time (s)"
              x={[0, end]}
              y={[0, Math.max(1, trace[trace.length - 1].total)]}
              lines={[
                { name: 'A', points: values('A') },
                { name: 'B', points: values('B'), dash: '6 4', color: '#6950a4' },
              ]}
              marker={[time, s.B]}
              marks={marks}
              cursor
            />
            <Chart
              apply={['Jump to time', (seek) => ({ seek })]}
              title="Rates (mol/L/s)"
              xLabel="Time (s)"
              x={[0, end]}
              y={[0, trace.reduce((m, q) => Math.max(m, q.forward, q.reverse), 1) * 1.1]}
              lines={[
                { name: 'Forward', points: values('forward') },
                { name: 'Reverse', points: values('reverse'), dash: '6 4', color: '#6950a4' },
              ]}
              marker={[time, s.reverse]}
              marks={marks}
              cursor
            />
          </div>
        </>
      ),
      readings: {
        'A (mol/L)': fmt(s.A),
        'B (mol/L)': fmt(s.B),
        'Total (mol/L)': fmt(s.total),
        'Forward (mol/L/s)': fmt(s.forward),
        'Reverse (mol/L/s)': fmt(s.reverse),
        'Net B (mol/L/s)': fmt(s.net),
        'B limit (mol/L)': fmt(s.limit),
      },
      extraCells: { 'Time (s)': fmt(time), 'Synthetic kf, kr': constants, Changes: log || 'None' },
    }
  },
  analysis(rows) {
    const final = rows.find((row) => stage(row) === 'New equilibrium')
    if (!final) return null
    const dose = { time: 0, kind: 'dose', value: 1 }
    const normal = reaction(final.inputs, [dose]).at(1)
    const faster = reaction(final.inputs, [dose, { time: 0, kind: 'scale', value: 2 }]).at(1)
    return (
      <div className="quotient">
        <strong>Model comparison · one second after adding 1 mol/L A</strong>
        <p>
          At the original rates B reaches {fmt(normal.B)} mol/L. With both rates doubled it reaches{' '}
          {fmt(faster.B)} mol/L. Both approach {fmt(normal.limit)} mol/L.
        </p>
      </div>
    )
  },
  guide: {
    title: 'Equal rates, unequal amounts',
    predict: 'What happens to the rates immediately after adding A?',
    steps: [
      'Reset and record the initial balance.',
      'Add 1 mol/L A once. Record immediately while playback is paused.',
      'Play until B is within 0.001 mol/L of its limit. Record again.',
      'Reset, add the same dose and select Rates ×2. Compare B at 1 s and its limit with the original run.',
    ],
    conclude:
      'Why can concentrations differ at balance? Which change affects the final composition and which only affects how fast it is reached?',
    targets: ['Initial balance', 'Immediate response', 'New equilibrium'].map((label) => ({
      label,
      accepts: (row) => stage(row) === label,
      summary: (r) => 'B = ' + r.cells['B (mol/L)'] + ' mol/L',
    })),
  },
} satisfies Definition
