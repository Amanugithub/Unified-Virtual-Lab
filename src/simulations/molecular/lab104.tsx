import * as K from '../workshop/instruments'
import { reactions, transfer } from './models'
export default K.investigation({
  activity: 'ACT-104',
  source: 'Chemistry 12 §§1.1.1–1.1.3 · Acid–base concepts, pp. 3–14',
  notes:
    'Stoichiometric bookkeeping for selected reaction events. Progress is a fraction of the maximum 1:1 transfer in the chosen sample. It does not estimate equilibrium, pH or reaction rate. For water reacting with itself the two populations are labelled by role.',
  fields: [
    K.choice('example', 'Reactants', [
      'HCl and water',
      'Ammonia and water',
      'Boron trifluoride and ammonia',
      'Water and water',
    ]),
    K.choice('lens', 'Theory', ['Arrhenius', 'Brønsted–Lowry', 'Lewis']),
    K.whole('acid', 'Acid sample (mmol)', 4, 1, 10),
    K.whole('base', 'Base sample (mmol)', 6, 1, 10),
    K.whole('progress', 'Transfer progress (%)', 50, 0, 100),
  ],
  cases: [
    ['Hydronium formation', {}, 'Identify the proton acceptor.'],
    [
      'Lone pair donation',
      { example: 2, lens: 2 },
      'Count protons transferred when the new bond forms.',
    ],
  ],
  metric: 'Protons transferred (mmol)',
  predict: 'Can a base react with an acid without receiving a proton?',
  conclude: 'Which theory explains the bond between ammonia and boron trifluoride? Why?',
  view(p) {
    const r = transfer(p),
      ex = reactions[p.example],
      pair = p.lens === 2 || !r.proton
    const message = [
      [
        'Hydronium increases in water, so the solution becomes acidic.',
        'Ammonia increases the hydroxide concentration in water.',
        'This reaction has no aqueous hydronium or hydroxide change to classify. Try the Lewis model.',
        'Autoionization produces equal amounts of hydronium and hydroxide.',
      ][p.example],
      r.proton
        ? 'The acid donates a proton to the base. Compare the conjugate partners below.'
        : 'No proton changes hands. Switch to Lewis to explain this reaction.',
      r.proton
        ? 'The base supplies both electrons for its bond to the incoming proton.'
        : 'Nitrogen supplies the electron pair and electron-deficient boron accepts it.',
    ][p.lens]
    const x = pair ? 338 - (236 * p.progress) / 100 : 102 + (236 * p.progress) / 100
    return {
      readings: {
        Acid: ex.acid,
        Base: ex.base,
        'Transfer events (mmol)': K.fmt(r.extent),
        'Protons transferred (mmol)': K.fmt(r.protons),
        'Acid remaining (mmol)': K.fmt(r.acidLeft),
        'Base remaining (mmol)': K.fmt(r.baseLeft),
      },
      challenge: K.task(
        'Use Lewis theory to show at least 3 mmol of new bonds without a proton transfer.',
        'Look for an acid that contains no hydrogen and advance the transfer.',
        'A nitrogen lone pair forms the bond to boron.',
        p.lens === 2 && !r.proton && r.extent >= 3,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Play
            name="transfer"
            param="progress"
            value={p.progress}
            end={100}
            step={1}
            duration={6}
          />
          <div className="bench-eq">
            <K.Formula tex={'\\ce{' + ex.tex + '}'} />
          </div>
          <K.Scene height={220} label="Acid and base roles with direction of transfer">
            <K.Text x={220} y={28}>
              {pair ? 'Electron pair donation' : 'Proton transfer'}
            </K.Text>
            {[ex.acid, ex.base].map((name, i) => (
              <g key={i} transform={'translate(' + (i ? 379 : 61) + ' 98)'}>
                <circle r="40" fill={i ? '#235d68' : '#604898'} />
                <text className="light" textAnchor="middle" y="5">
                  {name}
                </text>
                <K.Text x={0} y={63}>
                  {i ? 'Base' : 'Acid'}
                </K.Text>
              </g>
            ))}
            <K.Arrow x={pair ? 330 : 110} y={98} u={pair ? 110 : 330} v={98} />
            <g
              transform={
                'translate(' + x + ' ' + (98 - 34 * Math.sin((Math.PI * p.progress) / 100)) + ')'
              }
            >
              {pair ? (
                [-6, 6].map((i) => <circle key={i} cx={i} r="5" fill={K.orange} />)
              ) : (
                <>
                  <circle r="14" fill="#bd492b" />
                  <text textAnchor="middle" className="light" y="5">
                    H⁺
                  </text>
                </>
              )}
            </g>
            <K.Rail
              name="progress"
              label="Transfer %"
              value={p.progress}
              min={0}
              max={100}
              y={192}
            />
          </K.Scene>
          <K.Pick name="lens" items={['Arrhenius', 'Brønsted–Lowry', 'Lewis']} />
          <K.Note>
            {message} {ex.why}
          </K.Note>
          {r.proton && (
            <div className="bench-eq">
              Conjugate base and acid{' '}
              <K.Formula tex={'\\ce{' + ex.conjugates.split(', ').join(' + ') + '}'} />
            </div>
          )}
          <K.Meter
            items={[
              ['Acid left (mmol)', r.acidLeft],
              ['Base left (mmol)', r.baseLeft],
              ['Reacted (mmol)', r.extent],
            ]}
          />
        </div>
      ),
    }
  },
})
