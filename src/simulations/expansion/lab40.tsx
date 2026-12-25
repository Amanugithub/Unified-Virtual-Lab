import {
  investigation,
  choice,
  field,
  Actions,
  Handle,
  Scene,
  Chart,
  task,
  fmt,
  Formula,
} from './tools'
import { cell, electrodes } from './electro'
const names = electrodes.map((m) => m.symbol)
export default investigation({
  activity: 'ACT-40',
  source: 'Chemistry 12 Unit 2 · Daniell cell, Table 2.3 and Nernst equation',
  notes:
    'Ideal half-cells at 298 K. Ionic concentrations approximate activities. Standard reduction potentials are relative to the hydrogen electrode. Signed reading is right minus left. A disconnected salt bridge prevents sustained operation. No kinetic or resistance model.',
  fields: [
    choice('left', 'Left electrode', names),
    { ...choice('right', 'Right electrode', names), initial: 1 },
    field('ca', 'Left ion concentration (M)', 1, 0.001, 2, 0.001),
    field('cb', 'Right ion concentration (M)', 1, 0.001, 2, 0.001),
    choice('bridge', 'Salt bridge', ['Connected', 'Removed']),
  ],
  cases: [
    ['Daniell cell', {}, 'Identify oxidation and reduction. Record the signed meter reading.'],
    [
      'Reverse leads',
      { left: 1, right: 0 },
      'Compare magnitude and polarity after exchanging the half-cells.',
    ],
  ],
  metric: 'Right minus left (V)',
  predict: 'What happens if both electrodes use the same metal?',
  conclude:
    'Build a concentration cell and explain why it can have a voltage without a difference in standard potentials.',
  view(p) {
    const r = cell(p),
      forward = r.difference > 0
    const voltage = (c: number) => cell({ ...p, cb: c }).difference
    const line = Array.from({ length: 81 }, (_, i): [number, number] => {
      const c = 0.001 + 1.999 * (i / 80) ** 3
      return [c, voltage(c)]
    })
    return {
      challenge: task(
        'Interrupt a working cell without changing its electrodes.',
        'Remove the salt bridge.',
        'Charge separation stops sustained flow.',
        !!p.bridge && r.voltage > 0,
      ),
      scene: (
        <div className="math-view">
          <strong>
            {r.active
              ? 'Electrons move ' + (forward ? 'left to right' : 'right to left')
              : p.bridge
                ? 'Salt bridge removed'
                : 'Balanced potentials'}
          </strong>
          <Scene label="Two half-cells with a salt bridge and external wire" height={260}>
            <path d="M76 78V26H364V78" stroke="#254353" fill="none" strokeWidth="4" />
            {r.active && (
              <path
                d="M76 78V26H364V78"
                stroke="#ffbf37"
                fill="none"
                strokeWidth="3"
                strokeDasharray="6 18"
                className="flow-line"
                style={{ animationDirection: forward ? 'normal' : 'reverse' }}
              />
            )}
            <rect x="163" y="9" width="114" height="34" rx="12" fill="#162f3c" />
            <text x="220" y="31" className="light" textAnchor="middle">
              {p.bridge ? 'Open' : fmt(r.difference) + ' V'}
            </text>
            {[r.a, r.b].map((m, i) => (
              <g key={i} transform={'translate(' + i * 252 + ' 0)'}>
                <path d="M22 98V215H166V98" fill="white" stroke="#355864" strokeWidth="3" />
                <rect
                  x="24"
                  y="126"
                  width="140"
                  height="87"
                  fill={m.symbol === 'Cu' ? '#79c5e5' : '#cce3e7'}
                />
                <rect
                  x={i ? 94 : 57}
                  y="61"
                  width="38"
                  height="130"
                  rx="6"
                  fill={m.symbol === 'Cu' ? '#b55d32' : '#557487'}
                />
                <text x={i ? 113 : 76} y="91" textAnchor="middle" className="light">
                  {m.symbol}
                </text>
                <path d={'M' + (i ? 154 : 34) + ' 132v74'} stroke="#186d75" strokeDasharray="3 3" />
                <Handle
                  label={i ? 'Right concentration' : 'Left concentration'}
                  x={i ? 154 : 34}
                  y={206 - (74 * Math.log((i ? p.cb : p.ca) / 0.001)) / Math.log(2000)}
                  move={(_, y) => ({ [i ? 'cb' : 'ca']: 0.001 * 2000 ** ((206 - y) / 74) })}
                />
                <text x="94" y="242" textAnchor="middle">
                  {!r.voltage ? 'Equal' : !!i === forward ? 'Cathode (+)' : 'Anode (−)'}
                </text>
              </g>
            ))}
            {!p.bridge && (
              <path
                d="M137 164V85H303V164"
                stroke="#bb88c9"
                strokeWidth="15"
                fill="none"
                strokeLinejoin="round"
              />
            )}
            {r.active && (
              <g textAnchor="middle">
                <text x="151" y="76">
                  {forward ? '← −' : '← +'}
                </text>
                <text x="289" y="76">
                  {forward ? '+ →' : '− →'}
                </text>
              </g>
            )}
          </Scene>
          <small>
            Drag either orange point to change ion concentration on a logarithmic scale. The liquid
            volumes stay fixed.
          </small>
          <small>
            {r.active
              ? 'Salt bridge anions migrate to the anode and cations to the cathode. The dashed wire shows electron flow.'
              : p.bridge
                ? 'Without the bridge, charge builds up and sustained current stops.'
                : 'Both half-cells have the same reduction potential.'}
          </small>
          <Actions
            items={[
              ['Exchange half-cells', { left: p.right, right: p.left, ca: p.cb, cb: p.ca }],
              ['Concentration cell', { left: 1, right: 1, ca: 0.01, cb: 1, bridge: 0 }],
              [p.bridge ? 'Restore salt bridge' : 'Remove salt bridge', { bridge: 1 - p.bridge }],
              ['Mg and Ag', { left: 3, right: 2, ca: 1, cb: 1, bridge: 0 }],
            ]}
          />
          {[r.a, r.b].map((m, i) => {
            const oxidation = !!i !== forward,
              coef = r.n / m.charge
            const ion =
                (coef === 1 ? '' : coef) +
                m.symbol +
                '^{' +
                (m.charge === 1 ? '' : m.charge) +
                '+}',
              atom = (coef === 1 ? '' : coef) + m.symbol,
              e = (r.n === 1 ? '' : r.n) + 'e^-'
            return (
              <p key={i}>
                {i ? 'Right' : 'Left'} ·{' '}
                <Formula
                  tex={
                    '\\ce{' +
                    (!r.voltage
                      ? ion + ' + ' + e + ' <=> ' + atom
                      : oxidation
                        ? atom + ' -> ' + ion + ' + ' + e
                        : ion + ' + ' + e + ' -> ' + atom) +
                    '}'
                  }
                />{' '}
                · {fmt(i ? r.e2 : r.e1)} V
              </p>
            )
          })}
          <p>
            {p.bridge
              ? 'The graph predicts the voltage after reconnecting.'
              : 'The bridge carries ions, not electrons. Anions migrate toward the anode during operation.'}
          </p>
          <Chart
            title="Right minus left (V)"
            xLabel="Right concentration (M)"
            x={[0.001, 2]}
            y={[voltage(0.001) - 0.015, voltage(2) + 0.015]}
            lines={[{ name: 'Nernst prediction', points: line }]}
            marker={[p.cb, r.difference]}
            apply={['Set right concentration', (cb) => ({ cb })]}
          />
        </div>
      ),
      readings: {
        'Cell voltage (V)': p.bridge ? 'Disconnected' : fmt(r.voltage),
        'Right minus left (V)': p.bridge ? 'Disconnected' : fmt(r.difference),
        Positive: r.positive,
        'ΔG (kJ/mol)': fmt(r.free),
      },
    }
  },
})
