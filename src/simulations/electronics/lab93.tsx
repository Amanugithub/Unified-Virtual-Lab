import * as K from './board'
import { rectify } from './models'
function Junction({
  x,
  y,
  angle,
  on,
  name,
  broken = false,
}: {
  x: number
  y: number
  angle: number
  on: boolean
  name: string
  broken?: boolean
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g
        transform={'rotate(' + angle + ')'}
        stroke={on ? 'var(--night-mint,#0a6a59)' : '#809499'}
        strokeWidth="3"
        fill={on ? '#28bd94' : 'var(--surface)'}
      >
        {broken ? (
          <>
            <rect x="-14" y="-12" width="28" height="24" fill="var(--surface)" stroke="none" />
            <path d="M-8-8L8 8M8-8L-8 8" stroke="var(--night-red,#b93835)" />
          </>
        ) : (
          <path d="M-11 -12V12L10 0Z" />
        )}
        <path d="M11-13V13" />
      </g>
      <K.Label x={x < 200 ? -22 : 22} y={y < 92 ? -8 : 16}>
        {name}
      </K.Label>
    </g>
  )
}
export default K.investigation({
  activity: 'ACT-93',
  source: 'Physics 12 §5.3 · Figures 5.9–5.12',
  notes:
    'Ideal sinusoidal source and constant diode drops. The output is the larger of the rectified input and the decaying capacitor voltage. Periodic steady state sampled at 300 intervals per cycle. Mean and peak-to-peak ripple use one period. Switching transients and source impedance are omitted.',
  fields: [
    K.choice('bridge', 'Circuit', ['Half-wave', 'Full bridge']),
    {
      ...K.choice('fault', 'Bridge fault', ['Intact', 'Diode 1 open', 'Diode 3 open']),
      visibleWhen: (p) => !!p.bridge,
    },
    K.field('peak', 'Peak input (V)', 10, 2, 20, 0.5),
    K.whole('hz', 'Frequency (Hz)', 50, 25, 100),
    K.field('drop', 'Drop per diode (V)', 0.7, 0, 0.9, 0.1),
    K.whole('load', 'Load (Ω)', 1000, 100, 5000),
    K.whole('cap', 'Capacitance (µF)', 0, 0, 2200),
    K.field('cycle', 'Time (cycles)', 0.25, 0, 2, 0.01),
  ],
  cases: [
    ['Half-wave trace', {}, 'Record the mean output and count peaks.'],
    ['Bridge trace', { bridge: 1 }, 'Compare the ripple frequency and mean voltage.'],
    [
      'Smoothed bridge',
      { bridge: 1, cap: 470 },
      'Compare the peaks and troughs with the bridge alone.',
    ],
  ],
  metric: 'Mean output (V)',
  predict:
    'What happens to the gaps between pulses when both halves of the AC cycle reach the load?',
  conclude: 'Which change doubled pulse frequency? Which change kept the voltage up between peaks?',
  view(p) {
    const r = rectify(p),
      s = r.sample(p.cycle),
      a = s.charging && s.input > 0,
      b = s.charging && s.input < 0
    const t = p.cycle * r.period
    return {
      readings: {
        'Mean output (V)': K.fmt(r.mean),
        'Ripple p-p (V)': K.fmt(r.ripple),
        'Pulse rate (Hz)': K.fmt(r.frequency),
        'Input now (V)': K.fmt(s.input),
        'Output now (V)': K.fmt(s.output),
        'Load now (mA)': K.fmt((1000 * s.output) / p.load),
      },
      challenge: K.task(
        'Use a bridge at 10 V peak and 50 Hz. Keep ripple below 0.2 V at 1 kΩ.',
        'Try adding 470 µF or more.',
        'The capacitor discharges through the load for less time between bridge peaks.',
        !!p.bridge && !p.fault && p.peak === 10 && p.hz === 50 && p.load === 1000 && r.ripple < 0.2,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Play name="AC sweep" param="cycle" value={p.cycle} end={2} step={0.01} duration={10} />
          <K.Board label="Rectifier circuit. Highlighted paths show conduction. Drag the capacitor control.">
            <K.Wire d="M50 94V26H200M200 158H50V94" on={s.charging} reverse={b} />
            <circle cx="50" cy="94" r="20" fill="#235466" />
            <path d="M36 94q7-18 14 0t14 0" stroke="white" fill="none" strokeWidth="3" />
            <K.Label x={97} y={75}>
              {p.hz} Hz
            </K.Label>
            {p.bridge ? (
              <>
                <K.Wire d="M134 92L200 158M200 26L266 92" on={a} />
                <K.Wire d="M134 92L200 26M200 158L266 92" on={b} />
                <Junction
                  x={233}
                  y={59}
                  angle={45}
                  on={a}
                  name="1"
                  broken={!!p.bridge && p.fault === 1}
                />
                <Junction x={167} y={125} angle={45} on={a} name="2" />
                <Junction x={233} y={125} angle={-45} on={b} name="3" broken={p.fault === 2} />
                <Junction x={167} y={59} angle={-45} on={b} name="4" />
                <K.Wire d="M266 92V26H313M313 176H134V92" on={s.charging} />
                <circle cx="134" cy="158" r="6" fill="var(--surface)" />
                <path d="M134 151V165" stroke="#829398" strokeWidth="4" />
              </>
            ) : (
              <>
                <K.Wire d="M200 26H313M313 176H200V158" on={a} />
                <Junction
                  x={224}
                  y={26}
                  angle={0}
                  on={a}
                  name="1"
                  broken={!!p.bridge && p.fault === 1}
                />
              </>
            )}
            <K.Wire d="M313 26H380V176H313" on={s.output > 0} />
            <rect x="367" y="66" width="26" height="68" rx="6" fill="#b7693b" />
            <K.Label x={346} y={52}>
              Load
            </K.Label>
            {!!p.cap && (
              <>
                <K.Wire d="M313 26V93M313 108V176" on={s.output > 0} reverse={!s.rising} />
                <path d="M293 93H333M293 108H333" stroke={K.violet} strokeWidth="5" />
                <K.Label x={313} y={78}>
                  +
                </K.Label>
              </>
            )}
            <K.Label x={196} y={96}>
              {p.bridge ? 'Bridge' : 'Half-wave'}
            </K.Label>
            <K.Rail name="cap" label="Filter µF" min={0} max={2200} value={p.cap} y={208} />
          </K.Board>
          <K.Actions
            items={[
              [p.bridge ? 'Use one diode' : 'Use bridge', { bridge: 1 - p.bridge }],
              ['Remove filter', { cap: 0 }],
              ['Fit 470 µF', { cap: 470 }],
              [
                p.cycle === 0.75 ? 'Positive peak' : 'Negative peak',
                { cycle: p.cycle === 0.75 ? 0.25 : 0.75 },
              ],
              [
                p.bridge && p.fault ? 'Repair bridge' : 'Open diode 3',
                { bridge: 1, fault: p.bridge && p.fault ? 0 : 2 },
              ],
            ]}
          />
          <K.Readout>
            <strong>
              {K.fmt(t)} ms ·{' '}
              {s.charging
                ? p.bridge
                  ? a
                    ? 'Pair 1 + 2'
                    : 'Pair 3 + 4'
                  : 'Diode conducting'
                : s.output > 0
                  ? 'Capacitor supplying load'
                  : 'Diodes blocked'}
              .{' '}
            </strong>
            {p.bridge && p.fault
              ? 'The open branch removes the ' +
                (p.fault === 1 ? 'positive' : 'negative') +
                ' half-cycle. Remove the filter to see the missing pulse.'
              : s.charging
                ? 'Current passes through the load from top to bottom.'
                : p.cap
                  ? 'The stored charge drains through the load until the next input pulse catches up.'
                  : 'No source current reaches the resistor.'}
          </K.Readout>
          <K.Chart
            title="Oscilloscope (V)"
            xLabel="Time (ms)"
            x={[0, r.period * 2]}
            y={[-p.peak * 1.1, p.peak * 1.1]}
            marker={[t, s.output]}
            apply={['Set time', (x) => ({ cycle: x / r.period })]}
            lines={(['input', 'raw', 'output'] as const).map((key, i) => ({
              name: ['AC input', 'Unfiltered', 'Load'][i],
              color: [K.violet, K.orange, K.green][i],
              dash: i === 1 ? '4 4' : undefined,
              points: r.trace.map((v): K.Point => [v.time, v[key]]),
            }))}
          />
          <K.Explain title="Two paths, one output polarity" tex="V_C(t)=V_0e^{-t/(RC)}">
            A bridge routes both polarities through the load in the same direction. Each path costs
            two forward drops. Increase capacitance or resistance to slow discharge.
          </K.Explain>
        </div>
      ),
    }
  },
})
