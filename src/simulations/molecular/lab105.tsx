import * as K from '../workshop/instruments'
import { discharge } from './models'
export default K.investigation({
  activity: 'ACT-105',
  source: 'Chemistry 12 §§2.2.1–2.2.3 · Experiment 2.2',
  notes:
    'Virtual comparison only. Limiting textbook cases assume excess reactants, separated products, one reaction per electrode and 100% current efficiency. Real selectivity also depends on the electrode surface and overpotential. Bubbles and electrode thickness are schematic.',
  fields: [
    K.choice('solution', 'Aqueous electrolyte', [
      'Copper sulfate',
      'Dilute sodium chloride',
      'Concentrated sodium chloride',
    ]),
    {
      ...K.choice('anode', 'Anode material', ['Graphite', 'Copper']),
      visibleWhen: (p) => !p.solution,
    },
    K.whole('charge', 'Charge passed (C)', 100, 0, 300),
  ],
  cases: [
    ['Inert anode', {}, 'Compare the amounts of copper deposited and oxygen evolved.'],
    ['Soluble anode', { anode: 1 }, 'Compare copper lost with copper gained.'],
  ],
  metric: 'Anode amount (mmol)',
  predict: 'Does changing only the anode change what is deposited at the cathode?',
  conclude: 'Why can equal charge give different amounts of product at the two electrodes?',
  view(p) {
    const r = discharge(p),
      width = p.charge / 24
    return {
      readings: {
        Cathode: r.cathode,
        Anode: r.anode,
        'Electrons (mmol)': K.fmt(r.electrons),
        'Cathode amount (mmol)': K.fmt(r.cathodeAmount),
        'Anode amount (mmol)': K.fmt(r.anodeAmount),
      },
      challenge: K.task(
        'Find a chloride trial producing twice as much hydrogen as oxygen, with at least 1 mmol of hydrogen.',
        'Select the dilute solution. Pass enough charge for 2 mmol of electrons.',
        'Hydrogen needs two electrons per molecule and oxygen formation releases four.',
        p.solution === 1 && r.cathodeAmount >= 1,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Play
            name="electrolysis"
            param="charge"
            value={p.charge}
            end={300}
            step={1}
            duration={12}
          />
          <K.Scene height={305} label="Electrolytic cell with negative cathode and positive anode">
            <path d="M100 95V32H340V95" fill="none" stroke="#688d9c" strokeWidth="4" />
            <rect x="164" y="13" width="112" height="38" rx="10" fill="#1a4756" />
            <text className="light" textAnchor="middle" x="220" y="38">
              − DC +
            </text>
            <path
              d="M34 75V210Q34 220 44 220H396Q406 220 406 210V75"
              fill="none"
              stroke="#79a1a5"
              strokeWidth="6"
            />
            <rect
              x="37"
              y="113"
              width="366"
              height="104"
              rx="5"
              fill={r.copper ? '#3595ee' : '#60ccba'}
              opacity=".38"
            />
            {[100, 340].map((x, i) => {
              const metal = i ? r.active : r.copper
              return (
                <g key={x}>
                  <rect
                    x={x - 12}
                    y="64"
                    width="24"
                    height={metal ? 49 : 128}
                    rx="4"
                    fill={metal ? '#bc6342' : '#394658'}
                  />
                  {metal ? (
                    <rect
                      x={x - 12 + (i ? width / 2 : -width / 2)}
                      y="113"
                      width={24 + (i ? -width : width)}
                      height="79"
                      fill="#db804d"
                    />
                  ) : (
                    K.range(Math.ceil((i ? r.anodeAmount : r.cathodeAmount) * 13)).map((j) => (
                      <circle
                        key={j}
                        cx={x + (j % 2 ? 1 : -1) * (19 + ((j * 13) % 26))}
                        cy={196 - ((j * 23 + p.charge * 1.4) % 79)}
                        r={3 + (j % 3)}
                        stroke="#508fa3"
                        fill="#effffc"
                        opacity=".85"
                      />
                    ))
                  )}
                  <K.Text x={x} y={245}>
                    {i ? r.anode : r.cathode}
                  </K.Text>
                </g>
              )
            })}
            <K.Text x={220} y={88}>
              Cathode − / + Anode
            </K.Text>
            <K.Arrow x={194} y={154} u={140} v={154} />
            <K.Arrow x={246} y={154} u={300} v={154} color={K.violet} />
            <K.Text x={170} y={143}>
              {r.copper ? 'Cu²⁺' : 'Na⁺'}
            </K.Text>
            <K.Text x={270} y={143}>
              {r.copper ? 'SO₄²⁻' : 'Cl⁻'}
            </K.Text>
            <K.Rail name="charge" label="Charge C" value={p.charge} min={0} max={300} y={275} />
          </K.Scene>
          <K.Actions
            items={[
              ['Copper transfer', { solution: 0, anode: 1 }],
              ['Dilute salt', { solution: 1 }],
              ['Concentrated salt', { solution: 2 }],
            ]}
          />
          <K.Note>
            {r.copper
              ? r.active
                ? 'The copper anode replaces copper ions as fast as the cathode consumes them.'
                : 'Copper ions gain electrons. At the inert anode, water is oxidized instead of sulfate.'
              : 'Sodium ions migrate toward the cathode, but water is reduced there. ' +
                (r.chloride
                  ? 'High chloride concentration favours chlorine in this model.'
                  : 'In this dilute limit water oxidation gives oxygen.')}
          </K.Note>
          <div className="bench-eq">
            Reduction <K.Formula tex={'\\ce{' + r.reduction + '}'} />
          </div>
          <div className="bench-eq">
            Oxidation <K.Formula tex={'\\ce{' + r.oxidation + '}'} />
          </div>
        </div>
      ),
    }
  },
})
