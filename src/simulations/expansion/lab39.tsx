import { investigation, choice, whole, Actions, Scene, task, Formula, green, violet } from './tools'
import { ionic, metals, nonmetals } from './electro'
export default investigation({
  activity: 'ACT-39',
  source: 'Chemistry 11 §2.2 · ionic bond formation and properties',
  notes:
    'Formal charge accounting for selected common ions. Formula units use the lowest whole ratio. Lattice and molten state drawings are schematic. This ionic model ignores covalent character and possible decomposition.',
  fields: [
    choice(
      'metal',
      'Electron donor',
      metals.map((v) => v[0]),
    ),
    choice(
      'nonmetal',
      'Electron acceptor',
      nonmetals.map((v) => v[0]),
    ),
    whole('positive', 'Number of cations', 1, 1, 6),
    whole('negative', 'Number of anions', 1, 1, 6),
    choice('field', 'Test electrodes', ['Disconnected', 'Negative left', 'Negative right']),
    choice('molten', 'State', ['Crystal', 'Molten model']),
  ],
  cases: [
    ['Salt crystal', {}, 'Record the ratio and conductivity.'],
    ['Molten salt', { molten: 1 }, 'Explain what can move after melting.'],
  ],
  metric: 'Conduction',
  predict: 'Does neutrality always require equal numbers of ions?',
  conclude: 'Explain how to balance magnesium nitride. Which particles carry charge in a melt?',
  view(p) {
    const r = ionic(p)
    return {
      challenge: task(
        'Build one neutral formula unit of magnesium nitride.',
        'Mg gives two electrons. Nitrogen takes three.',
        'Three donors transfer six electrons to two acceptors.',
        p.metal === 1 && p.nonmetal === 2 && p.positive === 3 && p.negative === 2,
      ),
      scene: (
        <div className="math-view">
          <strong>
            Electron transfer · {r.given} available, {r.needed} required
          </strong>
          <Scene
            label="Donor and acceptor rows with electron transfer and charge balance"
            height={243}
          >
            {[p.positive, p.negative].map((n, i) =>
              Array.from({ length: n }, (_, j) => {
                const x = 220 + (j - (n - 1) / 2) * 62,
                  y = i ? 175 : 54
                return (
                  <g key={i + '-' + j}>
                    <circle cx={x} cy={y} r="24" fill={i ? violet : green} />
                    <text x={x} y={y + 5} className="light" textAnchor="middle">
                      {i ? r.b : r.a}
                      <tspan dy="-6" fontSize="11">
                        {(i ? r.y : r.x) === 1 ? '' : i ? r.y : r.x}
                        {i ? '−' : '+'}
                      </tspan>
                    </text>
                  </g>
                )
              }),
            )}
            {Array.from({ length: Math.max(r.given, r.needed) }, (_, i) => (
              <circle
                key={i}
                cx={220 + (i - (Math.max(r.given, r.needed) - 1) / 2) * 20}
                cy="114"
                r="6"
                fill={i < Math.min(r.given, r.needed) ? '#157865' : 'white'}
                stroke={i < Math.min(r.given, r.needed) ? green : '#c45232'}
                strokeWidth="2"
              />
            ))}
            <text x="220" y="228" textAnchor="middle">
              {r.balanced
                ? 'Balanced · ' + (r.conducts ? 'mobile ions' : 'fixed ions')
                : 'Unmatched charges · ' + r.net}
            </text>
          </Scene>
          <Actions
            items={[
              ['Add cation', { positive: p.positive + 1 }],
              ['Add anion', { negative: p.negative + 1 }],
              ['Try Mg and N', { metal: 1, nonmetal: 2, positive: 1, negative: 1 }],
              ['Reduce to neutral ratio', { positive: r.positive, negative: r.negative }],
            ]}
          />
          {r.balanced ? (
            <>
              <strong>Test ion mobility</strong>
              <Actions
                items={[
                  [p.molten ? 'Freeze crystal' : 'Melt crystal', { molten: 1 - p.molten }],
                  ['Apply field', { field: 1 }],
                  ['Reverse field', { field: p.field === 2 ? 1 : 2 }],
                  ['Disconnect', { field: 0 }],
                ]}
              />
              <Scene label="Ion drift between test electrodes" height={172}>
                {[0, 1].map((i) => (
                  <g key={i}>
                    <rect x={i ? 402 : 18} y="24" rx="5" width="20" height="124" fill="#526978" />
                    <text x={i ? 412 : 28} y="90" textAnchor="middle" className="light">
                      {!p.field ? '' : p.field === i + 1 ? '−' : '+'}
                    </text>
                  </g>
                ))}
                {[r.positive, r.negative].map((n, i) =>
                  Array.from({ length: n * 3 }, (_, j) => {
                    const dx =
                      r.conducts && p.field ? (p.field === 1 ? -1 : 1) * (i ? -1 : 1) * 70 : 0
                    const x = 220 + ((j % n) - (n - 1) / 2) * 64 + (i ? 16 : -16)
                    const y = 25 + Math.floor(j / n) * 48 + i * 24
                    return (
                      <g
                        key={i + '-' + j}
                        className="ion-drift"
                        style={{ transform: 'translate(' + dx + 'px,0px)' }}
                      >
                        <circle cx={x} cy={y} r="11" fill={i ? violet : green} />
                        <text x={x} y={y + 5} textAnchor="middle" className="light">
                          {i ? '−' : '+'}
                        </text>
                      </g>
                    )
                  }),
                )}
              </Scene>
              <p>
                {!p.field
                  ? 'Connect the electrodes and compare both states.'
                  : r.conducts
                    ? 'Cations drift toward the negative electrode. Anions drift the other way.'
                    : 'The field is on. The ions stay at their lattice sites.'}
              </p>
              <Formula tex={'\\ce{' + r.formula + '}'} />
              <p>
                {p.positive !== r.positive
                  ? 'Your arrangement contains ' + p.positive / r.positive + ' formula units. '
                  : ''}
                {r.conducts
                  ? 'The ions can migrate in opposite directions.'
                  : 'Fixed ions cannot move through the crystal.'}
              </p>
            </>
          ) : (
            <p>
              Hollow circles mark unmatched electrons.{' '}
              {r.net > 0
                ? 'Increase acceptors or remove donors.'
                : 'Increase donors or remove acceptors.'}
            </p>
          )}
        </div>
      ),
      readings: {
        Formula: r.balanced ? r.formula : 'Unbalanced',
        'Net charge (e)': String(r.net),
        'Electrons matched': String(Math.min(r.given, r.needed)),
        Conduction: !r.balanced ? 'Balance first' : r.conducts ? 'Conducts' : 'Insulator',
      },
    }
  },
})
