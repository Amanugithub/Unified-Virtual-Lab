import * as K from './bench'
import * as M from './maths'
export default K.investigation({
  activity: 'ACT-89',
  source: 'Mathematics 12 Unit 5 · Business applications',
  notes:
    'Illustrative birr amounts with constant unit costs and all production sold. No taxation, financing, demand response or intermediate rounding. Break-even extends the business topic.',
  fields: [
    K.whole('asset', 'Equipment value (birr)', 10000, 1000, 50000),
    K.whole('year', 'Asset age (years)', 3, 0, 10),
    K.whole('rate', 'Declining rate (%)', 20, 1, 60),
    K.whole('units', 'Units sold', 40, 0, 200),
    K.whole('fixed', 'Fixed costs (birr)', 600, 0, 5000),
    K.whole('cost', 'Unit cost (birr)', 15, 1, 80),
    K.whole('price', 'List price (birr)', 30, 1, 100),
    K.whole('discount', 'Discount (%)', 0, 0, 80),
  ],
  cases: [
    ['Full price', {}, 'Compare revenue with total cost.'],
    ['Sale price', { discount: 20 }, 'Find the new minimum number of units for a profit.'],
  ],
  metric: 'Profit (birr)',
  predict: 'At unchanged sales volume what happens to profit after a 20% discount?',
  conclude: 'When is there no profitable sales volume?',
  view(p) {
    const r = M.business(p),
      first = r.threshold === null ? null : Math.floor(r.threshold + 1e-9) + 1
    return {
      readings: {
        'Straight-line value (birr)': K.fmt(M.asset(p).straight),
        'Declining value (birr)': K.fmt(M.asset(p).declining),
        'Profit (birr)': K.fmt(r.profit),
        'Revenue (birr)': K.fmt(r.revenue),
        'Expenses (birr)': K.fmt(r.expense),
        'Unit margin (birr)': K.fmt(r.margin),
        'Break-even units':
          r.threshold === null
            ? p.fixed === 0
              ? r.margin === 0
                ? 'All'
                : '0'
              : 'None'
            : K.fmt(r.threshold),
        'First profitable unit': first === null ? 'None' : String(first),
      },
      challenge: K.task(
        'Find the first profitable whole unit with at least 20% discount.',
        'Compare neighbouring sales counts just above the crossing.',
        'At the previous quantity the margin had not yet exceeded fixed costs.',
        p.discount >= 20 && r.profit > 0 && M.business(p, p.units - 1).profit <= 0,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Meter
            items={[
              ['Sales', r.revenue],
              ['Expenses', r.expense],
              ['Profit', r.profit],
            ]}
          />
          <K.Trend
            title="Business ledger (birr)"
            axis="Units sold"
            max={200}
            discrete
            value={p.units}
            set={['Sell units', 'units']}
            curves={[
              ['Revenue', (x) => M.business(p, x).revenue],
              ['Cost', (x) => M.business(p, x).expense],
              ['Profit', (x) => M.business(p, x).profit],
            ]}
          />
          <p className="bench-note">
            {r.profit === 0 ? 'Breaking even' : r.profit < 0 ? 'Loss' : 'Profit'} ·{' '}
            {K.fmt(Math.abs(r.profit))} birr.{' '}
            {first === null
              ? 'Review the unit margin.'
              : first > 200
                ? 'First profit lies outside this sales range.'
                : 'Drag the sales point across the intersection.'}
          </p>
          <K.Actions
            items={[
              ['Remove discount', { discount: 0 }],
              ['Cut price by 20%', { discount: 20 }],
              ['Sell one more', { units: Math.min(200, p.units + 1) }],
            ]}
          />
          <K.Scene label="Set selling price and variable cost" height={106}>
            <K.Rail name="price" label="Price" min={1} max={100} value={p.price} y={28} />
            <K.Rail
              name="cost"
              label="Unit cost"
              min={1}
              max={80}
              value={p.cost}
              color={K.green}
              y={78}
            />
          </K.Scene>
          <strong>Equipment depreciation</strong>
          <p>
            Compare a ten-year straight-line write-down to zero with a fixed percentage of the
            remaining value. This separate ledger does not change the sales costs above.
          </p>
          <K.Trend
            title="Book value (birr)"
            axis="Age (years)"
            max={10}
            discrete
            value={p.year}
            set={['Age equipment', 'year']}
            curves={[
              ['Straight line', (t) => M.asset(p, t).straight],
              ['Declining balance', (t) => M.asset(p, t).declining],
            ]}
          />
          <K.Explain title="Compare depreciation methods" tex="V_n=V_0(1-r)^n">
            Compare the loss between consecutive years. Each method starts with the same equipment
            value. The percentage method leaves a residual after ten years.
          </K.Explain>
          <K.Explain title="Connect the model" tex={'\\Pi=q[p(1-d)-c]-F'}>
            The margin per item pays fixed costs first. Only the remaining contribution is profit. A
            nonpositive margin cannot cover positive fixed costs.
          </K.Explain>
        </div>
      ),
    }
  },
})
