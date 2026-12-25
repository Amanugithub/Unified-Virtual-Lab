import * as K from './bench'
import * as M from './chemistry'
export default K.investigation({
  activity: 'ACT-85',
  source: 'Chemistry 12 §2.1.3',
  notes:
    'Two acidic ionic reactions with iron(II) and an alkaline sulfite example. The metal atom counts are linked on both sides. Multiples of the simplest solution are allowed and flagged.',
  fields: [
    K.whole('oxidant', 'Oxidant coefficient', 1, 1, 3),
    K.choice('kind', 'Reaction', [
      'Acidic permanganate',
      'Acidic dichromate',
      'Alkaline permanganate',
    ]),
    K.whole('water', 'Water coefficient', 1, 0, 21),
    { ...K.whole('protons', 'Protons on left', 1, 0, 42), visibleWhen: (p) => p.kind !== 2 },
    { ...K.whole('iron', 'Iron(II) coefficient', 1, 1, 18), visibleWhen: (p) => p.kind !== 2 },
    { ...K.whole('sulfite', 'Sulfite coefficient', 1, 1, 9), visibleWhen: (p) => p.kind === 2 },
    { ...K.whole('hydroxide', 'Hydroxide on right', 1, 0, 12), visibleWhen: (p) => p.kind === 2 },
  ],
  cases: [
    ['Permanganate ion', {}, 'Identify the change in oxidation number for manganese.'],
    ['Dichromate ion', { kind: 1 }, 'Count both chromium atoms before comparing electron demand.'],
  ],
  metric: 'Electrons needed',
  predict: 'Which way does electron demand change when one dichromate replaces one permanganate?',
  conclude: 'Why must both atom and charge differences reach zero?',
  view(p) {
    if (p.kind === 2) {
      const r = M.alkaline(p)
      return {
        readings: {
          'Electrons needed': K.fmt(r.needed),
          'Electrons supplied': K.fmt(r.supplied),
          'O difference': K.fmt(r.oxygen),
          'H difference': K.fmt(r.hydrogen),
          'Charge difference': K.fmt(r.imbalance),
          Equation: r.balanced ? 'Balanced' : 'Unbalanced',
        },
        challenge: K.task(
          'Balance permanganate and sulfite in base.',
          'Use six electrons to join the half-reactions.',
          'Two reductions and three oxidations transfer six electrons.',
          r.balanced,
        ),
        scene: (
          <div className="math-view workshop">
            <div className="bench-eq">
              <K.Formula
                tex={p.oxidant + 'MnO_4^-+' + p.sulfite + 'SO_3^{2-}+' + p.water + 'H_2O'}
              />
              <br />
              <K.Formula
                tex={
                  '\\rightarrow ' +
                  p.oxidant +
                  'MnO_2+' +
                  p.sulfite +
                  'SO_4^{2-}+' +
                  p.hydroxide +
                  'OH^-'
                }
              />
            </div>
            <K.Scene label="Alkaline reaction coefficients" height={200}>
              <K.Rail name="oxidant" label="Oxidant" min={1} max={3} value={p.oxidant} y={27} />
              <K.Rail name="sulfite" label="Sulfite" min={1} max={9} value={p.sulfite} y={75} />
              <K.Rail name="water" label="Water" min={0} max={21} value={p.water} y={123} />
              <K.Rail
                name="hydroxide"
                label="Hydroxide"
                min={0}
                max={12}
                value={p.hydroxide}
                y={171}
              />
            </K.Scene>
            <K.Meter
              items={[
                ['O atoms', r.oxygen],
                ['H atoms', r.hydrogen],
                ['Charge', r.imbalance],
                ['Excess e⁻', r.supplied - r.needed],
              ]}
            />
            <p>
              {r.balanced
                ? 'All differences vanish.'
                : r.supplied !== r.needed
                  ? 'Each sulfur loses two electrons. Each manganese gains three. Match the electron counts first.'
                  : 'Now adjust water on the left and hydroxide on the right.'}
            </p>
            <K.Explain title="Reduction in base" tex="MnO_4^-+2H_2O+3e^-\rightarrow MnO_2+4OH^-">
              Balance manganese first. Add water and hydroxide to balance hydrogen and oxygen.
            </K.Explain>
            <K.Explain
              title="Oxidation in base"
              tex="SO_3^{2-}+2OH^-\rightarrow SO_4^{2-}+H_2O+2e^-"
            >
              Scale to cancel electrons and then remove the water and hydroxide shared by both
              sides.
            </K.Explain>
          </div>
        ),
      }
    }
    const r = M.redox(p),
      coef = (n: number) => (n === 1 ? '' : String(n)),
      ion = p.kind ? 'Cr_2O_7^{2-}' : 'MnO_4^-',
      product = p.kind ? 'Cr^{3+}' : 'Mn^{2+}'
    return {
      readings: {
        'Electrons needed': K.fmt(r.e * p.oxidant),
        'Electrons supplied': K.fmt(p.iron),
        'O difference': K.fmt(r.oxygen),
        'H difference': K.fmt(r.hydrogen),
        'Charge difference': K.fmt(r.imbalance),
        Equation: r.balanced ? (p.oxidant === 1 ? 'Simplest' : 'Balanced multiple') : 'Unbalanced',
      },
      challenge: K.task(
        'Balance the dichromate reaction in smallest whole numbers.',
        'Match oxygen first, then hydrogen, then the electrons.',
        'With one dichromate, six iron ions supply six electrons.',
        p.kind === 1 && r.balanced && p.oxidant === 1,
      ),
      scene: (
        <div className="math-view workshop">
          <div className="bench-eq">
            <K.Formula
              tex={
                coef(p.oxidant) + ion + '+' + coef(p.protons) + 'H^++' + coef(p.iron) + 'Fe^{2+}'
              }
            />
            <br />
            <K.Formula
              tex={
                '\\longrightarrow ' +
                coef(p.oxidant * r.n) +
                product +
                '+' +
                coef(p.water) +
                'H_2O+' +
                coef(p.iron) +
                'Fe^{3+}'
              }
            />
          </div>
          <K.Scene label="Drag the stoichiometric coefficients" height={228}>
            {['Water', 'Protons', 'Iron(II)'].map((s, i) => (
              <K.Rail
                key={s}
                name={['water', 'protons', 'iron'][i]}
                label={s}
                min={i === 2 ? 1 : 0}
                max={[21, 42, 18][i]}
                value={[p.water, p.protons, p.iron][i]}
                y={32 + 45 * i}
              />
            ))}
            {K.range(18).map((i) => (
              <g key={i}>
                <circle
                  cx={24 + i * 23}
                  cy="167"
                  r="8"
                  stroke={K.violet}
                  fill={i < p.iron ? K.violet : 'white'}
                />
                <circle
                  cx={24 + i * 23}
                  cy="190"
                  r="8"
                  stroke={K.green}
                  fill={i < r.e * p.oxidant ? K.green : 'white'}
                />
              </g>
            ))}
          </K.Scene>
          <p>
            Purple electrons are supplied by iron. Green marks those needed for reduction.
            Differences below are left minus right.
          </p>
          <K.Meter
            items={[
              ['O atoms', r.oxygen],
              ['H atoms', r.hydrogen],
              ['Charge', r.imbalance],
            ]}
          />
          <p className="bench-note">
            {r.oxygen
              ? 'Match oxygen using water.'
              : r.hydrogen
                ? 'Now count two hydrogen atoms per water molecule.'
                : r.transfer
                  ? 'Match the electron rows by changing iron.'
                  : p.oxidant > 1
                    ? 'Balanced. Reduce all coefficients by the oxidant coefficient.'
                    : 'Atoms and charge balance in lowest terms.'}
          </p>
          <K.Actions
            items={[
              ['Balance oxygen', { water: r.o * p.oxidant }],
              ['Match hydrogen', { protons: 2 * p.water }],
              ['Reset coefficients', { oxidant: 1, water: 0, protons: 0, iron: 1 }],
            ]}
          />
          <K.Explain
            title="Check the reduction half"
            tex={
              ion +
              '+' +
              2 * r.o +
              'H^++' +
              r.e +
              'e^-\\rightarrow ' +
              coef(r.n) +
              product +
              '+' +
              r.o +
              'H_2O'
            }
          >
            Multiply the oxidation half by the electron demand before adding. Cancel equal electron
            counts.
          </K.Explain>
          <K.Explain
            title="Connect the model"
            tex={'\\mathrm{Fe}^{2+}\\rightarrow\\mathrm{Fe}^{3+}+e^-'}
          >
            Manganese gains five electrons. Two chromium atoms each gain three. The iron coefficient
            must supply all of those electrons.
          </K.Explain>
        </div>
      ),
    }
  },
})
