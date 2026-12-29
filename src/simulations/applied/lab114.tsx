import * as K from '../workshop/instruments'
import { budget } from './models'
export default K.investigation({
  activity: 'ACT-114',
  source: 'Mathematics 12 §5.4 · Activity 5.25 and indirect taxes',
  notes:
    'Fictional monthly birr schedule for arithmetic practice. Brackets and rates are invented. The deduction reduces taxable income only. A separate purchase has tax added to its listed price. Results do not describe current tax law.',
  fields: [
    K.whole('gross', 'Gross pay (birr)', 8000, 0, 20000),
    K.whole('deduction', 'Allowable deduction (birr)', 1000, 0, 5000),
    K.whole('top', 'Top bracket rate (%)', 30, 20, 50),
    K.whole('basket', 'Purchase before tax (birr)', 2000, 0, 10000),
    K.whole('sales', 'Purchase tax (%)', 10, 0, 25),
  ],
  cases: [
    ['Starting pay', {}, 'Compare the marginal and effective rates.'],
    ['Higher pay', { gross: 12000 }, 'Find the portion taxed at the top rate.'],
  ],
  metric: 'Income tax (birr)',
  predict: 'Can entering a higher bracket reduce net pay here?',
  conclude: 'Which portion of pay faces the new rate? How does a deduction differ from a purchase?',
  view(p) {
    const r = budget(p)
    return {
      readings: {
        'Taxable pay (birr)': String(r.taxable),
        'Income tax (birr)': K.fmt(r.direct),
        'Next birr rate (%)': String(r.marginal),
        'Effective rate (%)': K.fmt(r.effective),
        'Net pay (birr)': K.fmt(r.net),
        'Purchase tax (birr)': K.fmt(r.indirect),
        'Money left (birr)': K.fmt(r.remaining),
      },
      challenge: K.task(
        'At 12,000 birr gross, reach exactly 900 birr of income tax.',
        'Adjust the deduction until taxable pay reaches 8,000.',
        'The first 2,000 is exempt, the next 3,000 costs 300, and the next 3,000 costs 600.',
        p.gross === 12000 && r.direct === 900,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Note>
            Classroom rates only. Drag gross pay across a threshold. Only the amount in each row is
            multiplied by its rate.
          </K.Note>
          <K.Scene label="Four progressive brackets showing the amount taxed in each" height={283}>
            <K.Text x={85} y={26}>
              Pay band
            </K.Text>
            <K.Text x={216} y={26}>
              Slice
            </K.Text>
            <K.Text x={313} y={26}>
              Rate
            </K.Text>
            <K.Text x={395} y={26}>
              Tax
            </K.Text>
            {r.tiers.map((t, i) => (
              <g key={i} transform={'translate(0 ' + (40 + i * 47) + ')'}>
                <rect x="8" width="424" height="40" rx="10" fill="#729bb9" opacity=".12" />
                <rect
                  x="8"
                  width={(424 * t.amount) / (Math.min(t.upper, 20000) - t.lower)}
                  height="40"
                  rx="10"
                  fill={['#28ae88', '#4ab0d3', '#8883db', '#ea9062'][i]}
                  opacity=".32"
                />
                <K.Text x={85} y={26}>
                  {t.lower}
                  {i === 3 ? '+' : ' – ' + t.upper}
                </K.Text>
                <K.Text x={216} y={26}>
                  {t.amount}
                </K.Text>
                <K.Text x={313} y={26}>
                  {t.rate}%
                </K.Text>
                <K.Text x={395} y={26}>
                  {K.fmt(t.tax)}
                </K.Text>
              </g>
            ))}
            <K.Rail name="gross" label="Pay" value={p.gross} min={0} max={20000} y={253} />
          </K.Scene>
          <K.Actions
            items={[
              ['At top threshold', { gross: 10000 + p.deduction }],
              ['One birr more', { gross: Math.min(20000, p.gross + 1) }],
              ['No deduction', { deduction: 0 }],
              ['No purchase', { basket: 0 }],
            ]}
          />
          <K.Note>
            Income tax leaves {K.fmt(r.net)} birr. The purchase costs {p.basket} plus{' '}
            {K.fmt(r.indirect)} in indirect tax.{' '}
            {r.remaining < 0 ? 'Shortfall' : 'Remaining balance'} · {K.fmt(Math.abs(r.remaining))}{' '}
            birr.
          </K.Note>
          <K.Trend
            title="Monthly amounts (birr)"
            axis="Gross pay (birr)"
            max={20000}
            value={p.gross}
            set={['Set pay', 'gross']}
            curves={[
              ['Income tax', (x) => budget(p, x).direct],
              ['Net pay', (x) => budget(p, x).net],
              ['After purchase', (x) => budget(p, x).remaining],
            ]}
          />
        </div>
      ),
    }
  },
})
