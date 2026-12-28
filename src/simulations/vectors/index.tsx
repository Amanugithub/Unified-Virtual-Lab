import { Handle } from '../../framework/Handle'
import { Formula } from '../../framework/Math'
import { useId } from 'react'
import type { Point } from '../../framework/Chart'
import { fmt, type Definition } from '../../framework/contracts'
import { frame } from '../../framework/viewport'
import { Plane } from '../../framework/Plane'
import { choice, fixed, target, whole } from '../math'
import { addition, magnitude, compareVectors } from './model'

const origin: Point = [0, 0]
const pair = (p: Point) => '(' + p.join(', ') + ')'
const describe = (p: Point) => {
  const { direction, length } = magnitude(p)
  return (
    <>
      <Formula tex={pair(p)} /> · {fmt(length)} units ·{' '}
      {direction === null ? 'undefined direction' : <Formula tex={fmt(direction) + '^\\circ'} />}
    </>
  )
}
const components = { ax: 2, ay: 5, bx: 7, by: 3 }
const base = { ...components, order: 0, diagram: 0 }
const reverse = { ...base, order: 1 }
const modes = ['Head to tail', 'Parallelogram', 'Components', 'Projection']
function Arrow({
  from,
  to,
  color,
  dashed = false,
}: {
  from: Point
  to: Point
  color: string
  dashed?: boolean
}) {
  const id = useId()
  if (from[0] === to[0] && from[1] === to[1]) return null
  return (
    <g>
      <defs>
        <marker
          id={id}
          markerWidth="9"
          markerHeight="9"
          refX="8"
          refY="4.5"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M0 0L9 4.5 0 9Z" fill={color} />
        </marker>
      </defs>
      <line
        x1={from[0]}
        y1={from[1]}
        x2={to[0]}
        y2={to[1]}
        stroke={color}
        strokeWidth="3"
        strokeDasharray={dashed ? '6 4' : undefined}
        markerEnd={'url(#' + id + ')'}
      />
    </g>
  )
}
export default {
  id: 'SIM-M-17',
  activity: 'ACT-04',
  version: '2',
  source: 'Mathematics 11 §§5.2–5.3 · Physics 11 Unit 2',
  notes:
    'Whole grid units. Angles increase counterclockwise from positive x. A zero displacement has no direction.',
  fields: [
    choice('diagram', 'Diagram', modes),
    choice('order', 'Addition order', ['A + B', 'B + A']),
    ...(['ax', 'ay', 'bx', 'by'] as const).map((k) =>
      whole(k, k[0].toUpperCase() + ' · ' + k[1] + ' (units)', base[k], -10, 10),
    ),
  ],
  presets: [
    fixed('A then B', base),
    fixed('B then A', reverse),
    fixed('Right angle', { ...base, diagram: 3, ax: 4, ay: 2, bx: -2, by: 4 }),
    fixed('Project B onto A', { ...base, diagram: 3, ax: 5, ay: 1, bx: 3, by: 5 }),
    fixed('Opposites', { ...base, bx: -2, by: -5 }),
  ],
  view(p) {
    const { first, second, sum, a, b, length, direction } = addition(p)
    const { dot, angle, foot } = compareVectors(a, b)
    const project = p.diagram === 3
    const colors = ['#125c50', '#6150b7']
    const [one, two] = p.order ? colors.reverse() : colors
    return {
      challenge: {
        goal: 'Make a resultant of length five using two nonzero vectors.',
        hint: 'Try a total horizontal component of three and a vertical component of four.',
        why: 'The sum of the squared components is 25.',
        met: length === 5 && a.some(Boolean) && b.some(Boolean),
      },
      scene: (
        <div className="math-view">
          <strong>
            <Formula tex={(p.order ? 'B+A' : 'A+B') + '=' + pair(sum)} />
          </strong>
          <Plane
            xRange={frame([a[0], b[0], sum[0], project && foot ? foot[0] : 0])}
            yRange={frame([a[1], b[1], sum[1], project && foot ? foot[1] : 0])}
            animation={project ? 'Project vector' : 'Walk vectors'}
            keys={[
              ['A', '#125c50'],
              ['B', '#6150b7'],
              [project ? 'Projection' : 'Resultant', '#b84914', 'dashed'],
            ]}
            inspect={(x, y) =>
              '(' + x + ', ' + y + ') · Distance from origin ' + fmt(Math.hypot(x, y))
            }
            label={
              modes[p.diagram] +
              ': ' +
              pair(first) +
              ' plus ' +
              pair(second) +
              ' gives ' +
              pair(sum)
            }
          >
            {(grid, t) => {
              const pos = ([x, y]: Point): Point => [grid.x(x), grid.y(y)]
              const tip = first.map(
                (n, i) => n * Math.min(1, 2 * t) + second[i] * Math.max(0, 2 * t - 1),
              ) as Point
              return (
                <>
                  {p.diagram === 2 &&
                    [a, b].map(([x, y], i) => (
                      <path
                        key={i}
                        d={`M${grid.point(origin)}H${grid.x(x)}V${grid.y(y)}H${grid.x(0)}`}
                        fill="none"
                        stroke={i ? '#6150b7' : '#125c50'}
                        strokeDasharray="4 4"
                      />
                    ))}
                  <Arrow from={pos(origin)} to={pos(first)} color={one} />
                  <Arrow
                    from={pos(p.diagram === 0 ? first : origin)}
                    to={pos(p.diagram === 0 ? sum : second)}
                    color={two}
                  />
                  {p.diagram === 1 && (
                    <>
                      <Arrow from={pos(first)} to={pos(sum)} color={two} dashed />
                      <Arrow from={pos(second)} to={pos(sum)} color={one} dashed />
                    </>
                  )}
                  {project ? (
                    foot && (
                      <>
                        <path
                          d={'M' + grid.point(b) + 'L' + grid.point(foot)}
                          stroke="#647c79"
                          strokeDasharray="4 4"
                          fill="none"
                        />
                        <Arrow from={pos(origin)} to={pos(foot)} color="#b84914" dashed />
                        <circle
                          cx={grid.x(b[0] + t * (foot[0] - b[0]))}
                          cy={grid.y(b[1] + t * (foot[1] - b[1]))}
                          r="5"
                          fill="#b84914"
                        />
                      </>
                    )
                  ) : (
                    <Arrow from={pos(origin)} to={pos(sum)} color="#b84914" dashed />
                  )}
                  {!project && length === 0 && (
                    <circle cx={grid.x(0)} cy={grid.y(0)} r="6" fill="#b84914" />
                  )}
                  {[first, p.diagram === 0 ? sum : second].map(([x, y], i) => {
                    const key = p.order === i ? 'a' : 'b'
                    const [ox, oy] = i && p.diagram === 0 ? first : origin
                    return (
                      <Handle
                        key={i}
                        label={key.toUpperCase()}
                        x={grid.x(x)}
                        y={grid.y(y)}
                        color={i ? two : one}
                        move={(u, v) => ({
                          [key + 'x']: (u - grid.x(ox)) / grid.scale,
                          [key + 'y']: (grid.y(oy) - v) / grid.scale,
                        })}
                      />
                    )
                  })}
                  {!project && t < 1 && (
                    <g pointerEvents="none">
                      <path
                        d={
                          'M' +
                          grid.point(origin) +
                          'L' +
                          grid.point(t < 0.5 ? tip : first) +
                          'L' +
                          grid.point(tip)
                        }
                        stroke="#bf541e"
                        strokeWidth="4"
                        fill="none"
                      />
                      <circle
                        cx={grid.x(tip[0])}
                        cy={grid.y(tip[1])}
                        r="7"
                        fill="#bf541e"
                        stroke="white"
                        strokeWidth="2"
                      />
                    </g>
                  )}
                </>
              )
            }}
          </Plane>
          <small>Drag either arrow tip to change its components.</small>
          <p>
            <b style={{ color: 'var(--green)' }}>A</b> {describe(a)}
            <br />
            <b style={{ color: 'var(--night-purple, #6150b7)' }}>B</b> {describe(b)}
          </p>
          {project ? (
            <>
              <Formula tex={String.raw`A\cdot B=(${p.ax})(${p.bx})+(${p.ay})(${p.by})=${dot}`} />
              <p>
                {angle === null
                  ? 'A zero vector has no direction.'
                  : dot === 0
                    ? 'The vectors are perpendicular. The projection is zero.'
                    : dot < 0
                      ? 'The projection points opposite to A.'
                      : 'The projection points along A.'}
              </p>
              {foot ? (
                <Formula
                  tex={String.raw`\mathrm{proj}_A B=\frac{A\cdot B}{A\cdot A}A=${pair(foot.map((v) => +fmt(v)) as Point)}`}
                />
              ) : (
                <p>Choose a nonzero A to define its axis.</p>
              )}
            </>
          ) : (
            <p>
              Dashed orange arrow · resultant. Angles start at <Formula tex="+x" /> and turn
              counterclockwise.
            </p>
          )}
        </div>
      ),
      readings: {
        Resultant: pair(sum),
        'Dot product': String(dot),
        'Angle between': angle === null ? 'Undefined (zero vector)' : fmt(angle) + '°',
        Magnitude: fmt(length) + ' units',
        Direction: direction === null ? 'Undefined (zero vector)' : fmt(direction) + '°',
      },
    }
  },
  guide: {
    title: 'Does order matter?',
    predict: 'Will reversing two walks change the endpoint?',
    steps: [
      'Select A then B and record the resultant.',
      'Select B then A and record again. Check the parallelogram.',
    ],
    conclude: 'Compare the paths, final components, length and direction. What stayed the same?',
    targets: [
      target('A then B', { ...components, order: 0 }, 'Resultant'),
      target('B then A', { ...components, order: 1 }, 'Resultant'),
    ],
  },
} satisfies Definition
