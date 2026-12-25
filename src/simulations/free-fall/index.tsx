import { TrialSet } from '../TrialSet'
import { Formula } from '../../framework/Math'
import { Chart, type Point } from '../../framework/Chart'
import { fmt, type Inputs, type Definition, type Row } from '../../framework/contracts'
import { trajectory } from './model'
const flight = (p: Inputs) => trajectory(p.height, p.velocity, p.gravity)
const drop = (height: number) => ({ height, velocity: 0, gravity: 9.8 })
function ideal(rows: Row[]) {
  return rows.filter(
    (r) =>
      r.inputs.velocity === 0 && r.inputs.gravity === 9.8 && r.time === flight(r.inputs).duration,
  )
}
function analysis(rows: Row[]) {
  const points = ideal(rows)
    .map((r): Point => [r.time ** 2, r.inputs.height])
    .sort((a, b) => a[0] - b[0])
  const first = points[0],
    last = points.at(-1)
  if (!last || last[0] === first[0])
    return (
      <p>
        Record two drops from different heights at ground contact, starting from rest with{' '}
        <Formula tex="g=9.8\,\mathrm{m/s^2}" />.
      </p>
    )
  const slope = (last[1] - first[1]) / (last[0] - first[0])
  return (
    <div className="analysis">
      <Chart
        title="Release height (m)"
        xLabel="Fall time squared (s²)"
        x={[0, last[0] * 1.1]}
        y={[0, last[1] * 1.1]}
        lines={[{ points, dots: true }]}
      />
      <p>
        Ideal drops at impact · Slope between the lowest and highest releases is {fmt(slope)}{' '}
        <Formula tex="\mathrm{m/s^2}" />. Estimated g{' '}
        <Formula tex={String.raw`=2\times\text{slope}=${fmt(2 * slope)}\,\mathrm{m/s^2}`} />.
      </p>
    </div>
  )
}
const def: Definition = {
  id: 'SIM-PH-03',
  activity: 'ACT-01',
  version: '1.1',
  source: 'Physics 11 · Unit 3, §3.4 · Activity 3.5',
  notes:
    'Upward is positive. For constant downward gravity g, y = y₀ + v₀t − gt²/2 and v = v₀ − gt. No air resistance. Motion stops at first ground contact. The scene scales to the peak height.',
  fields: [
    { key: 'height', label: 'Release height (m)', initial: 19.6, min: 0.1, max: 100, step: 0.1 },
    { key: 'velocity', label: 'Initial velocity (m/s)', initial: 0, min: -20, max: 20, step: 0.1 },
    { key: 'gravity', label: 'Gravity (m/s²)', initial: 9.8, min: 1, max: 25, step: 0.1 },
  ],
  presets: [
    { label: '4.9 m drop', apply: () => drop(4.9) },
    { label: '19.6 m drop', apply: () => drop(19.6) },
    { label: 'Upward launch', apply: () => ({ ...drop(4.9), velocity: 9.8 }) },
  ],
  clock: { duration: (p) => flight(p).duration, step: 0.1 },
  view(p, t) {
    const { peak, sample, duration } = flight(p)
    const { y, v } = sample(t)
    const curve = Array.from({ length: 101 }, (_, i) => sample((duration * i) / 100))
    const series = (key: 'y' | 'v') => curve.map((s) => [s.t, s[key]] as Point)
    return {
      challenge: {
        goal: 'Catch the ball above its release height while it falls.',
        hint: 'Launch upward and pause just after the peak.',
        why: 'Gravity has reversed the velocity while displacement is still positive.',
        met: y > p.height && v < 0,
      },
      scene: (
        <>
          <div className="drop-scene" role="img" aria-label={'Ball at ' + fmt(y) + ' metres'}>
            <div className="drop-track" data-impact={t >= duration}>
              <i
                className="ball-shadow"
                style={{
                  opacity: 0.12 + 0.4 * (1 - y / peak),
                  transform: 'scale(' + (1 - (0.56 * y) / peak) + ')',
                }}
              />
              {Array.from({ length: 6 }, (_, i) => {
                const previous = t - ((i + 1) * duration) / 30
                return previous >= 0 ? (
                  <i
                    key={i}
                    className="fall-trail"
                    style={{
                      bottom: (100 * sample(previous).y) / peak + '%',
                      opacity: (6 - i) * 0.115,
                      transform: 'scale(' + (1 - i * 0.12) + ')',
                    }}
                  />
                ) : null
              })}
              <span style={{ bottom: (y / peak) * 100 + '%' }} />
            </div>
            <div className="scale-labels">
              <span>{fmt(peak)} m</span>
              <span>0 m</span>
            </div>
            <strong>
              {t === duration
                ? 'Ground contact'
                : fmt(y) +
                  ' m · ' +
                  (Math.abs(v) < 1e-10
                    ? t === 0
                      ? 'At rest'
                      : 'At the peak'
                    : v > 0
                      ? 'Rising'
                      : 'Falling')}
            </strong>
          </div>
          <div className="plots">
            <Chart
              apply={['Jump to time', (seek) => ({ seek })]}
              title="Position (m)"
              xLabel="Time (s)"
              x={[0, duration]}
              y={[0, peak]}
              lines={[{ points: series('y') }]}
              cursor
              marker={[t, y]}
            />
            <Chart
              apply={['Jump to time', (seek) => ({ seek })]}
              title="Velocity (m/s)"
              xLabel="Time (s)"
              x={[0, duration]}
              y={[sample(duration).v, Math.max(0, p.velocity)]}
              lines={[{ points: series('v'), color: '#40559a' }]}
              cursor
              marker={[t, v]}
            />
          </div>
          <TrialSet
            title="Compare gravity at three locations"
            question="Release from the current height with zero initial velocity. Where does the fall last longest? Use rounded gravity values in m/s²."
            trials={[
              ['Moon · 1.6', { gravity: 1.6, velocity: 0 }],
              ['Mars · 3.7', { gravity: 3.7, velocity: 0 }],
              ['Earth · 9.8', { gravity: 9.8, velocity: 0 }],
            ]}
            read={(values) => fmt(flight({ ...p, ...values }).duration) + ' s to impact'}
          />
        </>
      ),
      readings: {
        'Elapsed (s)': fmt(t),
        'Position (m)': fmt(y),
        'Velocity (m/s)': fmt(v),
        'Acceleration (m/s²)': fmt(-p.gravity),
      },
    }
  },
  analysis,
  guide: {
    title: 'Compare two drops',
    predict: 'What happens to the fall time if you quadruple the height?',
    steps: [
      'Choose 4.9 m drop. Play to ground contact and record the observation.',
      'Choose 19.6 m drop. Play to ground contact and record again.',
      'Compare the height versus time squared plot below. Use twice its slope to estimate gravity.',
    ],
    conclude: 'How did fall time change? Why does negative velocity reduce height?',
    targets: [4.9, 19.6].map((height) => ({
      label: height + ' m at impact',
      accepts: ({ inputs, time }) =>
        inputs.height === height &&
        inputs.velocity === 0 &&
        inputs.gravity === 9.8 &&
        time === flight(inputs).duration,
      summary: (row) => fmt(row.time) + ' s',
    })),
  },
}
export default def
