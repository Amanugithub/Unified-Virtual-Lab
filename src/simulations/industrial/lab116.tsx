import * as K from '../workshop/instruments'
import { equilibrium } from './models'
export default K.investigation({
  activity: 'ACT-116',
  source: 'Chemistry 11 §§5.2.4–5.2.7 · Chemistry 12 §§3.3.1 and 3.3.4',
  notes:
    'Closed ideal gas mixture at fixed temperature in each trial. Concentrations are normalized to 1 mol/L. The equilibrium constant is a classroom input. The table uses concentrations, the graph uses amounts. The piston represents a chosen volume, not an industrial operating setting. A catalyst changes the approach time only.',
  fields: [
    K.choice('kind', 'Equilibrium', ['Haber', 'Contact']),
    K.field('volume', 'Volume (L)', 2, 1, 10, 0.1),
    K.field('left', 'First reactant (mol)', 2, 0.1, 8, 0.1),
    K.field('right', 'Second reactant (mol)', 6, 0.1, 12, 0.1),
    K.field('product', 'Initial product (mol)', 0, 0, 10, 0.1),
    K.field('constant', 'Equilibrium constant', 1, 0.1, 10, 0.1),
  ],
  cases: [
    ['Compact vessel', {}, 'Record the final amount of ammonia.'],
    ['Expanded vessel', { volume: 4 }, 'Compare product amounts after expansion.'],
  ],
  metric: 'Final product (mol)',
  predict: 'Which side of this equation has fewer gas molecules?',
  conclude:
    'Compare the direction predicted by the initial quotient with the sign of the change row. What happens after compression?',
  view(p) {
    const r = equilibrium(p),
      x = 93 + 30 * p.volume
    const direction = r.extent > 0 ? 'Forward' : r.extent < 0 ? 'Reverse' : 'Balanced'
    return {
      readings: {
        'Final product (mol)': K.fmt(r.final[2]),
        'Initial quotient': K.fmt(r.quotient),
        Direction: direction,
        'Extent (mol)': K.fmt(r.extent),
        'Product concentration (mol/L)': K.fmt(r.final[2] / p.volume),
      },
      challenge: K.task(
        'Make the Contact equilibrium shift toward the reactants.',
        'Select Contact, add product and reduce the amount of oxygen. Aim for a quotient above the constant.',
        'A quotient above the equilibrium constant drives the net reaction in reverse.',
        p.kind === 1 && r.extent < 0,
      ),
      scene: (
        <div className="math-view workshop">
          <div className="bench-eq">
            <K.Formula tex={'\\ce{' + r.reaction.formula + '}'} />
          </div>
          <K.Scene
            label="Volume piston and initial, change and equilibrium concentrations"
            height={325}
          >
            <rect x="26" y="15" width="389" height="83" rx="12" fill="#17384c" />
            <rect x="32" y="21" width={x - 32} height="71" rx="6" fill="#205465" />
            {r.final.map((n, i) =>
              K.range(Math.round(5 * n)).map((j) => (
                <circle
                  key={i + '-' + j}
                  cx={41 + (((j * 47 + 29 * i) % 103) / 103) * (x - 55)}
                  cy={29 + ((j * 31 + i * 18) % 56)}
                  r="3.5"
                  fill={['#86efce', '#c2adff', '#ffb272'][i]}
                />
              )),
            )}
            <path d={'M' + x + ' 56H424'} stroke="#829fae" strokeWidth="10" />
            <rect x={x - 5} y="20" width="10" height="73" fill="#c5dbe3" />
            <K.Handle label="Move piston" x={x} y={56} move={(u) => ({ volume: (u - 93) / 30 })} />
            <K.Text x={62} y={132}>
              mol/L
            </K.Text>
            {r.reaction.species.map((s, i) => (
              <g key={s}>
                <circle
                  cx={128 + 102 * i}
                  cy="127"
                  r="6"
                  fill={['#2eaa8e', '#9673de', '#e88d41'][i]}
                />
                <K.Text x={163 + 102 * i} y={132}>
                  {s}
                </K.Text>
              </g>
            ))}
            {[r.initial, r.change, r.final].map((row, i) => (
              <g key={i} transform={'translate(0 ' + (144 + 39 * i) + ')'}>
                <rect
                  x="12"
                  width="416"
                  height="35"
                  rx="8"
                  fill={i === 2 ? '#36ab93' : '#7297b7'}
                  opacity=".16"
                />
                <K.Text x={63} y={23}>
                  {['Initial', 'Change', 'Final'][i]}
                </K.Text>
                {row.map((n, j) => (
                  <K.Text key={j} x={162 + j * 102} y={23}>
                    {i === 1 && n > 0 ? '+' : ''}
                    {(n / p.volume).toFixed(3)}
                  </K.Text>
                ))}
              </g>
            ))}
            <K.Rail name="volume" label="Litres" value={p.volume} min={1} max={10} y={295} />
          </K.Scene>
          <K.Actions
            items={[
              ['Haber feed', { kind: 0, left: 2, right: 6, product: 0 }],
              ['Contact feed', { kind: 1, left: 4, right: 2, product: 0 }],
              ['Product rich', { product: 8, left: 1, right: 1 }],
            ]}
          />
          <div className="bench-eq">
            <K.Formula
              tex={
                p.kind
                  ? 'Q_c=\\frac{[SO_3]^2}{[SO_2]^2[O_2]}'
                  : 'Q_c=\\frac{[NH_3]^2}{[N_2][H_2]^3}'
              }
            />
          </div>
          <K.Note>
            Initial quotient {K.fmt(r.quotient)} · constant {p.constant} · {direction}. Drag the
            piston to change volume. Each column adds the initial concentration to its signed
            change. The dots approximate final amounts.
          </K.Note>
          <K.Trend
            title="Equilibrium amount (mol)"
            axis="Volume (L)"
            min={1}
            max={10}
            value={p.volume}
            set={['Set volume', 'volume']}
            curves={[
              [r.reaction.species[2], (v) => equilibrium(p, v).final[2]],
              [r.reaction.species[0], (v) => equilibrium(p, v).final[0]],
            ]}
          />
        </div>
      ),
    }
  },
})
