import * as K from './bench'
import * as M from './chemistry'
export default K.investigation({
  activity: 'ACT-83',
  source: 'Chemistry 12 §1.4',
  notes:
    'Ideal monovalent salts at 25 °C. Weak parent strengths are adjustable. Both hydrolysis equilibria and water autoionisation are solved by charge balance.',
  fields: [
    K.field('c', 'Salt (mol/L)', 0.1, 0.001, 0.5, 0.001),
    K.choice('kind', 'Parents, acid then base', [
      'Strong and strong',
      'Weak and strong',
      'Strong and weak',
      'Weak and weak',
    ]),
    {
      ...K.field('pka', 'Parent acid pKa', 4.76, 2, 10, 0.01),
      visibleWhen: (p) => p.kind === 1 || p.kind === 3,
    },
    {
      ...K.field('pkb', 'Parent base pKb', 4.75, 2, 10, 0.01),
      visibleWhen: (p) => p.kind === 2 || p.kind === 3,
    },
  ],
  cases: [
    ['Neutral salt', {}, 'Check the strong-parent control.'],
    ['Weak acid parent', { kind: 1 }, 'Inspect the predominant hydrolysis product.'],
  ],
  metric: 'pH',
  predict: 'Replace chloride with the conjugate base of a weak acid. How does pH change?',
  conclude: 'What makes a salt from two weak parents neutral?',
  view(p) {
    const r = M.salt(p)
    return {
      readings: {
        pH: K.fmt(r.ph),
        'Salt (mol/L)': K.fmt(p.c),
        'Hydronium (mol/L)': K.fmt(r.h),
        'Hydroxide (mol/L)': K.fmt(r.oh),
        'Weak acid formed (mol/L)': K.fmt(r.acid),
        'Weak base formed (mol/L)': K.fmt(r.base),
      },
      challenge: K.task(
        'Make both ions hydrolyse while keeping pH neutral.',
        'Match the two parent strength exponents.',
        'The two effects cancel in charge balance.',
        p.kind === 3 && Math.abs(r.ph - 7) < 0.001,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Scene label="Salt solution with a pH scale">
            <path
              d="M35 17V130Q35 150 55 150H167Q187 150 187 130V17"
              stroke="#588f91"
              strokeWidth="4"
              fill="white"
            />
            <rect
              x="38"
              y="55"
              width="146"
              height="92"
              rx="12"
              fill={r.ph > 7.001 ? '#cdc4ed' : r.ph < 6.999 ? '#fac8bd' : '#bce5da'}
            />
            {K.range(20).map((i) => (
              <text key={i} x={49 + (i % 5) * 28} y={75 + 21 * Math.floor(i / 5)}>
                {i % 2 ? '−' : '+'}
              </text>
            ))}
            <text x="302" y="53" textAnchor="middle">
              pH {K.fmt(r.ph)}
            </text>
            {K.range(14).map((i) => (
              <rect
                key={i}
                x={205 + 14 * i}
                y="77"
                width="14"
                height="20"
                fill={'hsl(' + i * 19 + ' 50% 50%)'}
              />
            ))}
            <path d={'M' + (205 + 14 * r.ph) + ' 73l-6 -10h12Z'} />
            <text x="302" y="128" textAnchor="middle">
              {r.ph > 7.001 ? 'Basic' : r.ph < 6.999 ? 'Acidic' : 'Near neutral'}
            </text>
            <K.Rail label="mol/L" name="c" min={0.001} max={0.5} value={p.c} />
          </K.Scene>
          <K.Actions
            items={[
              ['Sodium acetate', { kind: 1, pka: 4.76 }],
              ['Ammonium chloride', { kind: 2, pkb: 4.75 }],
              ['Ammonium acetate', { kind: 3, pka: 4.76, pkb: 4.75 }],
            ]}
          />
          <K.Formula
            tex={
              [
                '\\mathrm{NaCl}\\rightarrow Na^++Cl^-',
                'A^-+H_2O\\rightleftharpoons HA+OH^-',
                'BH^++H_2O\\rightleftharpoons B+H_3O^+',
                'BH^++A^-\\rightleftharpoons B+HA',
              ][p.kind]
            }
          />
          <K.Trend
            title="pH"
            axis="Concentration (mol/L)"
            min={0.001}
            max={0.5}
            value={p.c}
            set={['Dilute salt', 'c']}
            curves={[
              ['Salt', (c) => M.salt(p, c).ph],
              ['Neutral', () => 7],
            ]}
          />
          <K.Explain title="Connect the model" tex={'K_b(A^-)=K_w/K_a(HA)'}>
            An anion that accepts protons produces hydroxide. A cation that donates protons produces
            hydronium. With two weak parents compare their strengths.
          </K.Explain>
        </div>
      ),
    }
  },
})
