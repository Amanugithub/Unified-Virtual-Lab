import { Diagram } from '../../framework/Diagram'
import { Handle } from '../../framework/Handle'
import { Formula } from '../../framework/Math'
import { Plane } from '../../framework/Plane'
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
    const { bins, mean, variance, sd, grouped, median, modes } = distribution(data, p.width)

    return {
      challenge: {
        goal: 'Make the mean 15 while keeping some spread.',
        hint: 'Eight observations need a total of 120. Keep at least two values different.',
        why: 'Many datasets can share this mean without sharing the same spread.',
        met: mean === 15 && variance > 0,
      },
      scene: (
        <div className="math-view">
          <strong>Frequency · 8 observations</strong>
          <small>Drag each observation up or down. Watch the class counts change.</small>
          <Diagram
            className="plane"
            viewBox="0 0 400 145"
            role="img"
            aria-label="Eight observations from zero to fifty"
          >
            {data.map((v, i) => (
              <g key={i}>
                <path
                  d={'M' + (32 + i * 48) + ' 26v92'}
                  stroke="#d7eae2"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                <path
                  d={'M' + (32 + i * 48) + ' 118v' + -v * 1.84}
                  stroke="#318572"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                <Handle
                  label={'Value ' + (i + 1)}
                  x={32 + i * 48}
                  y={118 - v * 1.84}
                  move={(_, y) => ({ ['v' + i]: (118 - y) / 1.84 })}
                />
                <text x={32 + i * 48} y="143" textAnchor="middle">
                  {v}
                </text>
              </g>
            ))}
          </Diagram>
          <Plane
            label="frequency histogram"
            keys={[
              ['Class interval · frequency', '#217864'],
              ['Frequency polygon', '#6349ac'],
            ]}
            steps={bins.length}
            xRange={[0, bins.length * p.width]}
            yRange={[0, Math.max(...bins.map((bin) => bin.count)) + 1]}
            xLabel="Class boundaries"
            yLabel="Frequency"
            integerY
            vertical={false}
            animation="Build bars"
            inspect={(u) => {
              const bin = bins[Math.min(bins.length - 1, Math.floor(u / p.width))]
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
            {({ x, y }, t) => (
              <>
                {bins.map(({ count, low }, i) => {
                  const amount = count * Math.max(0, Math.min(1, t * 2 - i / bins.length))
                  return (
                    <g key={low}>
                      <rect
                        x={x(low)}
                        width={x(low + p.width) - x(low)}
                        y={y(amount)}
                        height={y(0) - y(amount)}
                        fill="var(--night-mint-wash, #a2dacf)"
                        stroke="white"
                      />
                      {count > 0 && t === 1 && x(p.width) - x(0) > 22 && (
                        <text textAnchor="middle" x={x(low + p.width / 2)} y={y(count) - 6}>
                          {count}
                        </text>
                      )}
                    </g>
                  )
                })}
                <g opacity={Math.max(0, 5 * t - 4)}>
                  <polyline
                    points={bins
                      .map((bin) => x(bin.low + p.width / 2) + ',' + y(bin.count))
                      .join(' ')}
                    stroke="#6349ac"
                    strokeWidth={2.5}
                    fill="none"
                  />
                  {bins.map((bin) => (
                    <circle
                      key={bin.low}
                      cx={x(bin.low + p.width / 2)}
                      cy={y(bin.count)}
                      r={4}
                      fill="#6349ac"
                    />
                  ))}
                </g>
              </>
            )}
          </Plane>
          <p>
            The polygon joins class midpoints. Move one observation far from the others and compare
            the mean and median.
          </p>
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
        Median: fmt(median),
        Mode: modes.join(', ') || 'None',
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
