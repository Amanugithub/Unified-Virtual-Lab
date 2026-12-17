import { Formula } from '../../framework/Math'
import { Plot } from '../../framework/Plot'
import { fmt, type Definition } from '../../framework/contracts'
import { whole, fixed, target } from '../math'
import { distribution } from './model'
const sample = [16, 12, 8, 18, 5, 9, 24, 20]
const fields = sample.map((v, i) => whole('v' + i, 'Value ' + (i + 1), v, 0, 50))
const base = { ...Object.fromEntries(fields.map((f) => [f.key, f.initial])), width: 10 }
const moved = { ...base, v7: 19 }
export default {
  id: 'SIM-M-10',
  activity: 'ACT-06',
  version: '1',
  source: 'Mathematics 11 §§7.2–7.4 · Mathematics 12 §3.1.3',
  notes:
    'Eight whole observations. Classes start at zero and include the lower endpoint only. Midpoints estimate the mean. Descriptive variance divides by n = 8.',
  fields: [whole('width', 'Class width', 10, 1, 25), ...fields],
  presets: [
    fixed('Original data', base),
    fixed('Move 20 to 19', moved),
    fixed('All equal', { ...Object.fromEntries(fields.map((f) => [f.key, 14])), width: 10 }),
  ],
  view(p) {
    const data = fields.map((f) => p[f.key])
    const { bins, mean, variance, sd, grouped } = distribution(data, p.width)
    const w = 320 / bins.length
    return {
      scene: (
        <div className="math-view">
          <strong>Frequency · 8 observations</strong>
          <p>{data.join(' · ')}</p>
          <Plot
            label="frequency histogram"
            keys={[['Class interval · frequency', '#217864']]}
            steps={bins.length}
            bounds={[32 / 390, 18 / 268, 352 / 390, 210 / 268]}
            read={(u) => {
              const bin = bins[Math.min(bins.length - 1, Math.floor(u * bins.length))]
              return (
                '[' +
                bin.low +
                ', ' +
                (bin.low + p.width) +
                ') · Count ' +
                bin.count +
                ' · Midpoint ' +
                (bin.low + p.width / 2)
              )
            }}
          >
            <svg
              className="plane"
              viewBox="0 0 390 268"
              role="img"
              aria-label="Histogram of class counts, detailed in the frequency table"
            >
              <text x="192" y="257" textAnchor="middle">
                Class boundaries
              </text>
              {[0, 2, 4, 6, 8].map((n) => (
                <g key={n}>
                  <text x="22" y={214 - 24 * n} textAnchor="end">
                    {n}
                  </text>
                  <path d={'M32 ' + (210 - 24 * n) + 'h320'} stroke="#c9ded8" />
                </g>
              ))}
              {bins.map(({ count, low }, i) => (
                <g key={low}>
                  <rect
                    x={32 + w * i}
                    width={w}
                    height={24 * count}
                    y={210 - 24 * count}
                    fill="#217864"
                    stroke="white"
                  />
                  {i % Math.ceil(bins.length / 6) === 0 && (
                    <text x={32 + w * i} y="231" textAnchor="middle">
                      {low}
                    </text>
                  )}
                </g>
              ))}
              <text x="352" y="231" textAnchor="middle">
                {bins.length * p.width}
              </text>
            </svg>
          </Plot>
          <div className="frequency" role="region" aria-label="Class frequencies" tabIndex={0}>
            <table aria-label="Frequency table">
              <thead>
                <tr>
                  <th>Class</th>
                  <th>Midpoint</th>
                  <th>Count</th>
                </tr>
              </thead>
              <tbody>
                {bins.map(({ low, count }) => (
                  <tr key={low}>
                    <td>
                      <Formula tex={'[' + low + ',' + (low + p.width) + ')'} />
                    </td>
                    <td>{low + p.width / 2}</td>
                    <td>{count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Left endpoint included · right endpoint excluded</p>
        </div>
      ),
      readings: {
        'Raw mean': fmt(mean),
        'Midpoint mean': fmt(grouped),
        Variance: fmt(variance),
        'Standard deviation': fmt(sd),
      },
      extraCells: { Counts: bins.map((b) => b.count).join(', ') },
    }
  },
  guide: {
    title: 'Across a class boundary',
    predict: 'Will moving one value by 1 change both means equally?',
    steps: [
      'Select Original data. Record the means and class counts.',
      'Select Move 20 to 19. Record again with the same class width.',
    ],
    conclude: 'Why did the midpoint estimate change more? What would happen if 19 moved to 18?',
    targets: [target('Original data', base, 'Counts'), target('Move 20 to 19', moved, 'Counts')],
  },
} satisfies Definition
