import * as K from './board'
import { diode } from './models'
export default K.investigation({
  activity: 'ACT-92',
  source: 'Physics 12 §§5.2–5.3 · Figures 5.13–5.14',
  notes:
    'Idealised devices. LED drops are 1.9, 2.2 and 3.1 V. Light level sets 0–2 mA of reverse photocurrent, limited by supply and series resistance. The parallel protection diode has an ideal adjustable reverse clamp. No breakdown damage, leakage or thermal model. The 20 mA mark is a teaching reference.',
  fields: [
    K.choice('mode', 'Application', ['LED lamp', 'Photodiode', 'Voltage clamp']),
    K.field('volts', 'Supply (V)', 5, 0, 12, 0.1),
    K.whole('ohms', 'Series resistance (Ω)', 310, 100, 5000),
    { ...K.choice('color', 'LED colour', ['Red', 'Green', 'Blue']), visibleWhen: (p) => !p.mode },
    {
      ...K.choice('reverse', 'LED orientation', ['Forward', 'Reverse']),
      visibleWhen: (p) => !p.mode,
    },
    { ...K.whole('light', 'Illumination (%)', 50, 0, 100), visibleWhen: (p) => p.mode === 1 },
    { ...K.field('limit', 'Clamp setting (V)', 3, 1, 6, 0.1), visibleWhen: (p) => p.mode === 2 },
    { ...K.whole('load', 'Protected load (Ω)', 1000, 100, 5000), visibleWhen: (p) => p.mode === 2 },
  ],
  cases: [
    ['Red lamp', {}, 'Record the LED current at 5 V.'],
    ['Blue lamp', { color: 2 }, 'Keep the same resistor and compare the current.'],
  ],
  metric: 'Device current (mA)',
  predict: 'Will changing the colour change current at the same supply voltage?',
  conclude: 'Use the voltage drops to explain the difference. What does reversing the LED do?',
  view(p) {
    const r = diode(p),
      photo = p.mode === 1,
      clamp = p.mode === 2,
      flip = !!(p.mode || p.reverse)
    return {
      readings: {
        'Device current (mA)': K.fmt(r.current),
        'Supply current (mA)': K.fmt(r.supply),
        'Output (V)': K.fmt(r.output),
        'Device power (mW)': K.fmt(r.power),
        Response: r.state,
      },
      challenge: K.task(
        'Limit a 9 V input to 3 V with a conducting clamp.',
        'Select Voltage clamp. Try a 310 Ω series resistor and a 1 kΩ load.',
        'The shunt path carries the excess current after the threshold is reached.',
        clamp && p.volts === 9 && r.output === 3 && r.current > 0,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Board label={r.state + '. Drag the resistor setting.'}>
            <K.Wire d="M48 104V48H227M227 159H48V104" on={r.supply > 0} />
            <K.Wire d="M227 48V159" on={r.current > 0} />
            {clamp && (
              <>
                <K.Wire d="M227 48H370V159H227" on={r.output > 0} />
                <rect x="356" y="75" width="28" height="56" rx="6" fill="#7856ad" />
                <K.Label x={329} y={70}>
                  Load
                </K.Label>
              </>
            )}
            <circle cx="48" cy="104" r="23" fill="#235564" />
            <text x="48" y="101" className="light" textAnchor="middle">
              +
            </text>
            <text x="48" y="118" className="light" textAnchor="middle">
              −
            </text>
            <rect x="94" y="36" width="82" height="24" rx="6" fill="#bf7534" />
            <K.Label x={135} y={26}>
              {p.ohms} Ω
            </K.Label>
            <K.Label x={113} y={104}>
              {p.volts} V
            </K.Label>
            <circle
              cx="227"
              cy="104"
              r="43"
              fill={
                photo ? '#ffc454' : clamp ? '#997aed' : ['#ff554a', '#43e293', '#478dff'][p.color]
              }
              opacity={photo ? p.light / 100 : Math.min(1, r.current / 15)}
            />
            <g
              transform={`translate(227 104) rotate(${flip ? 180 : 0})`}
              fill="#1e6464"
              stroke="var(--night-mint,#144b4e)"
              strokeWidth="4"
            >
              <path d="M-19-18H19L0 16Z" />
              <path d={clamp ? 'M-25 10l6 7H19l6 7' : 'M-22 17H22'} fill="none" />
            </g>
            {!clamp &&
              [0, 17].map((dx) => (
                <K.Arrow
                  key={dx}
                  x={(photo ? 314 : 264) + dx}
                  y={photo ? 61 : 94}
                  u={(photo ? 264 : 314) + dx}
                  v={photo ? 94 : 61}
                  color={(photo ? p.light : r.current) ? K.orange : '#8ca1a4'}
                />
              ))}
            <K.Label x={clamp ? 297 : 337} y={120}>
              {clamp ? 'Load' : 'Resistor'}
            </K.Label>
            <K.Label x={clamp ? 297 : 337} y={139}>
              {K.fmt(r.output)} V
            </K.Label>
            <K.Rail name="ohms" label="Series Ω" value={p.ohms} min={100} max={5000} />
          </K.Board>
          <K.Actions
            items={[
              ['Use LED', { mode: 0 }],
              ['Sense light', { mode: 1 }],
              ['Protect load', { mode: 2 }],
              ...(!p.mode ? [['Flip LED', { reverse: 1 - p.reverse }] as [string, K.Inputs]] : []),
            ]}
          />
          <K.Readout>
            <strong>{r.state}. </strong>
            {clamp
              ? 'Watch the output across the parallel load. Its current is ' +
                K.fmt((1000 * r.output) / p.load) +
                ' mA. The rest flows through the clamp.'
              : photo
                ? 'Incoming light creates mobile charge. Read the sensor voltage across the series resistor.'
                : 'The output is the resistor voltage. The LED needs ' +
                  r.drop +
                  ' V to conduct. Brightness represents current up to 15 mA.'}
          </K.Readout>
          {photo ? (
            <K.Trend
              title="Sensor output (V)"
              axis="Illumination (%)"
              max={100}
              value={p.light}
              set={['Set light', 'light']}
              curves={[
                ['Sensor', (light) => diode({ ...p, light }).output],
                ['Supply', () => p.volts],
              ]}
            />
          ) : clamp ? (
            <K.Trend
              title="Load voltage (V)"
              axis="Supply (V)"
              max={12}
              value={p.volts}
              set={['Set supply', 'volts']}
              curves={[
                ['Protected', (v) => diode(p, v).output],
                ['Without clamp', (v) => (v * p.load) / (p.load + p.ohms)],
              ]}
            />
          ) : (
            <K.Trend
              title="LED current (mA)"
              axis="Supply (V)"
              max={12}
              value={p.volts}
              set={['Set supply', 'volts']}
              curves={[
                ['LED', (v) => diode(p, v).current],
                ['Reference', () => 20],
              ]}
            />
          )}
          <K.Explain title="Where does the voltage go?" tex="V_s=IR+V_D">
            A series resistor limits the current. In the clamp circuit, the voltage across the
            device is also the voltage across the load.
          </K.Explain>
        </div>
      ),
    }
  },
})
