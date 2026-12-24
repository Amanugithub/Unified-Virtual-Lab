import {
  investigation,
  field,
  whole,
  choice,
  Rotate,
  Actions,
  Play,
  Trend,
  fmt,
  task,
  Explain,
  type V,
} from './kit'
import { machine, rad } from './physics'
export default investigation({
  activity: 'ACT-47',
  source: 'Physics 12 Unit 4 · DC electric motor and AC generator, Figure 4.20',
  notes:
    'Uniform field, ideal rectangular winding and electrical contacts. Angle is measured from the coil normal to the original field axis. Generator speed is imposed. Motor mode measures torque at a prescribed angle with constant current magnitude. Playback scans orientation independently of rpm.',
  fields: [
    choice('mode', 'Device', ['AC generator', 'DC motor']),
    whole('turns', 'Turns', 100, 1, 300),
    field('field', 'Field strength (T)', 0.5, 0, 1, 0.05),
    field('area', 'Coil area (cm²)', 100, 10, 400, 10),
    { ...whole('rpm', 'Generator speed (rpm)', 600, 0, 1800), visibleWhen: (p) => !p.mode },
    { ...field('current', 'Motor current (A)', 2, 0, 6, 0.1), visibleWhen: (p) => !!p.mode },
    {
      ...choice('split', 'Motor contacts', ['Split ring', 'No reversal']),
      visibleWhen: (p) => !!p.mode,
    },
    choice('reverse', 'Magnetic poles', ['North left', 'North right']),
    whole('angle', 'Coil angle (°)', 90, 0, 360),
  ],
  cases: [
    ['Peak output', {}, 'Inspect the generator at a quarter turn.'],
    ['Flux maximum', { angle: 0 }, 'Compare linked flux and output voltage.'],
  ],
  metric: 'EMF (V)',
  predict: 'When is the flux changing most quickly?',
  conclude: 'Explain why the motor requires reversed current every half turn.',
  view(p) {
    const m = machine(p),
      a = p.angle * rad,
      motor = !!p.mode
    const vertices: V[] = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([x, y]) => [x * 58 * Math.sin(a), y * 68, x * 58 * Math.cos(a)])
    return {
      challenge: task(
        'Keep motor torque positive at 270°.',
        'Choose split rings and the original field.',
        'The commutator reverses current as the loop crosses the dead point.',
        motor && p.angle === 270 && !p.split && m.torque > 0,
      ),
      scene: (
        <div className="math-view">
          <strong>
            {motor
              ? 'Motor · torque ' + fmt(m.torque) + ' N·m'
              : 'Generator · ' + fmt(m.emf) + ' V'}
          </strong>
          <Rotate label="Coil between magnetic poles">
            {(project) => {
              const xy = (v: V) => project(v).slice(0, 2).join(',')
              return (
                <>
                  <polyline
                    points={[
                      [0, -125, 0],
                      [0, 125, 0],
                    ]
                      .map((v) => xy(v as V))
                      .join(' ')}
                    stroke="#bbd9ed"
                    strokeWidth="6"
                  />
                  {[-1, 1].map((d) => {
                    const [x, y] = project([d * 119, 0, 0]),
                      north = d < 0 !== !!p.reverse
                    return (
                      <g key={d}>
                        <rect
                          x={x - 21}
                          y={y - 40}
                          width="42"
                          height="80"
                          rx="8"
                          fill={north ? '#c74639' : '#337bb5'}
                        />
                        <text x={x} y={y + 5} textAnchor="middle">
                          {north ? 'N' : 'S'}
                        </text>
                      </g>
                    )
                  })}
                  {[-40, 0, 40].map((y) => (
                    <polyline
                      key={y}
                      points={xy([-90, y, 0]) + ' ' + xy([90, y, 0])}
                      stroke="#7cded9"
                      strokeDasharray="5 6"
                    />
                  ))}
                  <polygon
                    points={vertices.map(xy).join(' ')}
                    fill="#f1a96520"
                    stroke="#ffb478"
                    strokeWidth="7"
                    strokeLinejoin="round"
                  />
                  <polyline
                    points={'220,160 ' + xy([70 * Math.cos(a), 0, -70 * Math.sin(a)])}
                    stroke="white"
                    strokeWidth="3"
                  />
                  {motor &&
                    p.current > 0 &&
                    [-1, 1].map((side) => {
                      const dir = side * (p.split || p.angle < 180 ? 1 : -1)
                      const points = [-19, 19].map((y) =>
                        project([side * 58 * Math.sin(a), y * dir, side * 58 * Math.cos(a)]),
                      )
                      const [u, v] = points[1],
                        [a0, b0] = points[0]
                      return (
                        <g key={side}>
                          <path
                            d={'M' + a0 + ' ' + b0 + 'L' + u + ' ' + v}
                            stroke="#182d43"
                            strokeWidth="3"
                          />
                          <path
                            d="M0 0L-13 -6V6Z"
                            fill="#ffffff"
                            transform={
                              'translate(' +
                              u +
                              ' ' +
                              v +
                              ') rotate(' +
                              Math.atan2(v - b0, u - a0) / rad +
                              ')'
                            }
                          />
                        </g>
                      )
                    })}
                  {(motor && !p.split ? [102] : [96, 112]).map((y) => (
                    <polygon
                      key={y}
                      points={Array.from({ length: 41 }, (_, i) =>
                        xy([
                          18 * Math.sin((i * Math.PI) / 20),
                          -y,
                          18 * Math.cos((i * Math.PI) / 20),
                        ]),
                      ).join(' ')}
                      fill="none"
                      stroke="#e9ad6c"
                      strokeWidth="5"
                      strokeDasharray={motor && !p.split ? '42 9' : undefined}
                    />
                  ))}
                </>
              )
            }}
          </Rotate>
          <small>
            {motor
              ? 'White arrowheads show conventional current. At each half turn, split rings exchange the brush contacts.'
              : 'The white line is the coil normal. Field lines point from N to S. The two slip rings rotate with the coil.'}
          </small>
          <Play name="turn" param="angle" value={p.angle} end={360} step={3} />
          <Actions
            items={[
              [motor ? 'Drive as generator' : 'Drive as motor', { mode: 1 - p.mode }],
              ['Zero angle', { angle: 0 }],
              ['Quarter turn', { angle: 90 }],
              ['Half turn', { angle: (p.angle + 180) % 360 }],
              ['Swap poles', { reverse: 1 - p.reverse }],
              ['Test commutator', { mode: 1, split: 1 - p.split }],
            ]}
          />
          <Trend
            title={motor ? 'Torque (N·m)' : 'EMF (V)'}
            axis="Angle (°)"
            max={360}
            value={p.angle}
            curves={
              motor
                ? [
                    ['Selected contacts', (x) => machine(p, x).torque],
                    [
                      p.split ? 'Split rings' : 'Fixed current direction',
                      (x) => machine({ ...p, split: 1 - p.split }, x).torque,
                    ],
                  ]
                : [['Alternating voltage', (x) => machine(p, x).emf]]
            }
            set={['Set orientation', 'angle']}
          />
          <Explain
            title="Follow one turn"
            tex={motor ? '\\tau=NIAB\\sin\\theta' : '\\Phi_N=NBA\\cos\\theta'}
          >
            White marks the coil normal.{' '}
            {motor
              ? 'At 0° and 180° torque vanishes. Compare the second half of the torque graph with and without current reversal.'
              : 'Maximum flux gives zero EMF. Peak voltage is ' +
                fmt(m.peak) +
                ' V. Effective voltage is ' +
                fmt(m.peak / Math.SQRT2) +
                ' V.'}
          </Explain>
        </div>
      ),
      readings: {
        'Linked flux (Wb turns)': fmt(m.flux),
        'EMF (V)': motor ? 'Motor' : fmt(m.emf),
        'Frequency (Hz)': motor ? '—' : fmt(m.frequency),
        'Torque (N·m)': motor ? fmt(m.torque) : '—',
      },
    }
  },
})
