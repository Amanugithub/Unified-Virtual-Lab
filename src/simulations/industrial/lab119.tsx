import * as K from '../workshop/instruments'
import { solvay } from './models'
import './process.css'
const stages = ['Carbonation', 'Soda ash', 'Limestone', 'Recovery']
const equations = [
  'NaCl + NH3 + CO2 + H2O -> NaHCO3 + NH4Cl',
  '2NaHCO3 -> Na2CO3 + CO2 + H2O',
  'CaCO3 -> CaO + CO2',
  '2NH4Cl + Ca(OH)2 -> 2NH3 + CaCl2 + 2H2O',
]
export default K.investigation({
  activity: 'ACT-119',
  source: 'Chemistry 12 §3.3.6 · Activity 3.10, pp. 170–172',
  notes:
    'Steady-state model per cycle with complete stoichiometric conversion and excess water. Quantities in mol unless marked otherwise. Recovered ammonia plus fresh replacement meets the entire demand. Unrecovered ammonia is a separate loss. Carbon dioxide from bicarbonate decomposition is fully returned. Rounded molar masses.',
  fields: [
    K.whole('salt', 'Sodium chloride (mol)', 12, 2, 40),
    K.whole('stone', 'Limestone (mol)', 8, 1, 20),
    K.whole('recycle', 'Ammonia recovered (%)', 75, 0, 100),
    K.choice('stage', 'Inspect reaction', [
      'Carbonation',
      'Bicarbonate decomposition',
      'Limestone decomposition',
      'Ammonia recovery',
    ]),
  ],
  cases: [
    ['Salt limited', {}, 'Record the mass of soda ash and unused feed.'],
    ['Limestone limited', { salt: 24 }, 'Explain why doubling salt did not double production.'],
  ],
  metric: 'Soda ash (g)',
  predict: 'Does recovering more ammonia increase soda output if replacement is unlimited?',
  conclude:
    'Which species cancel from the overall reaction? What changes once limestone becomes limiting?',
  view(p) {
    const r = solvay(p),
      limiting = p.salt === 2 * p.stone ? 'Balanced' : r.saltLeft ? 'Limestone' : 'Salt'
    return {
      readings: {
        'Soda ash (g)': K.fmt(r.soda),
        'Calcium chloride (g)': K.fmt(r.chloride),
        'Feed limit': limiting,
        'Salt left (mol)': K.fmt(r.saltLeft),
        'Limestone left (mol)': K.fmt(r.stoneLeft),
        'Returned ammonia (mol)': K.fmt(r.recovered),
        'Fresh ammonia (mol)': K.fmt(r.makeup),
      },
      challenge: K.task(
        'Produce 1,060 g of soda ash with no feed surplus and at most 1 mol of fresh ammonia.',
        'Match two moles of salt to each mole of limestone and recover at least 95% of the ammonia.',
        'Ten moles of product consume twenty moles of salt and ten of limestone. Recovery reduces fresh demand.',
        r.extent === 10 && !r.saltLeft && !r.stoneLeft && r.makeup <= 1,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Scene label="Carbonation, soda ash output and two recycling loops" height={314}>
            <rect x="6" y="6" width="428" height="246" fill="#153249" rx="16" />
            <path
              d="M102 77V43H339V77"
              fill="none"
              stroke="#ffbf87"
              strokeWidth="3"
              className="industrial-flow"
            />
            <path
              d="M337 116V152H103V116"
              fill="none"
              stroke="#92dfce"
              strokeWidth="3"
              className="industrial-flow"
            />
            <path
              d="M101 182V163H51V116"
              fill="none"
              stroke="#92dfce"
              strokeWidth="3"
              className="industrial-flow"
            />
            <path
              d="M171 90H250V50H415V210H406"
              fill="none"
              stroke="#7ab8ff"
              strokeWidth="3"
              className="industrial-flow"
            />
            <K.Arrow x={206} y={90} u={230} v={90} color="#7ab8ff" />
            <text className="light" x="220" y="78" textAnchor="middle">
              NH₄Cl
            </text>
            <K.Arrow x={171} y={213} u={268} v={213} color="#ffe1ac" />
            <text className="light" x="220" y="204" textAnchor="middle">
              Ca(OH)₂
            </text>
            {p.recycle > 0 && (
              <path
                d="M337 189V174H25V110H43"
                fill="none"
                stroke="#c5aaff"
                strokeWidth="3"
                className="industrial-flow"
              />
            )}
            {['Bicarbonate · ' + r.bicarbonate + ' mol', 'CO₂ return · ' + r.extent + ' mol'].map(
              (label, i) => (
                <text key={label} className="light" textAnchor="middle" x="220" y={i ? 143 : 31}>
                  {label}
                </text>
              ),
            )}
            {['Carbonator', 'Soda ash', 'Limestone', 'NH₃ return'].map((name, i) => {
              const x = i % 2 ? 337 : 102,
                y = i < 2 ? 88 : 210
              return (
                <g key={name} transform={'translate(' + x + ' ' + y + ')'}>
                  <rect
                    x="-69"
                    y="-28"
                    width="138"
                    height="56"
                    rx="11"
                    fill={p.stage === i ? '#7756b0' : '#236165'}
                    stroke={p.stage === i ? '#eadfff' : '#68c4b7'}
                    strokeWidth="2"
                  />
                  <text className="light" textAnchor="middle" y="-4">
                    {name}
                  </text>
                  <text className="light" textAnchor="middle" y="17">
                    {
                      [
                        r.bicarbonate + ' mol salt',
                        r.soda + ' g',
                        r.extent + ' mol',
                        K.fmt(r.recovered) + ' mol',
                      ][i]
                    }
                  </text>
                </g>
              )
            })}
            <K.Arrow x={198} y={43} u={225} v={43} color="#ffbf87" />
            <K.Arrow x={228} y={152} u={201} v={152} color="#92dfce" />
            <K.Rail name="salt" label="Salt mol" value={p.salt} min={2} max={40} y={282} />
          </K.Scene>
          <K.Pick name="stage" items={stages} />
          <div className="bench-eq">
            <K.Formula tex={'\\ce{' + equations[p.stage] + '}'} />
          </div>
          <K.Note>
            {
              [
                'Carbonation yields bicarbonate and ammonium chloride. Bicarbonate separates as a solid.',
                'Two bicarbonate units give one soda unit and release carbon dioxide for reuse.',
                'Limestone supplies the rest of the carbon dioxide. Lime reacts with water to supply calcium hydroxide.',
                'Calcium hydroxide frees ammonia from ammonium chloride. The purple line returns recovered ammonia to the carbonator.',
              ][p.stage]
            }{' '}
            Fresh ammonia needed · {K.fmt(r.makeup)} mol.
          </K.Note>
          <div className="bench-eq">
            <K.Formula tex="\ce{2NaCl + CaCO3 -> Na2CO3 + CaCl2}" />
          </div>
          <K.Actions
            items={[
              ['Match salt to stone', { salt: 2 * p.stone }],
              ['Full recovery', { recycle: 100 }],
              ['No recovery', { recycle: 0 }],
            ]}
          />
          <K.Trend
            title="Soda ash (g)"
            axis="Salt input (mol)"
            min={2}
            max={40}
            discrete
            value={p.salt}
            set={['Change feed', 'salt']}
            curves={[
              ['Actual', (x) => solvay(p, x).soda],
              ['Unlimited limestone', (x) => 53 * x],
            ]}
          />
        </div>
      ),
    }
  },
})
