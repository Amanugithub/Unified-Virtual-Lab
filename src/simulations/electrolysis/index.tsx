import { Diagram } from '../../framework/Diagram'
import { TrialSet } from '../TrialSet'
import { Plot } from '../../framework/Plot'
import { Handle } from '../../framework/Handle'
import { texNumber, Formula, Notation } from '../../framework/Math'
import { fmt, type Definition } from '../../framework/contracts'
import { choice, fixed } from '../math'
import { deposit, metals, faraday } from './model'
import './cell.css'

const silver = { metal: 0, current: 1, seconds: 96.5 }
const copper = { ...silver, metal: 1 }
const massLabel = 'Deposit (g)'
export default {
  id: 'SIM-CH12-11',
  activity: 'ACT-15',
  version: '1',
  source: 'Chemistry 12 §§2.3–2.4 · Example 2.5',
  notes:
    'Ideal cathode deposition at constant current with enough metal ions, 100% current efficiency and F = 96,500 C/mol of electrons. The cell is schematic. Bar lengths compare masses at the same charge. The model excludes side reactions and changes in electrolyte concentration.',
  fields: [
    choice(
      'metal',
      'Metal ion',
      metals.map((m) => m.name),
    ),
    { key: 'current', label: 'Current (A)', min: 0, max: 5, step: 0.1, initial: 1 },
    { key: 'seconds', label: 'Duration (s)', min: 0, max: 600, step: 0.5, initial: 96.5 },
  ],
  presets: [
    fixed('Silver · 96.5 C', silver),
    fixed('Copper · 96.5 C', copper),
    { label: 'Switch metal', apply: (p) => ({ ...p, metal: 1 - p.metal }) },
    fixed('Silver · 2 A', { ...silver, current: 2, seconds: 48.25 }),
  ],
  view(p) {
    const { element: m, charge, electrons, mass } = deposit(p)
    const active = charge > 0
    const reaction =
      m.z === 1 ? String.raw`\ce{Ag+ + e- -> Ag}` : String.raw`\ce{Cu^2+ + 2e- -> Cu}`
    return {
      challenge: {
        goal: 'Transfer 193 coulombs in less than 100 seconds.',
        hint: 'Look for a current and duration whose product is 193.',
        why: 'The same charge can be transferred faster at higher current.',
        met: Math.abs(charge - 193) < 1e-8 && p.seconds < 100,
      },
      scene: (
        <div className="math-view">
          <div className="settings-head">
            <strong>
              <Formula tex={reaction} />
            </strong>
            <span>{fmt(charge)} C</span>
          </div>
          <Diagram
            className="plane"
            viewBox="0 0 420 266"
            role="img"
            aria-label={
              m.name + ' deposition at the negative cathode. ' + fmt(mass) + ' grams deposited.'
            }
          >
            <rect width="420" height="266" rx="20" fill="var(--night-inset, #f1f6f5)" />
            <path
              d="M98 98V33H322V98"
              fill="none"
              stroke="var(--night-muted, #35534e)"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <rect x="143" y="12" width="134" height="42" rx="12" fill="#174f49" />
            <g textAnchor="middle" fontWeight="600">
              <text x="210" y="38" fill="white">
                + {fmt(p.current)} A −
              </text>
              <text
                x="98"
                y="83"
                stroke="var(--night-inset, #f1f6f5)"
                strokeWidth="9"
                paintOrder="stroke"
              >
                Anode
              </text>
              <text
                x="322"
                y="83"
                stroke="var(--night-inset, #f1f6f5)"
                strokeWidth="9"
                paintOrder="stroke"
              >
                Cathode
              </text>
            </g>
            <path
              d="M44 133H376V216Q376 238 354 238H66Q44 238 44 216Z"
              fill={p.metal ? '#c2e4f9' : '#d3ece6'}
            />
            <path
              d="M44 105V216Q44 238 66 238H354Q376 238 376 216V105"
              fill="none"
              stroke="#6d9090"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {[98, 322].map((x) => (
              <rect key={x} x={x - 14} y="94" width="28" height="119" rx="5" fill="#405961" />
            ))}
            {active && (
              <path
                d="M304 135V214H337"
                fill="none"
                stroke={m.color}
                strokeWidth="7"
                strokeLinejoin="round"
              />
            )}
            <g className={active ? 'ion-flow' : undefined}>
              {[146, 204, 262].map((x, i) => (
                <g key={x} transform={'translate(' + x + ' ' + (i === 1 ? 201 : 163) + ')'}>
                  <circle r="21" fill="white" stroke={m.color} strokeWidth="2" />
                  <foreignObject x="-21" y="-11" width="42" height="25">
                    <div style={{ textAlign: 'center', color: '#142f31' }}>
                      <Notation text={m.ion} />
                    </div>
                  </foreignObject>
                </g>
              ))}
            </g>
            {active && (
              <path d="M173 163h59l-7 -6m7 6 -7 6" stroke="#24665e" fill="none" strokeWidth="2.5" />
            )}
            <path d="M154 55H266" stroke="#739a93" strokeWidth="5" />
            <Handle
              label="Current"
              x={154 + (112 * p.current) / 5}
              y={55}
              move={(x) => ({ current: (5 * (x - 154)) / 112 })}
            />
          </Diagram>
          <p>
            <small>Slide the power supply dial to vary the current.</small>
          </p>
          <strong>{active ? 'Mass at equal charge' : 'No charge passed · no deposit'}</strong>
          <Plot
            label="equal-charge deposit masses"
            keys={metals.map((m) => [m.name, m.color])}
            bounds={[0, 0, 1, 1]}
            vertical
            steps={2}
            read={(_, v) => {
              const metal = v < 0.5 ? 0 : 1
              const compared = deposit({ ...p, metal })
              return (
                compared.element.name + ' · ' + fmt(compared.mass) + ' g at ' + fmt(charge) + ' C'
              )
            }}
          >
            {metals.map((metal, i) => {
              const grams = deposit({ ...p, metal: i }).mass
              return (
                <div className="deposit-row" key={metal.symbol}>
                  <span>{metal.symbol}</span>
                  <div>
                    <div
                      style={{
                        width: active ? (100 * metal.molar) / (metal.z * 108) + '%' : '0%',
                        background: metal.color,
                      }}
                    />
                  </div>
                  <span>{fmt(grams)} g</span>
                </div>
              )
            })}
          </Plot>
          <p>
            <Formula
              tex={String.raw`${texNumber(fmt(p.current))}\,\mathrm A\times ${texNumber(fmt(p.seconds))}\,\mathrm s=${texNumber(fmt(charge))}\,\mathrm C`}
            />
            . Each <Notation text={m.ion} /> ion needs{' '}
            {m.z === 1 ? 'one electron' : 'two electrons'}.
          </p>
          <TrialSet
            title="Keep charge fixed"
            question="Compare 193 C delivered at different currents. Does faster deposition change the final mass for this metal?"
            trials={[0.5, 1, 2].map((current) => [
              current + ' A × ' + 193 / current + ' s',
              { current, seconds: 193 / current },
            ])}
            read={(values) => fmt(deposit({ ...p, ...values }).mass) + ' g'}
          />
        </div>
      ),
      readings: {
        'Charge (C)': fmt(charge),
        'Electrons (mol)': fmt(electrons),
        [massLabel]: fmt(mass),
      },
      extraCells: {
        'Molar mass (g/mol)': String(m.molar),
        'Electrons per ion': String(m.z),
        'F (C/mol)': String(faraday),
      },
    }
  },
  guide: {
    title: 'Same charge, different mass',
    predict: 'Which metal will gain more mass when the same charge passes through each cell?',
    steps: [
      'Select Silver · 96.5 C and record the deposit.',
      'Select Copper · 96.5 C. Record again and compare the masses.',
      'Try Silver · 2 A. What happens when you double the current and halve the time?',
    ],
    conclude: 'How do the molar mass and the number of electrons per ion explain the difference?',
    targets: metals.map(({ name }, metal) => ({
      label: name + ' · 96.5 C',
      accepts: ({ inputs }) =>
        inputs.metal === metal && Math.abs(deposit(inputs).charge - 96.5) < 1e-10,
      summary: ({ cells }) => cells[massLabel] + ' g',
    })),
  },
} satisfies Definition
