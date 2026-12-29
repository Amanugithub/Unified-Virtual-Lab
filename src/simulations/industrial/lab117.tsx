import * as K from '../workshop/instruments'
import { cell } from './models'
export default K.investigation({
  activity: 'ACT-117',
  source: 'Chemistry 12 §2.4 and §3.3.7 · Activities 2.7 and 3.11',
  notes:
    'Idealized industrial cell balances with excess feed. Aluminium uses a consumable carbon anode and assumes carbon dioxide only. The brine model uses a selective membrane. Unproductive charge is excluded from all product counts but still consumes energy. The model omits heat and other plant loads.',
  fields: [
    K.choice('kind', 'Industrial cell', ['Aluminium', 'Chlor-alkali']),
    K.field('charge', 'Electron amount (mol)', 6, 0, 24, 0.1),
    K.whole('efficiency', 'Current efficiency (%)', 90, 10, 100),
    K.field('voltage', 'Model voltage (V)', 4, 2, 6, 0.1),
  ],
  cases: [
    ['Reference charge', {}, 'Record the mass of aluminium.'],
    ['Double charge', { charge: 12 }, 'Compare mass and electrical energy.'],
  ],
  metric: 'Primary output (g)',
  predict: 'Does doubling the charge change the energy per gram?',
  conclude:
    'Compare the products at each electrode. Why does a membrane matter in the brine model?',
  view(p) {
    const r = cell(p),
      brine = !!p.kind
    const bubbles = Math.ceil(r.gas * 2)
    return {
      readings: {
        'Primary product': brine ? 'Sodium hydroxide' : 'Aluminium',
        'Primary output (g)': K.fmt(r.usefulMass),
        'Anode gas': brine ? 'Chlorine' : 'Carbon dioxide',
        'Anode gas (mol)': K.fmt(r.gas),
        'Hydrogen (mol)': K.fmt(r.hydrogen),
        'Electrical energy (kWh)': K.fmt(r.energy),
        'Unproductive electrons (mol)': K.fmt(r.loss),
      },
      challenge: K.task(
        'Account for 4 mol of hydrogen and 320 g of sodium hydroxide in the same trial.',
        'Switch to chlor-alkali. Try eight moles of electrons at full current efficiency.',
        'Each two productive electrons correspond to one hydrogen molecule and two hydroxide ions.',
        brine && Math.abs(r.hydrogen - 4) < 1e-7,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Play
            name="charge transfer"
            param="charge"
            value={p.charge}
            end={24}
            step={0.1}
            duration={13}
          />
          <K.Pick name="kind" items={['Aluminium cell', 'Membrane cell']} />
          <K.Scene
            height={277}
            label="Industrial cell showing electrode products and charge transport"
          >
            <path d="M94 82V23H346V82" stroke="#6d8ea2" fill="none" strokeWidth="6" />
            <rect x="161" y="8" width="118" height="33" rx="9" fill="#133f51" />
            <text className="light" x="220" textAnchor="middle" y="30">
              + DC −
            </text>
            <path d="M24 65V197H416V65" stroke="#53778a" strokeWidth="7" fill="none" />
            <rect
              x="28"
              y="89"
              width="384"
              height="105"
              fill={brine ? '#53b8d4' : '#ec9151'}
              opacity=".45"
            />
            {brine ? (
              <>
                <rect x="215" y="69" width="10" height="126" fill="#9375d2" />
                <K.Arrow x={166} y={141} u={273} v={141} />
                <K.Text x={184} y={127}>
                  Na⁺
                </K.Text>
              </>
            ) : (
              <rect x="28" y={194 - r.metal * 3} width="384" height={r.metal * 3} fill="#94aaba" />
            )}
            <rect
              x="72"
              y="54"
              width="44"
              height={brine ? 105 : 110 - 5 * r.gas}
              fill="#314657"
              rx="4"
            />
            {brine ? (
              <rect x="334" y="54" width="24" height="105" fill="#566e85" rx="4" />
            ) : (
              <path d="M346 55H420V198H28" fill="none" stroke="#334b5b" strokeWidth="8" />
            )}
            {[94, ...(brine ? [346] : [])].map((x) =>
              K.range(bubbles).map((i) => (
                <circle
                  key={x + '-' + i}
                  cx={x + (i % 2 ? 1 : -1) * (29 + ((i * 11) % 30))}
                  cy={156 - ((i * 19 + p.charge * 13) % 62)}
                  r={3 + (i % 3)}
                  stroke="#7595a0"
                  fill="#ecfcff"
                  opacity=".92"
                />
              )),
            )}
            <K.Text x={109} y={220}>
              {brine ? 'Chlorine' : 'Carbon dioxide'}
            </K.Text>
            <K.Text x={330} y={220}>
              {brine ? 'Hydrogen' : 'Aluminium'}
            </K.Text>
            <K.Rail name="charge" label="mol e⁻" min={0} max={24} value={p.charge} y={249} />
          </K.Scene>
          <div className="bench-eq">
            <K.Formula
              tex={
                brine ? '\\ce{2NaCl + 2H2O -> 2NaOH + H2 + Cl2}' : '\\ce{2Al2O3 + 3C -> 4Al + 3CO2}'
              }
            />
          </div>
          <K.Note>
            {brine
              ? 'Sodium ions cross the membrane. Water is reduced on the right, leaving hydroxide ions. The barrier separates the products.'
              : 'Aluminium ions gain three electrons each at the negative lining. Metal collects below the melt while the carbon anode is consumed.'}{' '}
            Compare the productive and lost charge.
          </K.Note>
          <K.Explain title="Follow the electrons">
            At the positive anode, oxidation releases electrons. At the negative cathode, reduction
            consumes them.
          </K.Explain>
          <div className="bench-eq">
            Anode{' '}
            <K.Formula tex={brine ? '\\ce{2Cl- -> Cl2 + 2e-}' : '\\ce{C + 2O^2- -> CO2 + 4e-}'} />
          </div>
          <div className="bench-eq">
            Cathode{' '}
            <K.Formula tex={brine ? '\\ce{2H2O + 2e- -> H2 + 2OH-}' : '\\ce{Al^3+ + 3e- -> Al}'} />
          </div>
          <K.Meter
            items={[
              ['Productive (mol)', p.charge - r.loss],
              ['Lost (mol)', r.loss],
            ]}
          />
          <K.Trend
            title="Primary output (g)"
            axis="Electrons (mol)"
            max={24}
            value={p.charge}
            set={['Set charge', 'charge']}
            curves={[
              ['Model cell', (x) => cell(p, x).usefulMass],
              ['Ideal cell', (x) => cell({ ...p, efficiency: 100 }, x).usefulMass],
            ]}
          />
        </div>
      ),
    }
  },
})
