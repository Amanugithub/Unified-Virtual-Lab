import {
  investigation,
  Scene,
  field,
  Actions,
  Play,
  Handle,
  Chart,
  fmt,
  task,
  green,
  violet,
} from './tools'
import { oscillate } from './physics'
export default investigation({
  activity: 'ACT-34',
  source: 'Extension · Physics 11 §3.5 circular motion and Unit 4 spring forces',
  notes:
    'Ideal mass on a massless spring, released from the right extreme. No damping or friction. Playback runs at half speed. The elapsed reading is physical time.',
  fields: [
    field('mass', 'Mass (kg)', 1, 0.25, 5, 0.25),
    field('spring', 'Spring constant (N/m)', 4, 1, 25, 0.5),
    field('amplitude', 'Amplitude (m)', 1, 0.1, 2, 0.1),
    { ...field('phase', 'Phase (degrees)', 0, 0, 360, 1), sceneStep: 0.01 },
  ],
  cases: [
    ['Light cart', {}, 'Record the period and total energy.'],
    ['Heavy cart', { mass: 4 }, 'Compare after quadrupling the mass.'],
  ],
  metric: 'Period (s)',
  predict: 'How does the period respond to a heavier load?',
  conclude: 'Where does maximum speed occur? Explain why total energy remains fixed.',
  view(p) {
    const r = oscillate(p),
      x = 220 + 78 * r.x,
      energy = (p.spring * p.amplitude ** 2) / 2
    return {
      challenge: task(
        'Double the initial period at the same stiffness.',
        'Try quadrupling mass.',
        'Period varies with the square root of mass.',
        p.mass === 4 && p.spring === 4,
      ),
      scene: (
        <div className="math-view">
          <strong>Spring and energy exchange · {fmt((r.period * p.phase) / 360)} s</strong>
          <Scene
            label="Oscillating mass with spring, equilibrium line and energy bars"
            height={206}
          >
            <path d="M16 33V98H424M220 22V115" stroke="#849998" fill="none" strokeDasharray="5 3" />
            <polyline
              points={Array.from({ length: 29 }, (_, i) =>
                [16 + ((x - 38) * i) / 28, 74 + (i % 2 ? 11 : -11)].join(','),
              ).join(' ')}
              stroke="#557b8a"
              strokeWidth="3"
              fill="none"
            />
            <rect x={x - 22} y={53} width="44" height="44" rx="8" fill={green} />
            <Handle
              x={x}
              y={74}
              label="Mass phase"
              move={(u) => {
                const a =
                  (Math.acos(Math.max(-1, Math.min(1, (u - 220) / (78 * p.amplitude)))) * 180) /
                  Math.PI
                return { phase: p.phase > 180 ? 360 - a : a }
              }}
            />
            {[r.potential, r.kinetic].map((v, i) => (
              <g key={i}>
                <text x="16" y={146 + 34 * i}>
                  {i ? 'Kinetic' : 'Elastic'}
                </text>
                <rect
                  x="86"
                  y={133 + i * 34}
                  height="14"
                  width={(240 * v) / energy}
                  rx="6"
                  fill={i ? violet : green}
                />
                <text x="338" y={146 + i * 34}>
                  {fmt(v)} J
                </text>
              </g>
            ))}
          </Scene>
          <Play
            duration={2 * r.period}
            name="cycle"
            param="phase"
            value={p.phase}
            start={0}
            end={360}
            step={3}
          />
          <Actions
            items={[
              ['Midpoint', { phase: 90 }],
              ['Left extreme', { phase: 180 }],
              ['Return through zero', { phase: 270 }],
            ]}
          />
          <Chart
            title="Displacement (m)"
            xLabel="Time (s)"
            x={[0, r.period]}
            y={[-p.amplitude * 1.2, p.amplitude * 1.2]}
            lines={[
              {
                name: 'Position',
                points: Array.from({ length: 121 }, (_, i) => [
                  (i * r.period) / 120,
                  oscillate(p, i * 3).x,
                ]),
              },
            ]}
            marker={[(r.period * p.phase) / 360, r.x]}
            apply={['Seek phase', (t) => ({ phase: (t * 360) / r.period })]}
          />
        </div>
      ),
      readings: {
        'Period (s)': fmt(r.period),
        'Position (m)': fmt(r.x),
        'Velocity (m/s)': fmt(r.v),
        'Acceleration (m/s²)': fmt(r.acc),
        'Energy (J)': fmt(energy),
      },
    }
  },
})
