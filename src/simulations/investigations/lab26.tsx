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
    whole('force', 'Input force (N)', 100, 0, 500),
    whole('a', 'Input area (cm²)', 10, 5, 40),
    whole('b', 'Output area (cm²)', 10, 5, 40),
    field('stroke', 'Input stroke (cm)', 4, 0, 10, 0.1),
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
    const scale = 9 * Math.min(1, r.gain)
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
                w = 10 * Math.sqrt(a)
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
              ['Full stroke', { stroke: 10 }],
              ['Return', { stroke: 0 }],
            ]}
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
