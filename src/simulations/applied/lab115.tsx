import * as K from '../workshop/instruments'
import { routes, economy } from './models'
export default K.investigation({
  activity: 'ACT-115',
  source: 'Chemistry 12 §§5.4.1–5.4.2 · Activities 5.14–5.15 and iron oxide example, p. 279',
  notes:
    'Rounded atomic masses, stoichiometric reactants and complete conversion. Yield models recovery of the target. Unrecovered target is counted separately from by-products. Atom economy omits process energy, solvents, toxicity and upstream production.',
  fields: [
    K.choice(
      'route',
      'Balanced reaction',
      routes.map((r) => r.name),
    ),
    K.whole('feed', 'Total reactants (g)', 244, 10, 500),
    K.whole('yieldPct', 'Recovered yield (%)', 80, 0, 100),
  ],
  cases: [
    ['Iron with CO', {}, 'Measure how much reactant mass can become iron.'],
    ['Iron with hydrogen', { route: 1 }, 'Keep the total mass and recovery fraction fixed.'],
  ],
  metric: 'Recovered product (g)',
  predict: 'Can a reaction with 100% yield still form by-products?',
  conclude:
    'Which changes the atom economy, changing the reaction or collecting more of the product?',
  view(p) {
    const r = economy(p)
    const parts = [r.recovered, r.unrecovered, r.byproduct]
    return {
      readings: {
        Target: r.route.product,
        'Atom economy (%)': K.fmt(r.percent),
        'Theoretical product (g)': K.fmt(r.theoretical),
        'Recovered product (g)': K.fmt(r.recovered),
        'Unrecovered product (g)': K.fmt(r.unrecovered),
        'By-product (g)': K.fmt(r.byproduct),
        'Mass efficiency (%)': K.fmt(r.efficiency),
      },
      challenge: K.task(
        'Achieve 100% atom economy but only 75% mass efficiency.',
        'Find the equation with a single product. Set the recovery yield separately.',
        'All atoms enter the target, but only three quarters of it are recovered.',
        r.percent === 100 && p.yieldPct === 75,
      ),
      scene: (
        <div className="math-view workshop">
          <div className="bench-eq">
            <K.Formula tex={'\\ce{' + r.route.eq + '}'} />
          </div>
          <K.Scene
            label="Mass flow from reactants to recovered product, losses and by-product"
            height={290}
          >
            <K.Text x={220} y={27}>
              Reactants · {p.feed} g
            </K.Text>
            <rect x="28" y="42" width="384" height="23" rx="10" fill="#285479" />
            {parts.map((mass, i) => {
              const x = 28 + (384 * parts.slice(0, i).reduce((s, v) => s + v, 0)) / p.feed,
                w = (384 * mass) / p.feed,
                c = 80 + i * 140
              const color = ['#22a98d', '#886cd1', '#de8042'][i]
              return (
                <g key={i}>
                  {mass > 0 && (
                    <path
                      d={
                        'M' +
                        x +
                        ' 67h' +
                        w +
                        ' Q' +
                        (x + w) +
                        ' 110 ' +
                        (c + Math.min(52, w / 2)) +
                        ' 150H' +
                        (c - Math.min(52, w / 2)) +
                        'Q' +
                        x +
                        ' 110 ' +
                        x +
                        ' 67'
                      }
                      fill={color}
                      opacity=".6"
                    />
                  )}
                  <rect x={c - 55} y="150" width="110" height="6" fill={color} />
                  <K.Text x={c} y={180}>
                    {['Collected', 'Uncollected', 'By-product'][i]}
                  </K.Text>
                  <K.Text x={c} y={205}>
                    {K.fmt(mass)} g
                  </K.Text>
                </g>
              )
            })}
            <K.Rail name="yieldPct" label="Yield %" value={p.yieldPct} min={0} max={100} y={251} />
          </K.Scene>
          <K.Pick
            name="route"
            items={['Iron via CO', 'Iron via hydrogen', 'Limestone', 'Hydration']}
          />
          <K.Note>
            {r.route.product} accounts for {r.route.target} of {r.route.input} g per balanced
            reaction in mole quantities.{' '}
            {r.route.other === 'None'
              ? 'There is no stoichiometric by-product.'
              : 'The other product is ' + r.route.other.toLowerCase() + '.'}{' '}
            Move the yield slider and watch which masses stay fixed.
          </K.Note>
          <K.Trend
            title="Reactant mass used (%)"
            axis="Recovered yield (%)"
            max={100}
            value={p.yieldPct}
            set={['Set yield', 'yieldPct']}
            curves={[
              ['Mass efficiency', (x) => economy(p, x).efficiency],
              ['Atom economy', () => r.percent],
            ]}
          />
        </div>
      ),
    }
  },
})
