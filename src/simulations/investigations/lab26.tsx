import { TrialSet } from '../TrialSet'
import { fmt } from '../../framework/contracts'
import { Handle } from '../../framework/Handle'
import { whole } from '../math'
import { press } from './mechanics'
import { green, violet, field, investigation, Actions } from './shared'
export default investigation({
  activity: 'ACT-26',
  source: 'Physics 12 §3.2 · Activities 3.3–3.4 and Example 3.8',
  notes:
    'Incompressible liquid. Ignore friction, piston weights and height differences in hydrostatic pressure. Piston widths scale with diameter. Both strokes share one distance scale which adjusts to the area ratio.',
  fields: [
    field('force', 'Input force (N)', 100, 0, 500, 0.1),
    whole('a', 'Input area (cm²)', 10, 5, 2000),
    whole('b', 'Output area (cm²)', 10, 5, 2000),
    field('stroke', 'Input stroke (cm)', 4, 0, 1000, 0.1),
  ],
  cases: [
    ['Equal pistons', {}, 'Record the output force and travel.'],
    ['Wide output', { b: 40 }, 'Record both readings. Reverse the pistons to test your rule.'],
  ],
  metric: 'Output force (N)',
  predict: 'Can a larger piston multiply both force and distance?',
  conclude: 'Use the two strokes to show why the output work equals the input work.',
  view(p) {
    const r = press(p)
    const scale = 9 * Math.min(1, r.gain) * Math.min(1, 10 / Math.max(1, p.stroke))
    const y1 = 77 + p.stroke * scale,
      y2 = 170 - r.distance * scale
    return {
      challenge: {
        goal: 'Triple the force with a nonzero stroke and load.',
        hint: 'The ratio of areas sets the force multiplier.',
        why: 'The output moves one third as far.',
        met: p.force > 0 && p.stroke > 0 && r.gain === 3,
      },
      scene: (
        <div className="math-view">
          <strong>Drag either piston vertically</strong>
          <svg
            className="plane"
            viewBox="0 0 440 265"
            role="img"
            aria-label="Hydraulic press with connected pistons"
          >
            <rect width="440" height="265" rx="22" fill="#f0f7f5" />
            <path
              d="M105 200V224H335V200"
              stroke="#83c8cf"
              strokeWidth="28"
              fill="none"
              strokeLinejoin="round"
            />
            {[p.a, p.b].map((a, i) => {
              const x = i ? 335 : 105,
                y = i ? y2 : y1,
                w = 10 * Math.sqrt(a) * Math.min(1, Math.sqrt(40 / Math.max(p.a, p.b)))
              return (
                <g key={i}>
                  <text x={x} y="28" textAnchor="middle">
                    {i ? 'Output' : 'Input'} · {fmt(i ? r.output : p.force)} N
                  </text>
                  <path
                    d={`M${x - w} 56V215H${x + w}V56`}
                    fill="white"
                    stroke="#456c6d"
                    strokeWidth="4"
                  />
                  <rect x={x - w} y={y} width={2 * w} height={216 - y} fill="#83c8cf" />
                  <path
                    d={`M${x - w} ${y}h${2 * w}M${x} ${y}v-27`}
                    stroke={i ? violet : green}
                    strokeWidth="10"
                  />
                  <Handle
                    label={i ? 'Output piston' : 'Input piston'}
                    x={x}
                    y={y}
                    move={(_, v) => ({
                      stroke: i ? ((170 - v) * r.gain) / scale : (v - 77) / scale,
                    })}
                  />
                  <text x={x} y="256" textAnchor="middle">
                    {fmt(i ? r.distance : p.stroke)} cm
                  </text>
                </g>
              )
            })}
          </svg>
          <Actions
            items={[
              ['Reverse pistons', { a: p.b, b: p.a }],
              ['10 cm stroke', { stroke: 10 }],
              ['Car lift · Example 3.8', { a: 20, b: 2000, force: 176.4, stroke: 1000 }],
              ['Return', { stroke: 0 }],
            ]}
          />
          <details>
            <summary>Lift a 1,800 kg car</summary>
            <p>
              Example 3.8 uses a 20 cm² input and a 2,000 cm² output. At 9.8 m/s² the combined load
              is 17,640 N. How far must the small piston travel to lift the car by 10 cm?
            </p>
            <p>
              With these areas, balance requires {fmt(17640 / r.gain)} N and the required stroke is{' '}
              {fmt(10 * r.gain)} cm. The diagram rescales for long travel.
            </p>
          </details>
          <TrialSet
            title="Compare equal input work"
            question="Keep the force, stroke and input area. How does changing output area trade travel for force?"
            trials={[5, 10, 20, 40].map((b) => [b + ' cm² output', { b }])}
            read={(values) => {
              const s = press({ ...p, ...values })
              return fmt(s.output) + ' N × ' + fmt(s.distance) + ' cm · ' + fmt(s.work) + ' J'
            }}
          />
        </div>
      ),
      readings: {
        'Output force (N)': fmt(r.output),
        'Output travel (cm)': fmt(r.distance),
        'Pressure (kPa)': fmt(r.pressure),
        'Work (J)': fmt(r.work),
        'Force multiplier': fmt(r.gain),
      },
    }
  },
})
