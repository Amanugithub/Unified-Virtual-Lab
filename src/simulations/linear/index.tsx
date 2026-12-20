import { Formula } from '../../framework/Math'
import { type Definition, fmt } from '../../framework/contracts'
import type { Point } from '../../framework/Chart'
import { frame } from '../../framework/viewport'
import { Plane } from '../../framework/Plane'
import { fixed, target, whole } from '../math'
import { clip, solve } from './model'
const base = { a: 1, b: 2, c: 4, d: 1, e: -1, f: 1, u: 1, v: 1 }
const moved = { ...base, c: 7 }
const pair = ([x, y]: Point) => '(' + fmt(x) + ', ' + fmt(y) + ')'
const expression = (a: number, b: number) => a + 'x ' + (b < 0 ? '− ' : '+ ') + Math.abs(b) + 'y'
export default {
  id: 'SIM-M-26',
  activity: 'ACT-07',
  version: '1',
  source: 'Mathematics 12 §§4.1–4.2',
  notes:
    'Maximize over real x, y ≥ 0. Enter integer coefficients. Negate both sides for a ≥ constraint. A row 0x + 0y ≤ 0 imposes no limit. Shading is clipped to the window. The solver also checks directions to infinity.',
  fields: [
    whole('a', 'I · x coefficient', base.a, -12, 12),
    whole('d', 'II · x coefficient', base.d, -12, 12),
    whole('b', 'I · y coefficient', base.b, -12, 12),
    whole('e', 'II · y coefficient', base.e, -12, 12),
    whole('c', 'I · upper limit', base.c, -12, 12),
    whole('f', 'II · upper limit', base.f, -12, 12),
    whole('u', 'Objective x', base.u, -12, 12),
    whole('v', 'Objective y', base.v, -12, 12),
  ],
  presets: [
    fixed('Limit 4', base),
    fixed('Limit 7', moved),
    fixed('Tied edge', { ...base, b: 1, c: 1, d: 0, e: 0 }),
    fixed('Infeasible', { ...base, a: -1, b: 0, c: -2, e: 0 }),
    fixed('Unbounded', { ...base, a: 0, b: 0, d: 0, e: 0 }),
  ],
  view(p) {
    const { vertices, optimal, best, status, constraints, flat } = solve(p)
    const extent = Math.max(
      5,
      ...vertices.flat().map((n) => Math.ceil(n * 1.16)),
      ...constraints.flatMap(([a, b, c]) => [a ? Math.ceil(c / a) : 0, b ? Math.ceil(c / b) : 0]),
    )
    const list = vertices.map(pair).join(' · ') || 'None'
    const optimum = optimal.map(pair).join(' · ') || 'None'
    return {
      challenge: {
        goal: 'Find an entire edge of optimal points.',
        hint: 'Make the objective parallel to a binding constraint.',
        why: 'All points between the two optimal vertices share the maximum.',
        met: status === 'Optimal edge',
      },
      scene: (
        <div className="math-view">
          <strong>
            Maximize <Formula tex={expression(p.u, p.v)} />
          </strong>
          <p>
            {constraints.map(([a, b, c], i) => (
              <span key={i}>
                {i ? 'II (dashed)' : 'I (solid)'} · <Formula tex={expression(a, b) + '\\le ' + c} />
                <br />
              </span>
            ))}
            <Formula tex="x,y\ge0" />
          </p>
          <Plane
            apply={['Move limit I here', (x, y) => ({ c: p.a * x + p.b * y })]}
            xRange={frame([extent])}
            yRange={frame([extent])}
            animation="Show constraints"
            keys={[
              ['I', '#155b4f'],
              ['II', '#6648aa', 'dash'],
              ['Feasible', '#217864'],
              ['Optimum', '#bc4814'],
            ]}
            inspect={(x, y) =>
              '(' +
              x +
              ', ' +
              y +
              ') · ' +
              (x >= 0 && y >= 0 && constraints.every(([a, b, c]) => a * x + b * y <= c + 1e-9)
                ? 'Feasible'
                : 'Outside') +
              ' · Objective ' +
              fmt(p.u * x + p.v * y)
            }
            label={status + '. Feasible vertices: ' + list}
          >
            {(grid, t) => {
              const max = Math.max(1, grid.right, grid.top)
              const box: Point[] = [
                [0, 0],
                [max, 0],
                [max, max],
                [0, max],
              ]
              const feasible = constraints.reduce(clip, box)
              return (
                <>
                  {constraints.map((row, i) => (
                    <polygon
                      key={i}
                      opacity={Math.max(0, Math.min(1, t * 3 - i))}
                      points={clip(box, row).map(grid.point).join(' ')}
                      fill={i ? '#6450af20' : '#21866d21'}
                    />
                  ))}
                  <g opacity={Math.max(0, t * 3 - 2)}>
                    <polygon
                      points={feasible.map(grid.point).join(' ')}
                      fill="#21866d65"
                      stroke="#217864"
                    />
                  </g>
                  {constraints.map(([a, b, c], i) => {
                    if (!a && !b) return null
                    const ends: Point[] = b
                      ? [
                          [0, c / b],
                          [max, (c - a * max) / b],
                        ]
                      : [
                          [c / a, 0],
                          [c / a, max],
                        ]
                    return (
                      <polyline
                        opacity={Math.max(0, Math.min(1, t * 3 - i))}
                        key={i}
                        points={ends.map(grid.point).join(' ')}
                        stroke={i ? '#6648aa' : '#155b4f'}
                        strokeWidth="2.5"
                        strokeDasharray={i ? '6 4' : undefined}
                      />
                    )
                  })}
                  <g opacity={Math.max(0, t * 3 - 2)}>
                    {optimal.length > 1 && (p.u || p.v) !== 0 && (
                      <polyline
                        points={optimal.map(grid.point).join(' ')}
                        stroke="#bc4814"
                        strokeWidth="7"
                      />
                    )}
                    {status === 'Optimal ray' &&
                      flat.map(([a, b], i) => (
                        <path
                          key={i}
                          d={`M${grid.point(optimal[0])}l${grid.scale * max * a} ${-grid.scale * max * b}`}
                          stroke="#bc4814"
                          strokeWidth="6"
                        />
                      ))}
                    {vertices.map(([x, y], i) => (
                      <circle
                        key={i}
                        cx={grid.x(x)}
                        cy={grid.y(y)}
                        r={optimal.includes(vertices[i]) ? 8 : 5}
                        stroke="white"
                        strokeWidth="1.5"
                        fill={optimal.includes(vertices[i]) ? '#bc4814' : '#16463b'}
                      />
                    ))}
                  </g>
                </>
              )
            }}
          </Plane>
          <p>Green overlap · feasible region. Large orange points mark optimal vertices.</p>
          <p>
            Vertices · {list}
            <br />
            Optimal vertices · {optimum}
          </p>
        </div>
      ),
      readings: { Result: status, Maximum: best === null ? 'None' : fmt(best) },
      extraCells: { Vertices: list, 'Optimal vertices': optimum },
    }
  },
  guide: {
    title: 'Which boundary sets the maximum?',
    predict: 'How will increasing the first limit affect the best value?',
    steps: [
      'Select Limit 4 and record the vertices and maximum.',
      'Select Limit 7. Record the new solution.',
    ],
    conclude: 'Substitute each winning point into both inequalities. Which constraints are tight?',
    targets: [target('Limit 4', base, 'Maximum'), target('Limit 7', moved, 'Maximum')],
  },
} satisfies Definition
