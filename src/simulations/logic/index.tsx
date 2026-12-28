import { TrialSet } from '../TrialSet'
import { builder } from './Builder'
import { Formula } from '../../framework/Math'
import { SymbolGate } from './Circuit'
import { formula, parseTree } from './tree'
import type { Definition } from '../../framework/contracts'
import { choice, fixed, target } from '../math'
import { gates, evaluate } from './model'
const binary = ['0 · Off', '1 · On']
const base = { first: 0, last: 1, a: 0, b: 0 }
const patterns = [base, { ...base, b: 1 }, { ...base, a: 1 }, { ...base, a: 1, b: 1 }]
const label = (i: number) => 'Inputs ' + ['00', '01', '10', '11'][i]
const color = (bit: number) => (bit ? 'var(--night-mint, #126958)' : '#798b94')
export default {
  id: 'SIM-M-09',
  activity: 'ACT-19',
  custom: builder,
  version: '1',
  source: 'Physics 12 §5.6 · Figures 5.25–5.35 · Exercises 5.1–5.3 and review 16–17',
  notes:
    'A gate maps binary inputs to one output. This model uses positive logic (high is 1, low is 0). Negative logic reverses those labels. Digital signals use discrete levels, while analog signals vary continuously. In the preset circuit, gate one takes A and B. Gate two takes its result and the original B. Signals propagate immediately. XOR is on for exactly one high input. No analog voltages or feedback loops.',
  fields: [
    choice('a', 'Input A', binary),
    choice('b', 'Input B', binary),
    choice('first', 'First gate', gates),
    { ...choice('last', 'Second gate', gates), initial: 1 },
  ],
  presets: patterns.map((values, i) => fixed(label(i), values)),
  view(p) {
    const { mid, out } = evaluate(p)
    return {
      challenge: {
        goal: 'Make the first output high and the final output low.',
        hint: 'Try a final AND gate with B switched off.',
        why: 'The final gate can block a high intermediate signal.',
        met: mid === 1 && out === 0,
      },
      scene: (
        <div className="math-view">
          <Formula
            tex={
              'Q=' +
              formula(parseTree([gates[p.last], gates[p.first], 'A', 'B', 'B'].join(' ')), true) +
              '=' +
              out
            }
          />
          <svg
            role="img"
            className="plane"
            aria-label={'First gate ' + mid + ', output ' + out}
            viewBox="0 0 440 192"
          >
            <rect width="440" height="192" rx="18" fill="var(--night-inset, #f3f7f6)" />
            <g strokeWidth="3" fill="none">
              <path d="M48 56H112" stroke={color(p.a)} />
              <path d="M48 147H78V84H112M78 147H237V120H264" stroke={color(p.b)} />
              <path d="M212 70H237V92H264" stroke={color(mid)} />
              <path d="M364 106H390" stroke={color(out)} />
            </g>
            <circle cx="78" cy="147" r="5" fill={color(p.b)} />
            <svg x="112" y="38" width="100" height="64">
              <SymbolGate op={gates[p.first]} caption />
            </svg>
            <svg x="264" y="74" width="100" height="64">
              <SymbolGate op={gates[p.last]} caption />
            </svg>
            <g textAnchor="middle" fontWeight="bold" fontSize="16">
              <text x="29" y="61">
                A {p.a}
              </text>
              <text x="29" y="153">
                B {p.b}
              </text>
              <text x="230" y="56">
                C {mid}
              </text>
              <text x="194" y="170">
                D {p.b}
              </text>
              <text x="410" y="112">
                Q {out}
              </text>
            </g>
          </svg>
          <p>
            Green wire · 1 (on). Grey wire · 0 (off). The dot splits B into two paths. D is a copy
            of B.
          </p>
          <table aria-label="Truth table">
            <thead>
              <tr>
                <th>A</th>
                <th>B</th>
                <th>C</th>
                <th>D</th>
                <th>Q</th>
              </tr>
            </thead>
            <tbody>
              {patterns.map(({ a, b }, i) => {
                const r = evaluate({ ...p, a, b })
                return (
                  <tr key={i} aria-current={p.a === a && p.b === b ? 'true' : undefined}>
                    <td>{a}</td>
                    <td>{b}</td>
                    <td>{r.mid}</td>
                    <td>{b}</td>
                    <td>{r.out}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          <TrialSet
            title="Test a single gate substitution"
            question="Keep both inputs and the final gate fixed. Can two different first gates give the same final output?"
            trials={gates.map((name, first) => [name + ' first', { first }])}
            read={(values) => {
              const r = evaluate({ ...p, ...values })
              return 'Intermediate ' + r.mid + ' · Final ' + r.out
            }}
          />
        </div>
      ),
      readings: { 'First output': String(mid), 'Final output': String(out) },
    }
  },
  guide: {
    title: 'Which input controls the output?',
    predict: 'Can A turn the final output on while B is off?',
    steps: [
      'Record Inputs 00 and Inputs 01 using the presets.',
      'Record Inputs 10 and Inputs 11. Compare the four rows.',
      'Open Textbook practice. Complete 5.1 and 5.2, then identify the matching gates in 5.3.',
    ],
    conclude: 'Which input does the original output follow, and why?',
    targets: patterns.map((values, i) => target(label(i), values, 'Final output')),
  },
} satisfies Definition
