import { Formula } from '../../framework/Math'
import type { Definition } from '../../framework/contracts'
import { choice, fixed, target } from '../math'
import { gates, signs, evaluate } from './model'
const binary = ['0 · Off', '1 · On']
const base = { first: 0, last: 1, a: 0, b: 0 }
const patterns = [base, { ...base, b: 1 }, { ...base, a: 1 }, { ...base, a: 1, b: 1 }]
const label = (i: number) => 'Inputs ' + ['00', '01', '10', '11'][i]
const color = (bit: number) => (bit ? '#126958' : '#798b94')
export default {
  id: 'SIM-M-09',
  activity: 'ACT-19',
  version: '1',
  source: 'Physics 12 §5.6 · Figure 5.31 and Exercises 5.1–5.3',
  notes:
    'Ideal digital gates with binary inputs. Gate one takes A and B. Gate two takes its result and the original B. Signals propagate immediately. XOR is on for exactly one high input. No analog voltages or feedback loops.',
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
      scene: (
        <div className="math-view">
          <Formula tex={'Y=(A' + signs[p.first] + ' B)' + signs[p.last] + ' B=' + out} />
          <svg
            role="img"
            className="plane"
            aria-label={'First gate ' + mid + ', output ' + out}
            viewBox="0 0 440 192"
          >
            <rect width="440" height="192" rx="18" fill="#f3f7f6" />
            <g strokeWidth="4" fill="none">
              <path d="M48 49H112" stroke={color(p.a)} />
              <path d="M48 147H78V91H112M78 147H236V125H268" stroke={color(p.b)} />
              <path d="M192 70H236V87H268" stroke={color(mid)} />
              <path d="M348 106H390" stroke={color(out)} />
            </g>
            <circle cx="78" cy="147" r="5" fill={color(p.b)} />
            <g textAnchor="middle" fontWeight="bold" fontSize="16">
              {[
                [112, 37, p.first],
                [268, 73, p.last],
              ].map(([x, y, g]) => (
                <g key={x}>
                  <rect x={x} y={y} width="80" height="66" rx="14" fill="#483e89" />
                  <text x={x + 40} y={y + 39} fill="white">
                    {gates[g]}
                  </text>
                </g>
              ))}
              <text x="29" y="55">
                A {p.a}
              </text>
              <text x="29" y="153">
                B {p.b}
              </text>
              <text x="215" y="57">
                {mid}
              </text>
              <text x="410" y="112">
                Y {out}
              </text>
            </g>
          </svg>
          <p>Green wire · 1 (on). Grey wire · 0 (off).</p>
          <table aria-label="Truth table">
            <thead>
              <tr>
                <th>A</th>
                <th>B</th>
                <th>Gate 1</th>
                <th>Y</th>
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
                    <td>{r.out}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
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
      'Replace OR with XOR and look at the last row.',
    ],
    conclude: 'Which input does the original output follow, and why?',
    targets: patterns.map((values, i) => target(label(i), values, 'Final output')),
  },
} satisfies Definition
