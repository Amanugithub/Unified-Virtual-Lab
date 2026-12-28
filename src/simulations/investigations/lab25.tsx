import { Diagram } from '../../framework/Diagram'
import { builder } from './CircuitBoard'
import { fmt } from '../../framework/contracts'
import { Handle } from '../../framework/Handle'
import { choice, whole } from '../math'
import { circuit } from './mechanics'
import { green, violet, field, investigation, Actions } from './shared'
const preset = investigation({
  activity: 'ACT-25',
  source: 'Physics 11 §6.4 · Activity 6.10',
  notes:
    'Ideal source, wires, switch and meters. Free wiring uses ideal wires and meters. The two-resistor presets use the supply switch. Opening the supply switch leaves zero current and zero voltage across both resistors. All component ratings and heating effects are omitted.',
  fields: [
    field('voltage', 'Source (V)', 12, 0, 24, 0.1),
    whole('r1', 'First resistance (ohms)', 2, 1, 30),
    whole('r2', 'Second resistance (ohms)', 4, 1, 30),
    choice('parallel', 'Connection', ['Series', 'Parallel']),
    choice('open', 'Supply switch', ['Closed', 'Open']),
  ],
  cases: [
    ['Series loop', {}, 'Record the voltage drops and check their sum.'],
    ['Parallel branches', { parallel: 1 }, 'Record the branch currents and check their sum.'],
  ],
  metric: 'Total current (A)',
  predict: 'Which connection draws more current from the same source?',
  conclude: 'What stays the same across branches, and what is shared along a single path?',
  view(p) {
    const r = circuit(p)
    const color = r.current ? green : '#879d97'
    return {
      challenge: {
        goal: 'Draw exactly 3 A from a 12 V supply.',
        hint: 'Build a network with four ohms of equivalent resistance.',
        why: 'The source voltage divided by network resistance is three amperes.',
        met: p.voltage === 12 && Math.abs(r.current - 3) < 1e-10,
      },
      scene: (
        <div className="math-view">
          <Actions
            items={[
              [p.open ? 'Close switch' : 'Open switch', { open: 1 - p.open }],
              [p.parallel ? 'Wire in series' : 'Wire in parallel', { parallel: 1 - p.parallel }],
            ]}
          />
          <Diagram
            className="plane"
            viewBox="0 0 440 298"
            role="img"
            aria-label="Switch, battery and two adjustable resistors"
          >
            <rect width="440" height="298" rx="18" fill="var(--night-inset, #f1f7f5)" />
            <g stroke={color} fill="none" strokeWidth="3.5" strokeLinejoin="round">
              <path d={'M65 47H33V205H211M229 205H409V47H117M65 47L117 ' + (p.open ? 19 : 47)} />
              <path d="M211 185v40M229 195v20" />
              {p.parallel === 1 && <path d="M141 47V138H383V47" />}
            </g>
            <text x="52" y="76">
              {p.open ? 'Open' : 'Closed'}
            </text>
            {[p.r1, p.r2].map((value, i) => {
              const x = p.parallel ? 262 : i ? 337 : 198,
                y = p.parallel && i ? 138 : 47
              return (
                <g key={i}>
                  <rect
                    x={x - 51}
                    y={y - 14}
                    width="102"
                    height="28"
                    rx="6"
                    fill={i ? violet : green}
                  />
                  <text x={x} y={y + 5} textAnchor="middle" style={{ fill: 'white' }}>
                    {value} ohms
                  </text>
                  <text x={x} y={y + 37} textAnchor="middle">
                    {fmt(i ? r.v2 : r.v1)} V
                  </text>
                  <text x={x} y={y - 22} textAnchor="middle">
                    {fmt(i ? r.i2 : r.i1)} A
                  </text>
                </g>
              )
            })}
            <text x="220" y="249" textAnchor="middle">
              Source · {fmt(p.voltage)} V
            </text>
            <path d="M52 270H388" stroke="#adcbc1" strokeWidth="6" />
            <Handle
              label="Voltage"
              x={52 + 14 * p.voltage}
              y={270}
              move={(x) => ({ voltage: (x - 52) / 14 })}
            />
          </Diagram>
          <small>Drag the source dial. Green is the first resistor, purple the second.</small>
        </div>
      ),
      readings: {
        'Total current (A)': fmt(r.current),
        'Network (ohms)': fmt(r.resistance),
        'Power (W)': fmt(r.power),
        'First drop (V)': fmt(r.v1),
        'Second drop (V)': fmt(r.v2),
        'First current (A)': fmt(r.i1),
        'Second current (A)': fmt(r.i2),
      },
    }
  },
})
export default { ...preset, custom: builder }
