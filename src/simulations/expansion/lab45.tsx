import { useState } from 'react'
import { investigation, whole, choice, Actions, Formula, Scene, task, Pick } from './tools'
import { arrangements, count } from './maths'
function Selections({ n, k, ordered }: { n: number; k: number; ordered: boolean }) {
  const [letters, set] = useState(''),
    [bag, store] = useState<string[]>([])
  const key = ordered ? letters : letters.split('').sort().join('')
  return (
    <div className="lab-task">
      <strong>
        Choose {k} distinct letters · {ordered ? 'order matters' : 'ignore order'}
      </strong>
      <div className="presets">
        {Array.from({ length: n }, (_, i) => {
          const c = String.fromCharCode(65 + i)
          return (
            <button
              key={c}
              disabled={letters.includes(c) || letters.length === k}
              onClick={() => set(letters + c)}
            >
              {c}
            </button>
          )
        })}
      </div>
      <p>
        {letters.padEnd(k, '_').split('').join(' · ')} {bag.includes(key) ? 'Already counted' : ''}
      </p>
      <div className="presets">
        <button onClick={() => set(letters.slice(0, -1))}>Undo letter</button>
        <button
          disabled={letters.length !== k || bag.includes(key)}
          onClick={() => {
            store([...bag, key])
            set('')
          }}
        >
          Count selection
        </button>
        <button
          onClick={() => {
            store([])
            set('')
          }}
        >
          Clear collection
        </button>
      </div>
      <small>
        {bag.length} found · {bag.slice(-12).join(' ')}
      </small>
      <details>
        <summary>Show up to 24 examples</summary>
        {arrangements(n, k, ordered).join(' · ')}
      </details>
    </div>
  )
}
export default investigation({
  activity: 'ACT-45',
  source: 'Mathematics 11 §§8.2–8.4 · counting, combinations and binomial theorem',
  notes:
    'Distinct items chosen without replacement. Counts are exact integers through 12 objects. The triangle shows binomial coefficients. The collection is practice space and resets with the problem.',
  fields: [
    whole('n', 'Available objects n', 5, 1, 12),
    whole('r', 'Selected objects r', 2, 0, 12),
    choice('order', 'Ordering', ['Permutation', 'Combination']),
  ],
  cases: [
    ['Ordered selections', {}, 'Compare AB and BA.'],
    ['Unordered selections', { order: 1 }, 'Compare their contribution when order is ignored.'],
  ],
  metric: 'Selections',
  predict: 'How many arrangements correspond to one unordered selection?',
  conclude: 'Explain why complementary selections share a binomial coefficient.',
  view({ n, r, order }) {
    const c = count(n, r),
      valid = r <= n
    return {
      challenge: task(
        'Find 20 unordered choices of three letters.',
        'Use six objects.',
        'Each set of three has six arrangements.',
        n === 6 && r === 3 && !!order,
      ),
      scene: (
        <div className="math-view">
          {valid ? (
            <Selections key={[n, r, order].join('-')} n={n} k={r} ordered={!order} />
          ) : (
            <p>There are too few objects. Reduce the selection or increase n.</p>
          )}
          <Actions
            items={[
              ['Choose complement', { r: Math.max(0, n - r) }],
              ['Reverse ordering rule', { order: 1 - order }],
              ['Choose three of six', { n: 6, r: 3, order: 1 }],
            ]}
          />
          <strong>Pascal’s triangle · row {n}</strong>
          <Scene label="Selected coefficient in Pascal’s triangle" height={35 + 26 * n}>
            {Array.from({ length: n + 1 }, (_, i) =>
              Array.from({ length: i + 1 }, (_, j) => (
                <g
                  key={i + '-' + j}
                  transform={'translate(' + (220 + (j - i / 2) * 32) + ' ' + (17 + 26 * i) + ')'}
                >
                  <rect
                    x="-15"
                    y="-11"
                    width="30"
                    height="22"
                    rx="6"
                    fill={
                      i === n && j === r
                        ? '#18685e'
                        : i === n - 1 && (j === r || j === r - 1)
                          ? '#fac48d'
                          : 'white'
                    }
                  />
                  <text
                    textAnchor="middle"
                    y="4"
                    style={{ fontSize: 12 }}
                    className={i === n && j === r ? 'light' : ''}
                  >
                    {count(i, j).combinations}
                  </text>
                </g>
              )),
            )}
          </Scene>
          <div className="presets">
            {Array.from({ length: n + 1 }, (_, i) => (
              <Pick key={i} active={i === r} label={'r = ' + i} values={{ r: i }} />
            ))}
          </div>
          {valid && (
            <>
              <Formula tex={'(a+b)^{' + n + '}'} />
              <div className="binomial-terms">
                {Array.from({ length: n + 1 }, (_, i) => (
                  <Formula
                    key={i}
                    tex={
                      (i ? '+' : '') +
                      (i === r ? '\\boxed{' : '') +
                      (i && i !== n ? count(n, i).combinations : '') +
                      (n - i ? 'a^{' + (n - i) + '}' : '') +
                      (i ? 'b^{' + i + '}' : '') +
                      (i === r ? '}' : '')
                    }
                  />
                ))}
              </div>
              <p>Selected term</p>
              <Formula
                tex={'T_{' + (r + 1) + '}=' + c.combinations + 'a^{' + (n - r) + '}b^{' + r + '}'}
              />
              <p>
                Each unordered set produces {count(r, r).permutations} arrangements. The two parents
                above an interior cell add to its value.
              </p>
            </>
          )}
        </div>
      ),
      readings: {
        Selections: valid ? String(order ? c.combinations : c.permutations) : '0',
        Permutations: valid ? String(c.permutations) : '0',
        Combinations: valid ? String(c.combinations) : '0',
        'Row sum': String(2 ** n),
      },
    }
  },
})
