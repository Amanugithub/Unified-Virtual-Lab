import * as K from '../studio/kit'
import * as M from './physics'

function display(p: K.Inputs) {
  const r = M.transformer(p),
    wave = (v: number, x: number) => Math.SQRT2 * v * Math.sin(x * M.rad)

  return {
    scene: (
      <div className="math-view">
        <K.Scene label="Primary and secondary windings on a closed magnetic core">
          <rect
            x="99"
            y="44"
            width="242"
            height="142"
            rx="24"
            fill="none"
            stroke="#496475"
            strokeWidth="30"
          />
          <rect
            x="99"
            y="44"
            width="242"
            height="142"
            rx="24"
            fill="none"
            stroke="#b8ced9"
            strokeWidth="19"
            opacity=".26"
          />
          <rect
            x="99"
            y="44"
            width="242"
            height="142"
            rx="24"
            fill="none"
            stroke={Math.cos(p.phase * M.rad) > 0 ? '#ffc68d' : '#98f5e5'}
            strokeWidth="4"
            opacity={Math.abs(Math.cos(p.phase * M.rad))}
          />
          {[p.primary, p.secondary].map((n, i) => (
            <g key={i} transform={'translate(' + (99 + 242 * i) + ' 0)'}>
              <text textAnchor="middle" y="222">
                {n} turns
              </text>
              {Array.from({ length: Math.ceil(n / 15) }, (_, k) => (
                <rect
                  key={k}
                  x="-27"
                  y={62 + k * 3.8}
                  width="54"
                  height="4"
                  rx="2"
                  fill={i ? K.orange : K.green}
                />
              ))}
              <K.Handle
                label={i ? 'Wind secondary' : 'Wind primary'}
                color={i ? K.orange : K.green}
                x={i ? 39 : -39}
                y={62 + n * 0.25}
                move={(_, y) => ({ [i ? 'secondary' : 'primary']: (y - 62) * 4 })}
              />
            </g>
          ))}
          <text textAnchor="middle" x="220" y="111">
            {r.ratio === 1 ? 'Isolation' : r.ratio > 1 ? 'Step up' : 'Step down'}
          </text>
          <text x="220" y="135" textAnchor="middle">
            {p.open ? 'Open' : K.fmt(r.power) + ' W'}
          </text>
        </K.Scene>
        <small>
          Drag beside a coil to change its turns. Core colour shows opposite flux directions.
          Brightness follows flux magnitude, strongest at each voltage zero crossing.
        </small>
        <K.Play name="Cycle" param="phase" value={p.phase} end={360} step={3} />
        <K.Trend
          title="Instantaneous voltage (V)"
          axis="Phase (°)"
          max={360}
          value={p.phase}
          curves={[
            ['Secondary', (x) => wave(r.v, x)],
            ['Primary', (x) => wave(p.volts, x)],
          ]}
          set={['Set phase', 'phase']}
        />
      </div>
    ),
    readings: {
      'Output RMS (V)': K.fmt(r.v),
      'Input RMS (A)': K.fmt(r.input),
      'Output RMS (A)': K.fmt(r.i),
      'Power each side (W)': K.fmt(r.power),
      'Instant input (V)': K.fmt(wave(p.volts, p.phase)),
      'Instant output (V)': K.fmt(wave(r.v, p.phase)),
    },
    challenge: K.task(
      'Double voltage with a connected load.',
      'Wind twice as many secondary turns as primary turns.',
      'The primary draws twice the secondary current in this configuration.',
      r.ratio === 2 && !p.open,
    ),
  }
}
const lab = K.investigation({
  activity: 'ACT-65',
  source: 'Physics 12 §4.6 · AC voltage and turns ratio',
  notes:
    'Ideal transformer, sinusoidal input, corresponding winding polarities and resistive load. No losses or magnetising current. Coil density is illustrative.',
  fields: [
    K.whole('primary', 'Primary turns', 100, 50, 400),
    K.whole('secondary', 'Secondary turns', 100, 25, 400),
    K.whole('volts', 'Input RMS (V)', 12, 1, 24),
    K.whole('load', 'Load resistance (Ω)', 24, 10, 200),
    K.whole('phase', 'AC phase (°)', 45, 0, 360),
    K.choice('open', 'Output circuit', ['Loaded', 'Open']),
  ],
  cases: [
    [
      'Equal windings',
      {},
      'Compare input and output voltages. Multiply each voltage by the corresponding current.',
    ],
    [
      'Step down',
      { secondary: 50 },
      'Halve the secondary turns. Compare the load power with the first reading.',
    ],
  ],
  metric: 'Output RMS (V)',
  predict: 'Can doubling the voltage also double the power for free?',
  conclude: 'Check input and output power with the load attached.',
  view: (p) => display(p),
})
export default lab
