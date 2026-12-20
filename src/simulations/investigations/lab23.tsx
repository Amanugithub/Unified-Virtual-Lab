import { frame } from '../../framework/viewport'
import { Plane } from '../../framework/Plane'
import { Handle } from '../../framework/Handle'
import { Formula } from '../../framework/Math'
import { fmt } from '../../framework/contracts'
import { whole } from '../math'
import { eliminate } from './matrices'
import { intersect } from './geometry'
import { green, violet, investigation, Actions } from './shared'
export default investigation({
  activity: 'ACT-23',
  source: 'Mathematics 11 §§3.5–3.6',
  notes:
    'Two nonvertical lines with whole slopes and intercepts. The window expands to include the solution. Equal slopes need a separate intercept check.',
  fields: [
    whole('m', 'First slope', 1, -4, 4),
    whole('b', 'First intercept', 1, -5, 5),
    whole('n', 'Second slope', -1, -4, 4),
    whole('d', 'Second intercept', 3, -5, 5),
  ],
  cases: [
    ['Crossing lines', {}, 'Substitute the intersection into both equations and record.'],
    ['Parallel lines', { n: 1 }, 'Record the number of solutions. Then try Match lines.'],
  ],
  metric: 'Solutions',
  predict: 'Can two different lines share two points?',
  conclude: 'How do slopes and intercepts distinguish no solutions from infinitely many?',
  view(p) {
    const { solutions, point } = intersect(p)
    const reduction = eliminate(
      [
        [-p.m, 1],
        [-p.n, 1],
      ],
      [[p.b], [p.d]],
    )
    return {
      challenge: {
        goal: 'Place the intersection at the origin.',
        hint: 'Both lines must pass through zero and have different slopes.',
        why: 'Both constant terms vanish and the slopes differ.',
        met: point !== null && point[0] === 0 && point[1] === 0,
      },
      scene: (
        <div className="math-view">
          <strong>Drag a coloured intercept to shift a line.</strong>
          <div className="equations">
            {[
              [p.m, p.b],
              [p.n, p.d],
            ].map(([m, b], i) => (
              <Formula key={i} tex={'y=' + m + 'x' + (b >= 0 ? '+' : '') + b} />
            ))}
          </div>
          <Plane
            xRange={frame([point?.[0] ?? 0], 9)}
            yRange={frame([p.b, p.d, point?.[1] ?? 0], 9)}
            inspect={(x) =>
              'x = ' + fmt(x) + ' · First ' + fmt(p.m * x + p.b) + ' · Second ' + fmt(p.n * x + p.d)
            }
            vertical={false}
            trace={(x) => [
              [x, p.m * x + p.b],
              [x, p.n * x + p.d],
            ]}
            label="Two straight lines"
            keys={[
              ['First', green],
              ['Second', violet, 'dashed'],
            ]}
          >
            {(grid) => (
              <>
                {[
                  [p.m, p.b],
                  [p.n, p.d],
                ].map(([m, b], i) => (
                  <g key={i}>
                    <path
                      d={
                        'M' +
                        grid.point([grid.left, b + m * grid.left]) +
                        'L' +
                        grid.point([grid.right, b + m * grid.right])
                      }
                      stroke={i ? violet : green}
                      strokeWidth="3"
                      strokeDasharray={i ? '7 5' : undefined}
                    />
                    <Handle
                      x={grid.x(0)}
                      y={grid.y(b)}
                      color={i ? violet : green}
                      label={'Intercept ' + (i + 1)}
                      move={(_, v) => ({ [i ? 'd' : 'b']: (grid.y(0) - v) / grid.scale })}
                    />
                  </g>
                ))}
                {point && (
                  <circle
                    cx={grid.x(point[0])}
                    cy={grid.y(point[1])}
                    r="5"
                    fill="#cd5222"
                    pointerEvents="none"
                  />
                )}
              </>
            )}
          </Plane>
          <details>
            <summary>Eliminate y and check the crossing</summary>
            <p>
              Subtract the two line equations. A zero coefficient leaves either an identity or a
              contradiction.
            </p>
            <Formula
              tex={String.raw`(${p.m}-(${p.n}))x=${p.d}-(${p.b})\quad\Rightarrow\quad${p.m - p.n}x=${p.d - p.b}`}
            />
            {point ? (
              <p>
                Substitute <Formula tex={'x=\\frac{' + (p.d - p.b) + '}{' + (p.m - p.n) + '}'} />{' '}
                into both lines. Both give{' '}
                <Formula tex={'y=\\frac{' + (p.m * p.d - p.n * p.b) + '}{' + (p.m - p.n) + '}'} />.
              </p>
            ) : (
              <p>
                {p.b === p.d
                  ? 'Every point on this line satisfies both equations.'
                  : 'The intercepts differ, so the lines never meet.'}
              </p>
            )}
          </details>
          <details>
            <summary>Compare augmented matrices</summary>
            <p>Read each row as the coefficients of x and y followed by the constant.</p>
            {reduction.steps.map(({ m, label }, i) => (
              <div key={i}>
                <p>{label}</p>
                <Formula
                  tex={
                    '\\left[\\begin{array}{cc|c}' +
                    m.map((row) => row.map(fmt).join('&')).join('\\\\') +
                    '\\end{array}\\right]'
                  }
                />
              </div>
            ))}
            <strong>{reduction.status}</strong>
          </details>
          <Actions
            items={[
              ['Match slopes', { n: p.m }],
              ['Match lines', { n: p.m, d: p.b }],
            ]}
          />
        </div>
      ),
      readings: {
        Solutions: solutions,
        Intersection: point
          ? '(' + point.map(fmt).join(', ') + ')'
          : solutions === 'None'
            ? 'Parallel'
            : 'Same line',
      },
    }
  },
})
