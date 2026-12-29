import * as K from './board'
import { relay } from './models'
export default K.investigation({
  activity: 'ACT-91',
  source: 'Physics 12 §4.7 · Figures 4.18–4.19',
  notes:
    'Cutaway model. The switch energises a 100 Ω coil at time zero. The time constant stays at 20 ms when turns change. Pickup needs 12 ampere-turns per mm. Travel is illustrative. The bell interrupts current instantly and returns in 24 ms. No bounce, arcing, hysteresis or induced voltage.',
  fields: [
    K.choice('device', 'Mechanism', ['Reed relay', 'Electric bell']),
    K.field('volts', 'Coil supply (V)', 6, 1, 12, 0.5),
    K.whole('turns', 'Coil turns', 400, 100, 800),
    K.field('gap', 'Rest gap (mm)', 1, 0.5, 3, 0.1),
    { ...K.choice('power', 'Control switch', ['Open', 'Closed']), initial: 1 },
    K.field('ms', 'Elapsed time (ms)', 60, 0, 200, 0.1),
  ],
  cases: [
    ['Small gap', {}, 'Record whether the lamp lights and when the contacts meet.'],
    ['Wide gap', { gap: 2.5 }, 'Compare the same coil at a larger gap.'],
  ],
  metric: 'Pickup (ms)',
  predict: 'Will a larger gap delay contact or prevent it entirely?',
  conclude: 'Compare pickup times and drive. Why does a bell repeatedly interrupt its own current?',
  view(p) {
    const r = relay(p),
      bell = !!p.device,
      y = 66 + 26 * r.travel,
      contact = r.open ? 58 : 62 + (150 / 220) * (y - 66),
      separation = 6 * p.gap * (1 - r.travel)
    const status = bell
      ? r.open
        ? 'Spring returning'
        : p.power
          ? 'Coil energised'
          : 'Disconnected'
      : r.lamp
        ? 'Lamp on'
        : 'Lamp off'
    return {
      readings: {
        'Coil current (mA)': K.fmt(r.current),
        'Drive (A·turn)': K.fmt(r.ampTurns),
        'Pickup (ms)': r.pickup === null ? 'Unreachable' : K.fmt(r.pickup),
        'Strike rate (Hz)': K.fmt(r.frequency),
        Strikes: String(r.strikes),
        Status: status,
      },
      challenge: K.task(
        'Make the bell strike at least three times within 120 ms.',
        'Try 400 turns, a 1 mm gap and 6 V. Inspect the bell at 100 ms.',
        'A smaller gap or larger drive shortens the time needed to pull in.',
        bell && r.strikes >= 3 && p.ms <= 120,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Play name="switch cycle" param="ms" value={p.ms} end={200} step={0.1} duration={9} />
          <K.Board label={status + '. Drag the gap control to change the spring setting.'}>
            <K.Wire
              d={
                bell
                  ? 'M178 151H59V117H103M250 117H292V28H208V48M58 66H32V173H207V151H178'
                  : 'M47 151V117H103M250 117H292V151H47'
              }
              on={r.current > 0}
            />
            <rect x="120" y="138" width="72" height="27" rx="7" fill="#215064" />
            <text className="light" x="156" y="156" textAnchor="middle">
              {p.power ? p.volts + ' V' : 'Open'}
            </text>
            <rect x="96" y="104" width="166" height="25" rx="10" fill="#4b6473" />
            {K.range(16).map((i) => (
              <path
                key={i}
                d={`M${110 + 9 * i} 102l-6 29`}
                stroke={r.current ? '#e48b3c' : '#997862'}
                strokeWidth="6"
                strokeLinecap="round"
              />
            ))}
            {bell ? (
              <>
                <path
                  d="M321 118a40 40 0 0 1 80 0Z"
                  fill="#efad4d"
                  stroke="#ac6426"
                  strokeWidth="3"
                />
                <circle cx="363" cy="77" r="5" fill="#ab5f23" />
                <path d={`M58 66L278 ${y}L322 ${y}`} stroke="#597484" fill="none" strokeWidth="7" />
                <circle cx="322" cy={y} r="11" fill="#9a5639" />
                <path d={`M208 48V${contact}`} stroke="#8c6537" strokeWidth="4" />
                <circle cx="208" cy={contact} r="5" fill="#cf8541" />
                <K.Label x={132} y={44}>
                  Contact
                </K.Label>
                <K.Label x={365} y={151}>
                  {r.strikes} hits
                </K.Label>
              </>
            ) : (
              <>
                <K.Wire d="M84 80V28H367V145H317V80H273" on={r.lamp} />
                <rect
                  x="80"
                  y="53"
                  width="196"
                  height="54"
                  rx="25"
                  fill="#7dc4cd"
                  fillOpacity=".2"
                  stroke="#88b8bf"
                  strokeWidth="2"
                />
                <path
                  d={`M84 80L183 ${80 - separation}M273 80L175 ${80 + separation}`}
                  stroke="#698591"
                  strokeWidth="6"
                />
                <K.Lamp x={367} y={89} level={+r.lamp} />
                <rect x="134" y="15" width="132" height="26" rx="6" fill="#235766" />
                <text x="200" y="33" textAnchor="middle" className="light">
                  Lamp supply
                </text>
              </>
            )}
            <K.Rail name="gap" label="Gap (mm)" min={0.5} max={3} value={p.gap} />
          </K.Board>
          <K.Actions
            items={[
              [p.power ? 'Disconnect' : 'Connect', { power: 1 - p.power }],
              [bell ? 'Try relay' : 'Try bell', { device: 1 - p.device }],
              ['Start at zero', { ms: 0 }],
            ]}
          />
          <K.Readout>
            <strong>
              {status} · {K.fmt(p.ms)} ms.{' '}
            </strong>
            {!p.power
              ? 'Close the control switch to energise the coil.'
              : r.pickup === null
                ? 'The field never reaches pickup. Reduce the gap or add turns.'
                : bell
                  ? 'At impact the contact opens. The spring returns the arm and closes the contact again.'
                  : 'The control coil magnetises the reeds. Their contact switches a separate lamp circuit.'}
          </K.Readout>
          <K.Trend
            title="Coil drive (A·turn)"
            axis="Time (ms)"
            max={200}
            value={p.ms}
            set={['Inspect time', 'ms']}
            curves={[
              ['Drive', (t) => relay(p, t).ampTurns],
              ['Pickup threshold', () => r.threshold],
            ]}
          />
          <K.Explain
            title="Why does the current take time to rise?"
            tex="I(t)=\frac{V}{R}(1-e^{-t/\tau})"
          >
            Inductance opposes changes in current. Each charging interval starts from zero. Drag the
            point along the graph to inspect a strike.
          </K.Explain>
        </div>
      ),
    }
  },
})
