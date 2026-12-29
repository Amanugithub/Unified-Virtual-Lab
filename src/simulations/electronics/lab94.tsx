import * as K from './board'
import { transistor } from './models'
export default K.investigation({
  activity: 'ACT-94',
  source: 'Physics 12 §5.4 · Figures 5.15–5.21 · Example 5.1',
  notes:
    'Common emitter with prescribed sinusoidal base drive clipped at zero. Constant active gain, 0.2 V saturation magnitude and a resistive collector load. PNP reverses rail polarity and conventional current. Currents are magnitudes. Carrier motion, leakage, frequency response and heating are omitted.',
  fields: [
    K.choice('pnp', 'Polarity', ['NPN', 'PNP']),
    K.whole('bias', 'Base bias (µA)', 20, 0, 100),
    K.whole('swing', 'Signal peak (µA)', 10, 0, 60),
    K.whole('beta', 'Current gain', 100, 20, 300),
    K.field('supply', 'Rail magnitude (V)', 6, 2, 12, 0.5),
    K.field('resistance', 'Collector load (kΩ)', 1, 0.2, 4, 0.1),
    K.field('phase', 'Signal phase (°)', 0, 0, 360, 1),
  ],
  cases: [
    ['Active stage', {}, 'Check the current ratio and collector voltage.'],
    ['Driven hard', { bias: 80 }, 'Check whether collector current still follows the gain rule.'],
  ],
  metric: 'Collector (mA)',
  predict: 'Can doubling the base current always double the collector current?',
  conclude: 'Which component limits the current in saturation? Explain the flattened peaks.',
  view(p) {
    const r = transistor(p),
      sign = p.pnp ? -1 : 1
    const clipped = p.bias + p.swing >= r.threshold || p.bias - p.swing <= 0
    return {
      readings: {
        Region: r.state,
        'Base (µA)': K.fmt(r.base),
        'Collector (mA)': K.fmt(r.collector),
        'Emitter (mA)': K.fmt(r.emitter),
        'Collector voltage (V)': K.fmt(r.vce),
        'Saturation onset (µA)': K.fmt(r.threshold),
      },
      challenge: K.task(
        'Amplify a 20 µA peak signal or larger without reaching cutoff or saturation anywhere.',
        'Centre the input between zero and the saturation threshold. Try 30 µA bias and 20 µA peak.',
        'A centred bias leaves room for both halves of the signal.',
        p.swing >= 20 && !clipped,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Play name="signal" param="phase" value={p.phase} step={1} end={360} duration={7} />
          <K.Board label="Common emitter stage. Drag the bias setting to move the operating point.">
            <K.Wire d="M227 125V165H87V94H167" on={!!r.base} reverse={!!p.pnp} />
            <K.Wire d="M227 22V57M227 125V165H386V22H227" on={!!r.collector} reverse={!!p.pnp} />
            <circle
              cx="87"
              cy="133"
              r="16"
              fill="var(--surface)"
              stroke="#70959f"
              strokeWidth="2"
            />
            <K.Arrow x={87} u={87} y={p.pnp ? 122 : 144} v={p.pnp ? 144 : 122} />
            <circle cx="197" cy="92" r="46" fill="none" stroke="#7997a5" strokeWidth="2" />
            <path d="M167 60V124M167 81L227 57M167 103L227 125" stroke={K.green} strokeWidth="5" />
            <K.Arrow
              x={p.pnp ? 225 : 188}
              y={p.pnp ? 122 : 111}
              u={p.pnp ? 188 : 225}
              v={p.pnp ? 111 : 122}
              color={K.orange}
            />
            <rect x="267" y="12" width="64" height="21" rx="5" fill="#ae673d" />
            <circle cx="386" cy="94" r="25" fill="#264a66" />
            <text className="light" x="386" y="99" textAnchor="middle">
              {sign * p.supply} V
            </text>
            <K.Label x={125} y={79}>
              Base
            </K.Label>
            <K.Label x={277} y={62}>
              Collector
            </K.Label>
            <K.Label x={275} y={135}>
              Emitter
            </K.Label>
            <K.Label x={301} y={98}>
              {K.fmt(r.vce)} V
            </K.Label>
            {(p.pnp ? 'PNP' : 'NPN').split('').map((s, i) => (
              <g key={i}>
                <rect
                  x="27"
                  y={[34, 69, 96][i]}
                  width="38"
                  height={i === 1 ? 26 : 34}
                  rx="5"
                  fill={s === 'N' ? '#266789' : '#a84d77'}
                />
                <text className="light" x="46" y={[56, 87, 118][i]} textAnchor="middle">
                  {s}
                </text>
              </g>
            ))}
            <K.Rail name="bias" label="Bias µA" min={0} max={100} value={p.bias} />
          </K.Board>
          <K.Actions
            items={[
              ['Cut off', { bias: 0, swing: 0 }],
              ['Switch on', { bias: 100, swing: 0 }],
              ['Drive both limits', { bias: 30, swing: 45 }],
              ['Centre signal', { bias: Math.min(100, Math.round(r.threshold / 2)) }],
            ]}
          />
          <K.Readout>
            <strong>
              {r.state} · {clipped ? 'Signal touches a limit' : 'Full cycle active'}.{' '}
            </strong>
            {p.pnp
              ? 'The emitter arrow points in. Collector voltage is negative relative to the emitter.'
              : 'The emitter arrow points out. More base drive lowers collector voltage in the active region.'}
          </K.Readout>
          <K.Trend
            title="Base current (µA)"
            axis="Phase (°)"
            max={360}
            value={p.phase}
            set={['Select input phase', 'phase']}
            curves={[
              ['Input', (phase) => transistor(p, phase).base],
              ['Saturation onset', () => r.threshold],
            ]}
          />
          <K.Trend
            title="Collector voltage (V)"
            axis="Phase (°)"
            max={360}
            value={p.phase}
            set={['Set phase', 'phase']}
            curves={[
              ['Output', (phase) => transistor(p, phase).vce],
              [
                'Unclipped reference',
                (phase) =>
                  sign * (p.supply - (p.beta * transistor(p, phase).drive * p.resistance) / 1000),
              ],
            ]}
          />
          <K.Trend
            title="Collector current (mA)"
            axis="Base bias (µA)"
            max={100}
            value={p.bias}
            set={['Set bias', 'bias']}
            curves={[
              ['DC transfer', (bias) => transistor({ ...p, bias, swing: 0 }).collector],
              ['Load limit', () => (p.supply - 0.2) / p.resistance],
            ]}
          />
          <K.Explain title="How is the base different?" tex="I_E=I_B+I_C">
            The thin, lightly doped base lies between the heavily doped emitter and the collector.
            Most injected carriers reach the collector. The DC graph removes the input signal to
            isolate the bias response.
          </K.Explain>
        </div>
      ),
    }
  },
})
