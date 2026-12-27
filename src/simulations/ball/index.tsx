import { Diagram } from '../../framework/Diagram'
import { TrialSet } from '../TrialSet'
import { Handle } from '../../framework/Handle'
import { fmt, type Definition, type Row } from '../../framework/contracts'
import { Chart, type Point } from '../../framework/Chart'
import { flight, high, low, horizontal } from './model'
import { Field, Components } from './Field'
import './ball.css'

const launches = [
  { label: 'High arc', settings: high },
  { label: 'Low arc', settings: low },
]
const targets = launches.map(({ label, settings }) => ({
  label: label + ' at landing',
  accepts: ({ inputs, time }: Row) =>
    Object.entries(settings).every(([key, v]) => inputs[key] === v) &&
    time === flight(inputs).duration,
  summary: ({ cells, time }: Row) => fmt(time) + ' s · ' + cells['Range (m)'] + ' m',
}))

function comparison(rows: Row[]) {
  const paths = targets
    .map((target) => rows.find(target.accepts))
    .map((row) => row && flight(row.inputs))
  const [a, b] = paths
  if (!a || !b) return null
  const curve = (path: typeof a) =>
    Array.from({ length: 81 }, (_, i): Point => {
      const s = path.sample((i * path.duration) / 80)
      return [s.x, s.y]
    })
  return (
    <div className="analysis">
      <Chart
        title="Height (m) · recorded flights"
        xLabel="Distance (m)"
        x={[0, a.range]}
        y={[0, a.peak]}
        tall
        lines={[
          { name: 'High arc', points: curve(a) },
          { name: 'Low arc', points: curve(b), color: '#6550a1', dash: '7 4' },
        ]}
      />
      <div>
        <strong>Same distance, different flights</strong>
        <p>
          Solid · high arc reached {fmt(a.peak)} m in height and landed after {fmt(a.duration)} s.
        </p>
        <p>
          Dashed · low arc reached {fmt(b.peak)} m and landed after {fmt(b.duration)} s.
        </p>
        <p>
          Horizontal distance is horizontal speed multiplied by time. Both travelled {fmt(a.range)}{' '}
          m.
        </p>
      </div>
    </div>
  )
}

export default {
  id: 'SIM-PH12-04',
  activity: 'ACT-09',
  version: '1',
  source: 'Physics 12 · §2.1 · Activity 2.1 and Example 2.4',
  notes:
    'The ball is a point moving without air resistance. Angles are measured above the horizontal. Up is positive. Gravity acts downward. Height is measured from the ground, displacement from the start. The ruler rescales with the flight. The two arc presets use the example’s rounded velocity components in opposite orders. Motion ends at first ground contact.',
  fields: [
    {
      key: 'height',
      label: 'Initial height (m)',
      initial: high.height,
      min: 0,
      max: 20,
      step: 0.1,
    },
    { key: 'speed', label: 'Initial speed (m/s)', initial: high.speed, min: 1, max: 40, step: 0.1 },
    {
      key: 'angle',
      displayNumber: (v) => (v === high.angle || v === low.angle ? fmt(v) : String(v)),
      label: 'Angle (°)',
      initial: high.angle,
      min: 0,
      max: 90,
      step: 0.1,
    },
    { key: 'gravity', label: 'Gravity (m/s²)', initial: high.gravity, min: 1, max: 25, step: 0.1 },
  ],
  presets: [
    ...launches.map(({ label, settings }) => ({ label, apply: () => settings })),
    { label: 'Horizontal from 5 m', apply: () => horizontal },
  ],
  clock: { duration: (p) => flight(p).duration, step: 0.1 },
  view(p, t) {
    const path = flight(p)
    const s = path.sample(t)
    return {
      challenge: {
        goal: 'Land between 20 and 21 metres from launch.',
        hint: 'Change speed or angle and run to ground contact.',
        why: 'This flight meets the distance target. Can a second angle do it too?',
        met: t === path.duration && path.range >= 20 && path.range <= 21,
      },
      scene: (
        <>
          <details>
            <summary>Aim by dragging the velocity tip</summary>
            <Diagram
              className="plane"
              viewBox="0 0 350 170"
              role="img"
              aria-label="Launch direction and speed"
            >
              {[35, 70, 105, 140].map((r) => (
                <path
                  key={r}
                  d={`M25 ${150 - r}a${r} ${r} 0 0 1 ${r} ${r}`}
                  fill="none"
                  stroke="#93b9b3"
                />
              ))}
              <path
                d={`M25 150l${path.vx * 3.5} ${-path.sample(0).vy * 3.5}`}
                stroke="#176757"
                strokeWidth="4"
              />
              <Handle
                x={25 + path.vx * 3.5}
                y={150 - path.sample(0).vy * 3.5}
                label="Velocity"
                move={(x, y) => {
                  const a = Math.max(0, x - 25),
                    b = Math.max(0, 150 - y)
                  return {
                    angle: (Math.atan2(b, a) * 180) / Math.PI,
                    speed: Math.hypot(a, b) / 3.5,
                  }
                }}
              />
              <text x="185" y="72">
                {fmt(p.speed)} m/s
              </text>
              <text x="185" y="99">
                {fmt(p.angle)} degrees
              </text>
            </Diagram>
          </details>
          <Field path={path} s={s} />
          <Components path={path} s={s} />
          {!path.duration && (
            <p className="ground-note">
              The ball starts on the ground. Raise the height or angle to start a flight.
            </p>
          )}
          <TrialSet
            title="Test complementary launch angles"
            question="Compare the ranges at your current speed and height. Repeat from an elevated launch. Does the same pair still land together?"
            trials={[30, 45, 60].map((angle) => [angle + '° launch', { angle }])}
            read={(values) => {
              const shot = flight({ ...p, ...values })
              return fmt(shot.range) + ' m · ' + fmt(shot.duration) + ' s'
            }}
          />
        </>
      ),
      readings: {
        'Horizontal (m)': fmt(s.x),
        'Height (m)': fmt(s.y),
        'Vertical change (m)': fmt(s.dy),
        'Flight time (s)': fmt(path.duration),
        'Peak height (m)': fmt(path.peak),
        'Range (m)': fmt(path.range),
      },
      extraCells: {
        'Elapsed (s)': fmt(s.t),
        'Initial horizontal (m/s)': fmt(path.vx),
        'Initial vertical (m/s)': fmt(path.vy0),
        'Horizontal velocity (m/s)': fmt(s.vx),
        'Vertical velocity (m/s)': fmt(s.vy),
      },
    }
  },
  analysis: comparison,
  guide: {
    title: 'Two angles, one landing point?',
    predict: 'At the same speed, will a higher arc land farther away?',
    steps: [
      'Select High arc. Use the time slider to inspect the ball at 1.6 s. Note its distance, height and velocity.',
      'Continue to ground contact and record the high arc.',
      'Select Low arc. Play to ground contact and record again. Compare the two paths below the table.',
    ],
    conclude:
      'Which component sets the time in the air? How does the other component compensate for a shorter flight?',
    targets,
  },
} satisfies Definition
