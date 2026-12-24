import type { Definition } from '../../framework/contracts'
import {
  investigation,
  field,
  whole,
  choice,
  Scene,
  Handle,
  Actions,
  Play,
  Trend,
  fmt,
  task,
  Explain,
} from './kit'
import { Plates } from './Bench'
import { capacitor, dielectric } from './physics'
export default investigation({
  activity: 'ACT-48',
  source: 'Physics 11 §6.6 · capacitance, dielectric and networks. RC transient extension.',
  notes:
    'Parallel plates with full-gap dielectric filling over the inserted area and negligible fringing. Each edit starts a new ideal RC calculation at the displayed elapsed time. Discharge starts from full supply voltage.',
  fields: [
    choice('study', 'Investigation', [
      'RC circuit',
      'Dielectric · connected',
      'Dielectric · isolated',
    ]),
    { ...whole('fill', 'Slab insertion (%)', 100, 0, 100), visibleWhen: (p) => p.study !== 0 },
    field('area', 'Plate area (cm²)', 100, 10, 300, 5),
    field('gap', 'Plate separation (mm)', 1, 0.2, 5, 0.1),
    field('k', 'Relative permittivity', 1, 1, 10, 0.1),
    field('volts', 'Supply (V)', 10, 1, 20, 0.5),
    { ...field('resistance', 'Series resistor (MΩ)', 10, 1, 30, 1), visibleWhen: (p) => !p.study },
    {
      ...choice('network', 'Connection', ['One capacitor', 'Parallel', 'Series']),
      visibleWhen: (p) => !p.study,
    },
    {
      ...field('second', 'Second capacitor (nF)', 1, 0.1, 10, 0.1),
      visibleWhen: (p) => !p.study && !!p.network,
    },
    { ...choice('discharge', 'Switch', ['Charge', 'Discharge']), visibleWhen: (p) => !p.study },
    {
      ...{ ...field('time', 'Elapsed (ms)', 0, 0, 9000, 0.01), sceneStep: 1e-8 },
      visibleWhen: (p) => !p.study,
    },
  ],
  cases: [
    ['Air gap', {}, 'Measure capacitance without a dielectric.'],
    ['Insert dielectric', { k: 4 }, 'Compare time constants at unchanged resistance.'],
  ],
  metric: 'Capacitance (nF)',
  predict: 'What changes when a dielectric fills the gap?',
  conclude: 'Explain why the larger capacitance takes longer to reach 63% of the supply.',
  view(p): ReturnType<Definition['view']> {
    if (p.study) {
      const d = dielectric(p)
      return {
        scene: <Plates p={p} />,
        challenge: task(
          'Halve the initial voltage without losing free charge.',
          'Isolate the capacitor and double the capacitance.',
          'At constant charge voltage varies inversely with capacitance.',
          p.study === 2 && Math.abs(d.v / p.volts - 0.5) < 1e-8,
        ),
        readings: {
          'Capacitance (nF)': fmt(d.c),
          'Charge (nC)': fmt(d.q),
          'Voltage (V)': fmt(d.v),
          'Field (kV/m)': fmt(d.field),
          'Energy (nJ)': fmt(d.energy),
        },
      }
    }
    const r = capacitor(p),
      d = 20 + 20 * p.gap,
      h = 45 + p.area * 0.38
    return {
      challenge: task(
        'Combine two capacitors to get less than either capacitance.',
        'Try a series network.',
        'The same charge produces two voltage drops.',
        p.network === 2,
      ),
      scene: (
        <div className="math-view">
          <Actions
            items={[
              ['Test an isolated plate pair', { study: 2, k: 4, fill: 100 }],
              ['Keep battery connected', { study: 1, k: 4, fill: 100 }],
            ]}
          />
          <strong>Drag the right plate · {fmt(r.v1)} V across the first capacitor</strong>
          <Scene label="Parallel plates with dielectric and charge">
            <rect
              x={220 - d}
              y={108 - h / 2}
              width={2 * d}
              height={h}
              fill="#a58adf"
              opacity={(p.k - 1) / 11}
            />
            {[-1, 1].map((j) => (
              <g key={j}>
                <rect
                  x={214 + d * j}
                  y={108 - h / 2}
                  width="12"
                  height={h}
                  rx="4"
                  fill={j < 0 ? '#bc5139' : '#246893'}
                />
                {Array.from({ length: Math.round((8 * r.v) / p.volts) }, (_, i) => (
                  <text key={i} x={215 + j * (d + 17)} y={115 + h * ((i + 0.5) / 8 - 0.5)}>
                    {j < 0 ? '+' : '−'}
                  </text>
                ))}
              </g>
            ))}
            <Handle
              label="Plate gap"
              x={220 + d}
              y={108 + h / 2}
              move={(x) => ({ gap: (x - 240) / 20 })}
            />
            <text x="220" y="222" textAnchor="middle">
              {fmt(p.gap)} mm · {fmt(r.first)} nF
            </text>
          </Scene>
          <strong>
            {p.discharge ? 'Discharging' : 'Charging'} · {fmt((100 * r.v) / p.volts)}% of supply
            voltage
          </strong>
          <Scene label="Equivalent wiring with series resistor and capacitor plates" height={135}>
            <path
              d="M46 45V22H90l7 -9 12 18 12 -18 12 18 12 -18 8 9H210M46 84V112H210"
              fill="none"
              stroke="#365769"
              strokeWidth="3"
            />
            <path
              d={p.discharge ? 'M46 45V84' : 'M46 45V57M27 57H65M35 70H57M46 70V84'}
              stroke="#365769"
              strokeWidth="3"
            />
            <text x="76" y="70">
              {p.discharge ? 'Load' : 'Source'}
            </text>
            <path
              d={
                p.network === 2
                  ? 'M210 22H301V38M301 52V80M301 94V112H210'
                  : p.network === 1
                    ? 'M210 22H375V58M375 74V112H210M245 22V58M245 74V112'
                    : 'M210 22H301V58M301 74V112H210'
              }
              fill="none"
              stroke="#365769"
              strokeWidth="3"
            />
            {(p.network === 2
              ? [
                  [301, 45],
                  [301, 87],
                ]
              : p.network === 1
                ? [
                    [245, 66],
                    [375, 66],
                  ]
                : [[301, 66]]
            ).map(([x, y], i) => (
              <g key={i} transform={'translate(' + x + ' ' + y + ')'}>
                <path d="M-22 -7H22M-22 7H22" stroke={i ? '#7955ac' : '#12705e'} strokeWidth="5" />
                <text x="26" y="6">
                  C{i + 1}
                </text>
              </g>
            ))}
          </Scene>
          <Play
            key={r.tau}
            name="transient"
            param="time"
            value={p.time}
            end={Number(Math.max(p.time, 5 * r.tau).toFixed(8))}
            step={Math.max(0.00001, r.tau / 20)}
          />
          <Actions
            items={[
              [p.discharge ? 'Recharge' : 'Discharge', { time: 0, discharge: 1 - p.discharge }],
              ['In series', { network: 2 }],
              ['In parallel', { network: 1 }],
              ['One time constant', { time: r.tau }],
              ['Five time constants', { time: 5 * r.tau }],
              ['Widen gap', { gap: p.gap * 2 }],
            ]}
          />
          <Trend
            title="Voltage (V)"
            axis="Time (ms)"
            max={Math.max(p.time, 5 * r.tau)}
            value={p.time}
            curves={[
              ['Network', (x) => capacitor(p, x).v],
              [
                p.network === 2 ? 'First capacitor' : 'Opposite switch setting',
                (x) =>
                  p.network === 2
                    ? capacitor(p, x).v1
                    : capacitor({ ...p, discharge: 1 - p.discharge }, x).v,
              ],
            ]}
            set={['Read at time', 'time']}
          />
          <Explain
            title="Why does current fall?"
            tex={
              p.network === 2
                ? '1/C=1/C_1+1/C_2'
                : p.network
                  ? 'C=C_1+C_2'
                  : 'C=\\varepsilon_0\\varepsilon_r A/d'
            }
          >
            During charging the voltage left across the resistor falls. In one time constant about
            63.2% of the gap to the final voltage closes. Plate signs indicate polarity and
            approximate voltage fraction.
          </Explain>
        </div>
      ),
      readings: {
        'Capacitance (nF)': fmt(r.c),
        'Time constant (ms)': fmt(r.tau),
        'Charge (nC)': fmt(r.q),
        'Current (μA)': fmt(r.current),
        'Energy (nJ)': fmt(r.energy),
      },
    }
  },
})
