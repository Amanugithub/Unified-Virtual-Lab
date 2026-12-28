import { Diagram } from '../../framework/Diagram'
import { fmt } from '../../framework/contracts'
import { Formula } from '../../framework/Math'
import { Handle } from '../../framework/Handle'
import { choice } from '../math'
import { average, abundance, heavy as silverHeavy, light as silverLight } from './chemistry'
import { green, violet, field, investigation, Actions } from './shared'
export default investigation({
  activity: 'ACT-28',
  source: 'Chemistry 11 §1.4.2 · Example 1.2 and Exercise 1.3',
  notes:
    'Silver uses 106.90509 and 108.90476 u. Boron uses 10.013 and 11.009 u. Lithium uses 6.01512 and 7.01600 u. The 100 dots round the lighter isotope share to the nearest percent. The weighted mean uses the full entered share.',
  fields: [
    field('share', 'Lighter isotope (%)', 50, 0, 100, 0.01),
    choice('element', 'Element', ['Silver', 'Lithium', 'Boron']),
  ],
  cases: [
    ['Equal mixture', {}, 'Record the midpoint mass.'],
    [
      'Natural silver',
      { share: 51.84 },
      'Record the weighted mass. Explain the direction of the shift.',
    ],
  ],
  metric: 'Mean mass (u)',
  predict: 'Which isotope is more common if the average falls below the midpoint?',
  conclude: 'How would you recover the lighter fraction given only the mean and the two masses?',
  view({ share, element }) {
    const [light, heavy, target, names] = (
      [
        [silverLight, silverHeavy, 108.4, ['Ag-107', 'Ag-109']],
        [6.01512, 7.016, 6.94, ['Li-6', 'Li-7']],
        [10.013, 11.009, 10.811, ['B-10', 'B-11']],
      ] as const
    )[element]
    const mean = average(share, light, heavy)
    return {
      challenge: {
        goal: 'Find a mixture with a target mass of ' + target + ' u within 0.01 u.',
        hint: 'Increase the share of the heavier isotope.',
        why: 'The average moves towards the more abundant isotope.',
        met: Math.abs(mean - target) <= 0.01,
      },
      scene: (
        <div className="math-view">
          <strong>Drag the mixture divider or set the target mass</strong>
          <Diagram
            className="plane"
            viewBox="0 0 440 272"
            role="img"
            aria-label="Isotope abundance and mean mass ruler"
          >
            <rect width="440" height="272" rx="20" fill="var(--night-inset, #eff7f3)" />
            {Array.from({ length: 100 }, (_, i) => (
              <circle
                key={i}
                cx={40 + 19 * (i % 20)}
                cy={26 + 21 * Math.floor(i / 20)}
                r="7"
                fill={i < Math.round(share) ? green : violet}
              />
            ))}
            <path d="M40 143H400" stroke={violet} strokeWidth="12" />
            <path d={'M40 143h' + share * 3.6} stroke={green} strokeWidth="12" />
            <Handle
              label="Lighter fraction"
              x={40 + share * 3.6}
              y={143}
              move={(x) => ({ share: (x - 40) / 3.6 })}
            />
            <text x="32" y="174">
              {names[0]} · {fmt(share)}%
            </text>
            <text x="408" y="174" textAnchor="end">
              {names[1]} · {fmt(100 - share)}%
            </text>
            <path d="M40 224H400" stroke="#99afa9" strokeWidth="4" />
            <text x="220" y="205" textAnchor="middle">
              Mean · {fmt(mean)} u
            </text>
            <Handle
              label="Mean mass"
              x={400 - share * 3.6}
              y={224}
              move={(x) => ({
                share: abundance(light + ((x - 40) * (heavy - light)) / 360, light, heavy),
              })}
            />
            <text x="28" y="254">
              {light} u
            </text>
            <text x="412" y="254" textAnchor="end">
              {heavy} u
            </text>
          </Diagram>
          <Formula
            tex={String.raw`\bar m=${fmt(share / 100)}\cdot${light}+${fmt(1 - share / 100)}\cdot${heavy}`}
          />
          <p>
            Given the mean, solve for the lighter fraction. Which isotope is closer to the average?
          </p>
          <Formula
            tex={String.raw`f=\frac{${heavy}-${fmt(mean)}}{${heavy}-${light}}\approx ${fmt(share / 100)}`}
          />
          {element === 2 && (
            <details>
              <summary>Exercise 1.3 · Recover the boron abundances</summary>
              <p>
                The mean is 10.811 u. Predict the percentage of boron-10, then move the divider
                until the mean agrees.
              </p>
              <details>
                <summary>Check the calculation</summary>
                <Formula tex={String.raw`100\frac{11.009-10.811}{11.009-10.013}\approx19.88\%`} />
                <p>Boron-11 accounts for the remaining 80.12%.</p>
              </details>
            </details>
          )}
          <Actions
            items={[
              ['Pure ' + names[0], { share: 100 }],
              ['Swap fractions', { share: 100 - share }],
              ['Target ' + target + ' u', { share: abundance(target, light, heavy) }],
              ['Pure ' + names[1], { share: 0 }],
            ]}
          />
        </div>
      ),
      readings: {
        'Mean mass (u)': fmt(mean),
        'Heavier isotope (%)': fmt(100 - share),
        'Lighter contribution (u)': fmt((light * share) / 100),
        'Heavier contribution (u)': fmt(heavy * (1 - share / 100)),
      },
    }
  },
})
