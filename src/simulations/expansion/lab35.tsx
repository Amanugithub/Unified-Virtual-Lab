import { investigation, field, choice, Actions, Scene, Handle, Chart, task, fmt } from './tools'
import { flow } from './physics'
// Integrate axial travel time dx/v along the same cubic as the pipe walls.
function Tracers({
  a,
  b,
  speed,
  running,
  rise,
}: {
  a: number
  b: number
  speed: number
  running: boolean
  rise: number
}) {
  const samples = Array.from({ length: 61 }, (_, i) => {
    const t = (i - 10) / 40,
      u = 1 - t
    if (i <= 10) return { x: 20 + i * 12, h: a, y: 108 + 6 * rise }
    if (i >= 50) return { x: 300 + (i - 50) * 12, h: b, y: 108 - 6 * rise }
    return {
      x: 140 * u ** 3 + 600 * t * u ** 2 + 708 * t ** 2 * u + 300 * t ** 3,
      y: 108 + 6 * rise - 12 * rise * t ** 2 * (3 - 2 * t),
      h: a + (b - a) * t ** 2 * (3 - 2 * t),
    }
  })
  let elapsed = 0
  const times = samples.map(({ x, h }, i) => {
    if (i) {
      const prev = samples[i - 1]
      elapsed += ((x - prev.x) * ((h + prev.h) / (2 * a)) ** 2) / (100 * speed)
    }
    return elapsed
  })
  return (
    <g key={[a, b, speed].join('-')}>
      {[-0.7, -0.35, 0, 0.35, 0.7].map((u, j) => (
        <g key={j}>
          {Array.from({ length: 9 }, (_, i) => {
            const pos = (i + j * 0.41) / 11
            const point = samples[times.findIndex((t) => t >= pos * elapsed)]
            return (
              <circle
                key={i}
                r="3"
                fill="#11798a"
                cx={running ? 0 : point.x}
                cy={running ? 0 : point.y + u * point.h}
              >
                {running && (
                  <animateMotion
                    values={samples.map(({ x, h, y }) => x + ' ' + (y + u * h)).join(';')}
                    keyTimes={times.map((t) => t / elapsed).join(';')}
                    calcMode="linear"
                    dur={elapsed + 's'}
                    begin={-pos * elapsed + 's'}
                    repeatCount="indefinite"
                  />
                )}
              </circle>
            )
          })}
        </g>
      ))}
    </g>
  )
}
export default investigation({
  activity: 'ACT-35',
  source: 'Physics 12 §3.4 · continuity and Bernoulli’s principle',
  notes:
    'Steady incompressible flow in a circular pipe with a schematic elevation change. Neglect viscosity and turbulence. Pressure is absolute. Tracers use a schematic time scale and conserve volume along the pipe. The pipe cross section is scaled to diameter.',
  fields: [
    field('inlet', 'Inlet diameter (cm)', 8, 4, 10, 0.1),
    field('outlet', 'Outlet diameter (cm)', 8, 4, 10, 0.1),
    field('speed', 'Inlet speed (m/s)', 1, 0.1, 2, 0.1),
    field('pressure', 'Inlet pressure (kPa)', 180, 120, 300, 1),
    choice('motion', 'Flow tracers', ['Still', 'Moving']),
    field('rise', 'Outlet elevation change (m)', 0, -3, 3, 0.1),
    field('density', 'Density (kg/m³)', 1000, 700, 1100, 10),
  ],
  cases: [
    ['Uniform pipe', {}, 'Compare both speeds.'],
    ['Narrow throat', { outlet: 4 }, 'Calculate how the cross-sectional area changes.'],
  ],
  metric: 'Outlet speed (m/s)',
  predict: 'What happens to the flow rate if the diameter halves?',
  conclude: 'Explain why the faster section has lower static pressure.',
  view(p) {
    const r = flow(p),
      a = 6 * p.inlet,
      b = 6 * p.outlet
    const path = (u: number) =>
      'M20 ' +
      (108 + 6 * p.rise + a * u) +
      'H140 C200 ' +
      (108 + 6 * p.rise + a * u) +
      ' 236 ' +
      (108 - 6 * p.rise + b * u) +
      ' 300 ' +
      (108 - 6 * p.rise + b * u) +
      'H420'
    return {
      challenge: task(
        'Quadruple the outlet speed relative to the inlet.',
        'Try half the inlet diameter.',
        'The same volume crosses one quarter of the area.',
        Math.abs(r.speed / p.speed - 4) < 1e-8,
      ),
      scene: (
        <div className="math-view">
          <strong>Drag the outlet wall to resize the pipe</strong>
          <Scene label="Pipe with pressure and speed readings" height={208}>
            {[-1, 1].map((i) => (
              <path key={i} d={path(i)} fill="none" stroke="#39596a" strokeWidth="5" />
            ))}
            {[-0.7, -0.35, 0, 0.35, 0.7].map((i) => (
              <path key={i} d={path(i)} stroke="#76b8bd" fill="none" />
            ))}
            <Tracers rise={p.rise} a={a} b={b} speed={p.speed} running={!!p.motion} />
            <Handle
              x={363}
              y={108 - 6 * p.rise - b}
              label="Outlet diameter"
              move={(_, y) => ({ outlet: (108 - 6 * p.rise - y) / 6 })}
            />
            {[p.pressure, r.pressure].map((n, i) => (
              <g key={i} textAnchor="middle">
                <text x={88 + 251 * i} y="21">
                  {fmt(n)} kPa
                </text>
                <text x={88 + 251 * i} y="203">
                  {fmt(i ? r.speed : p.speed)} m/s
                </text>
              </g>
            ))}
          </Scene>
          <Actions
            items={[
              [p.motion ? 'Stop tracers' : 'Start tracers', { motion: 1 - p.motion }],
              ['Raise outlet', { rise: 2 }],
              ['Level pipe', { rise: 0 }],
              ['Lower outlet', { rise: -2 }],
              ['Match inlet', { outlet: p.inlet }],
              ['Widen', { outlet: 10 }],
              ['Reverse geometry', { inlet: p.outlet, outlet: p.inlet, rise: -p.rise }],
            ]}
          />
          <Chart
            title="Outlet pressure (kPa)"
            xLabel="Outlet diameter (cm)"
            x={[4, 10]}
            y={[flow(p, 4).pressure - 0.1, flow(p, 10).pressure + 0.1]}
            lines={[
              {
                name: 'Static pressure',
                points: Array.from({ length: 61 }, (_, i) => [
                  4 + i / 10,
                  flow(p, 4 + i / 10).pressure,
                ]),
              },
            ]}
            marker={[p.outlet, r.pressure]}
            apply={['Resize outlet', (outlet) => ({ outlet })]}
          />
          <p>
            Both sections pass {fmt(r.rate)} litres each second. Pressure drop = kinetic change{' '}
            {fmt((p.density * (r.speed ** 2 - p.speed ** 2)) / 2000)} kPa plus elevation change{' '}
            {fmt((p.density * 9.81 * p.rise) / 1000)} kPa. A negative drop means a pressure gain.
          </p>
        </div>
      ),
      readings: {
        'Outlet speed (m/s)': fmt(r.speed),
        'Flow (L/s)': fmt(r.rate),
        'Outlet pressure (kPa)': fmt(r.pressure),
        'Pressure drop (kPa)': fmt(p.pressure - r.pressure),
      },
    }
  },
})
