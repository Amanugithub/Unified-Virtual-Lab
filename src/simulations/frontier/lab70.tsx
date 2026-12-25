import * as K from '../studio/kit'
import * as M from './chemistry'

function display(p: K.Inputs) {
  const r = M.buffer(p)

  return {
    scene: (
      <div className="math-view">
        <K.Scene label="Prepare one litre with weak acid and conjugate base" height={144}>
          {[p.acid, p.salt].map((v, i) => (
            <g key={i}>
              <path
                d={'M' + (43 + 214 * i) + ' 19v94h140V19'}
                fill="white"
                stroke="#53857b"
                strokeWidth="3"
              />
              <rect
                x={45 + 214 * i}
                width="136"
                y={112 - 4.4 * v}
                height={4.4 * v}
                fill={i ? K.violet : K.green}
                opacity=".6"
              />
              <K.Handle
                label={i ? 'Conjugate base amount' : 'Weak acid amount'}
                x={113 + 214 * i}
                y={112 - 4.4 * v}
                move={(_, y) => ({ [i ? 'salt' : 'acid']: (112 - y) / 4.4 })}
              />
              <text x={113 + 214 * i} y="135" textAnchor="middle">
                {i ? 'Salt' : 'Acid'} · {v} mmol
              </text>
            </g>
          ))}
        </K.Scene>
        <p>
          Drag to set the initial amounts. Add strong acid or base and inspect the equilibrium
          amounts below.
        </p>
        <K.Bars
          ceiling={p.acid + p.salt}
          items={[
            ['Weak acid (mmol)', r.acid],
            ['Conjugate base (mmol)', r.base],
          ]}
        />
        <K.Actions
          items={[
            ['Water only', { acid: 0, salt: 0 }],
            ['Balanced pair', { acid: 10, salt: 10 }],
            ['Remove titrant', { dose: 0 }],
            ['Add 1 mmol acid', { dose: p.dose - 1 }],
            ['Add 1 mmol base', { dose: p.dose + 1 }],
          ]}
        />
        <K.Trend
          title="Equilibrium pH"
          axis="Net strong base (mmol)"
          min={-25}
          max={25}
          value={p.dose}
          curves={[
            ['Mixture', (d) => M.buffer(p, d).ph],
            ['Water alone', (d) => M.buffer({ ...p, acid: 0, salt: 0 }, d).ph],
          ]}
          set={['Dose here', 'dose']}
        />
        <K.Explain title="Where buffering works" tex="0.1\le [A^-]/[HA]\le 10">
          Look for a shallow slope within roughly one pH unit of the acid pKa. Double both amounts
          and compare the dose needed to leave this region.
        </K.Explain>
      </div>
    ),
    readings: {
      pH: r.ph.toFixed(2),
      'Change from start': (r.ph - M.buffer(p, 0).ph).toFixed(3),
      'Weak acid (mmol)': K.fmt(r.acid),
      'Base (mmol)': K.fmt(r.base),
      'pH change in water': (M.buffer({ ...p, acid: 0, salt: 0 }).ph - 7).toFixed(3),
    },
    challenge: K.task(
      'Overcome a buffer containing both components and reach pH 10 or more.',
      'Add more strong base than the starting weak acid.',
      'After neutralisation, excess hydroxide largely sets the pH.',
      p.acid > 0 && p.salt > 0 && r.ph >= 10,
    ),
  }
}
const lab = K.investigation({
  activity: 'ACT-70',
  source: 'Chemistry 12 §1.3.2 · Common ions and buffer capacity',
  notes:
    'Ideal monoprotic equilibrium at 25 °C in one litre. Charge balance includes water, salt and strong titrant. The log ratio uses equilibrium concentrations.',
  fields: [
    K.field('acid', 'Weak acid (mmol)', 10, 0, 20, 0.5),
    K.field('salt', 'Conjugate base (mmol)', 10, 0, 20, 0.5),
    K.field('dose', 'Strong base minus acid (mmol)', 0, -25, 25, 0.1),
    K.field('pka', 'Acid pKa', 4.76, 3, 8, 0.01),
  ],
  cases: [
    ['Balanced buffer', {}, 'Record both species and the pH with no titrant.'],
    [
      'Base challenge',
      { dose: 5 },
      'Add 5 mmol of base. Which component consumes it? Compare with water alone.',
    ],
  ],
  metric: 'pH',
  predict: 'What protects the pH after adding a small amount of base?',
  conclude: 'Explain the response near exhaustion of one buffer component.',
  view: (p) => display(p),
})
export default lab
