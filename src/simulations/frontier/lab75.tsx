import * as K from '../studio/kit'
import * as M from './maths'

function display(p: K.Inputs) {
  const r = M.cost(p)

  return {
    scene: (
      <div className="math-view">
        <K.Scene label="Equal shares of goods and delivery costs" height={145}>
          {Array.from({ length: p.people }, (_, i) => {
            const w = 400 / p.people,
              h = r.percentage * 0.88
            return (
              <g key={i} transform={'translate(' + (20 + i * w) + ' 16)'}>
                <rect width={w - 5} height={88} rx="4" fill={K.green} />
                <rect width={w - 5} height={h} fill={K.orange} />
                <text x={(w - 5) / 2} y="110" textAnchor="middle">
                  {i + 1}
                </text>
              </g>
            )
          })}
        </K.Scene>
        <p>
          Each share includes {K.fmt(r.kg)} kg. Green shows the goods cost. Each pays{' '}
          {K.fmt(p.fee / p.people)} birr of delivery in orange.
        </p>
        <K.Trend
          title="Cost (birr)"
          axis="Quantity (kg)"
          min={1}
          max={30}
          value={p.quantity}
          curves={[
            ['With delivery', (x) => M.cost(p, x).total],
            ['Goods alone', (x) => p.price * x],
          ]}
          set={['Buy this amount', 'quantity']}
        />
        <K.Trend
          title="Cost per person (birr)"
          axis="Number of buyers"
          min={1}
          max={10}
          value={p.people}
          discrete
          curves={[['Equal share', (people) => M.cost({ ...p, people }).share]]}
          set={['Split the bill', 'people']}
        />
        <K.Explain title="Explore inverse proportion" tex="n\cdot C_{share}=C">
          Drag the point to double the group size while holding the bill fixed. Each buyer receives
          half as many kilograms and pays half as much.
        </K.Explain>
        <K.Explain title="Test for direct proportion" tex="C/q=p+F/q">
          Doubling the order changes the bill from {r.total} to {M.cost(p, 2 * p.quantity).total}{' '}
          birr. Only the goods charge doubles when delivery has a fixed cost.
        </K.Explain>
      </div>
    ),
    readings: {
      'Total (birr)': K.fmt(r.total),
      'Effective birr/kg': K.fmt(r.unit),
      'Birr per person': K.fmt(r.share),
      'kg per person': K.fmt(r.kg),
      'Delivery (%)': K.fmt(r.percentage),
    },
    challenge: K.task(
      'Share a paid delivery among four people for exactly 40 birr each.',
      'Try five kilograms at 20 birr per kilogram.',
      'The group pays 160 birr in total, including delivery.',
      p.people === 4 && p.fee > 0 && r.share === 40,
    ),
  }
}
const lab = K.investigation({
  activity: 'ACT-75',
  source: 'Mathematics 12 §5.1 · Unit rates and shared costs',
  notes:
    'Uniform price and one fixed charge. Equal division with continuous quantities, before currency rounding.',
  fields: [
    K.field('quantity', 'Quantity (kg)', 5, 1, 30, 0.5),
    K.whole('price', 'Price (birr/kg)', 20, 5, 100),
    K.field('fee', 'Fixed fee (birr)', 0, 0, 200, 5),
    K.whole('people', 'Equal shares', 2, 1, 10),
  ],
  cases: [
    [
      'Direct proportion',
      {},
      'Divide the full price by kilograms. Compare with the quoted unit price.',
    ],
    [
      'Delivery fee',
      { fee: 60 },
      'Repeat with one delivery charge. What percentage of the bill is delivery?',
    ],
  ],
  metric: 'Total (birr)',
  predict: 'Does doubling quantity always double the full bill?',
  conclude: 'Explain how a fixed fee changes the average unit cost.',
  view: (p) => display(p),
})
export default lab
