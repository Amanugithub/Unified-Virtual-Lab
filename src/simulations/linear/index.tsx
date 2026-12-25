import { Handle } from '../../framework/Handle'
import { Formula } from '../../framework/Math'
import { type Definition, fmt } from '../../framework/contracts'
import type { Point } from '../../framework/Chart'
import { frame } from '../../framework/viewport'
import { Plane } from '../../framework/Plane'
import { choice, fixed, target, whole } from '../math'
import { clip, solve } from './model'
const base = {
  firstSign: 0,
  secondSign: 0,
  minimize: 0,
  third: 0,
  g: 1,
  h: 0,
  k: 1,
  a: 1,
  b: 2,
  c: 4,
  d: 1,
  e: -1,
  f: 1,
  u: 1,
  v: 1,
}
const moved = { ...base, c: 7 }
const pair = ([x, y]: Point) => '(' + fmt(x) + ', ' + fmt(y) + ')'
const expression = (a: number, b: number) => a + 'x ' + (b < 0 ? '− ' : '+ ') + Math.abs(b) + 'y'
export default {
  id: 'SIM-M-26',
  activity: 'ACT-07',
  version: '1',
  source: 'Mathematics 12 §§4.1–4.2',
  notes:
    'Choose a minimum or maximum over real x, y ≥ 0. Enter integer coefficients and select each inequality direction. A row 0x + 0y ≤ 0 imposes no limit. Shading is clipped to the window. The solver also checks directions to infinity.',
  fields: [
    choice('minimize', 'Goal', ['Maximize', 'Minimize']),
    choice('firstSign', 'I · relation', ['≤', '≥', '<', '>']),
    choice('secondSign', 'II · relation', ['≤', '≥', '<', '>']),
    whole('a', 'I · x coefficient', base.a, -12, 12),
    whole('d', 'II · x coefficient', base.d, -12, 12),
    whole('b', 'I · y coefficient', base.b, -12, 12),
    whole('e', 'II · y coefficient', base.e, -12, 12),
    whole('c', 'I · limit', base.c, -100, 100),
    whole('f', 'II · limit', base.f, -100, 100),
    choice('third', 'III · relation', ['Off', '≤', '≥', '<', '>']),
    { ...whole('g', 'III · x coefficient', base.g, -12, 12), visibleWhen: (p) => !!p.third },
    { ...whole('h', 'III · y coefficient', base.h, -12, 12), visibleWhen: (p) => !!p.third },
    { ...whole('k', 'III · limit', base.k, -100, 100), visibleWhen: (p) => !!p.third },
    whole('u', 'Objective x', base.u, -100, 100),
    whole('v', 'Objective y', base.v, -100, 100),
  ],
  presets: [
    fixed('Limit 4', base),
    fixed('Limit 7', moved),
    fixed('Three limits', { ...base, third: 1 }),
    fixed('Exercise 4.7a', { ...base, a: 2, b: 3, c: 12, d: 2, e: 1, f: 8, secondSign: 2 }),
    fixed('Exercise 4.7b', {
      ...base,
      a: 2,
      b: 3,
      c: 24,
      f: 7,
      secondSign: 2,
      third: 1,
      g: 0,
      h: 1,
      k: 6,
      v: 3,
    }),
    fixed('Exercise 4.7c', {
      ...base,
      a: 2,
      b: -1,
      c: -5,
      d: 3,
      e: 1,
      f: 3,
      firstSign: 1,
      secondSign: 1,
      third: 1,
      g: 2,
      h: -3,
      k: 12,
      minimize: 1,
      u: -40,
      v: 20,
    }),
    fixed('Minimum cost', {
      ...base,
      minimize: 1,
      firstSign: 1,
      secondSign: 1,
      d: 2,
      e: 1,
      f: 4,
      u: 2,
      v: 3,
    }),
    fixed('Tied edge', { ...base, b: 1, c: 1, d: 0, e: 0 }),
    fixed('Infeasible', { ...base, a: -1, b: 0, c: -2, e: 0 }),
    fixed('Unbounded', { ...base, a: 0, b: 0, d: 0, e: 0 }),
  ],
  view(p) {
    const {
      vertices,
      optimal,
      best,
      status,
      constraints,
      flat,
      face,
      strict,
      included,
      witness,
      limit,
    } = solve(p)
    const signs = [p.firstSign % 2, p.secondSign % 2, Number(p.third === 2 || p.third === 4)]
    const names = ['I', 'II', 'III']
    const extent = Math.max(
      5,
      ...vertices.flat().map((n) => Math.ceil(n * 1.16)),
      ...constraints.flatMap(([a, b, c]) => [a ? Math.ceil(c / a) : 0, b ? Math.ceil(c / b) : 0]),
    )
    const list = vertices.filter(included).map(pair).join(' · ') || 'None'
    const optimum = optimal.map(pair).join(' · ') || 'None'
    return {
      challenge: {
        goal: 'Find an entire edge of optimal points.',
        hint: 'Make the objective parallel to a binding constraint.',
        why: 'All points between the two optimal vertices share the optimum.',
        met: status === 'Optimal edge',
      },
      scene: (
        <div className="math-view">
          <strong>
            {p.minimize ? 'Minimize' : 'Maximize'} <Formula tex={expression(p.u, p.v)} />
          </strong>
          <p>
            {constraints.map(([a, b, c], i) => (
              <span key={i}>
                {names[i]} ·{' '}
                <Formula
                  tex={
                    signs[i]
                      ? expression(-a, -b) + (strict[i] ? '>' : '\\ge ') + -c
                      : expression(a, b) + (strict[i] ? '<' : '\\le ') + c
                  }
                />
                <br />
              </span>
            ))}
            <Formula tex="x,y\ge0" />
          </p>
          <small>
            Drag a coloured boundary point to change its limit while keeping its slope fixed.
          </small>
          <Plane
            apply={['Move limit I here', (x, y) => ({ c: p.a * x + p.b * y })]}
            xRange={frame([extent])}
            yRange={frame([extent])}
            animation="Show constraints"
            keys={[
              ['I', '#155b4f', strict[0] ? 'dash' : undefined],
              ['II', '#6648aa', strict[1] ? 'dash' : undefined],
              ...(p.third
                ? [['III', '#b0671a', strict[2] ? 'dash' : undefined] as [string, string, string?]]
                : []),
              ['Feasible', '#217864'],
              ['Optimum', '#bc4814'],
            ]}
            inspect={(x, y) =>
              '(' +
              x +
              ', ' +
              y +
              ') · ' +
              (x >= 0 &&
              y >= 0 &&
              included([x, y]) &&
              constraints.every(([a, b, c]) => a * x + b * y <= c + 1e-9)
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
              const feasible = status === 'Infeasible' ? [] : constraints.reduce(clip, box)
              return (
                <>
                  {constraints.map((row, i) => (
                    <polygon
                      key={i}
                      opacity={Math.max(0, Math.min(1, t * 3 - i))}
                      points={clip(box, row).map(grid.point).join(' ')}
                      fill={i === 2 ? '#b0671a1f' : i ? '#6450af20' : '#21866d21'}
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
                        stroke={i === 2 ? '#b0671a' : i ? '#6648aa' : '#155b4f'}
                        strokeWidth="2.5"
                        strokeDasharray={strict[i] ? '6 4' : undefined}
                      />
                    )
                  })}
                  <g opacity={Math.max(0, t * 3 - 2)}>
                    {witness && face.length > 1 && (p.u || p.v) !== 0 && (
                      <polyline
                        points={face.map(grid.point).join(' ')}
                        stroke="#bc4814"
                        strokeWidth="7"
                      />
                    )}
                    {status === 'Optimal ray' &&
                      flat.map(([a, b], i) => (
                        <path
                          key={i}
                          d={`M${grid.point(face[0])}l${grid.scale * max * a} ${-grid.scale * max * b}`}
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
                        stroke={included(vertices[i]) ? 'white' : '#243d41'}
                        strokeWidth="1.5"
                        fill={
                          !included(vertices[i])
                            ? 'white'
                            : optimal.includes(vertices[i])
                              ? '#bc4814'
                              : '#16463b'
                        }
                      />
                    ))}
                  </g>
                  {constraints.map(([a, b, c], i) => {
                    if (!a && !b) return null
                    const s = signs[i] ? -1 : 1
                    const candidates: Point[] = []
                    for (const x of [grid.left, grid.right])
                      if (b) candidates.push([x, (c - a * x) / b])
                    for (const y of [grid.bottom, grid.top])
                      if (a) candidates.push([(c - b * y) / a, y])
                    const ends = candidates.filter(
                      ([x, y]) =>
                        x >= grid.left && x <= grid.right && y >= grid.bottom && y <= grid.top,
                    )
                    if (ends.length < 2 || t < 1) return null
                    const [x, y] = ends[0],
                      [u, v] = ends[1],
                      f = [0.36, 0.62, 0.48][i]
                    return (
                      <Handle
                        key={i}
                        label={'Limit ' + names[i]}
                        color={['#155b4f', '#6648aa', '#b0671a'][i]}
                        x={grid.x(x + (u - x) * f)}
                        y={grid.y(y + (v - y) * f)}
                        move={(px, py) => {
                          const [x, y] = grid.unproject(px, py)
                          return { [['c', 'f', 'k'][i]]: s * (a * x + b * y) }
                        }}
                      />
                    )
                  })}
                </>
              )
            }}
          </Plane>
          {vertices.length > 0 && (
            <details>
              <summary>Compare corner values</summary>
              <p>
                A tight constraint passes through that vertex. Substitute each point into the
                objective to compare scores.
              </p>
              {vertices.map(([x, y], i) => {
                const tight = constraints.flatMap(([a, b, c], j) =>
                  Math.abs(a * x + b * y - c) < 1e-9 && (a || b) ? [names[j]] : [],
                )
                if (!x) tight.push('x = 0')
                if (!y) tight.push('y = 0')
                return (
                  <p key={i}>
                    <strong>
                      {pair([x, y])} · {fmt(p.u * x + p.v * y)}
                    </strong>{' '}
                    · Tight {tight.join(', ')}{' '}
                    {!included(vertices[i])
                      ? '· Excluded'
                      : optimal.includes(vertices[i])
                        ? '· Optimal'
                        : ''}
                  </p>
                )
              })}
            </details>
          )}
          {strict.some(Boolean) && (
            <p>
              Dashed boundaries and hollow corners are excluded.{' '}
              {limit !== null && !witness
                ? 'The score approaches ' + fmt(limit) + ' but never reaches it.'
                : ''}
            </p>
          )}
          {witness && !optimal.length && <p>One optimal point · {pair(witness)}</p>}
          <p>Green overlap · feasible region. Large orange points mark optimal vertices.</p>
          <p>
            Vertices · {list}
            <br />
            Optimal vertices · {optimum}
          </p>
        </div>
      ),
      readings: {
        Result: status,
        [p.minimize ? 'Minimum' : 'Maximum']: best === null ? 'None' : fmt(best),
      },
      extraCells: {
        Vertices: list,
        'Optimal vertices': optimum,
        ...(limit !== null && !witness ? { 'Unattained limit': fmt(limit) } : {}),
        ...(witness && !optimal.length ? { 'Optimal point': pair(witness) } : {}),
      },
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
