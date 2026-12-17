import { Formula } from '../../framework/Math'
import { useId } from 'react'
import type { Point } from '../../framework/Chart'
import { fmt, type Definition } from '../../framework/contracts'
import { Plane, plane } from '../../framework/Plane'
import { choice, fixed, target, whole } from '../math'
import { addition, magnitude } from './model'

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
const modes = ['Head to tail', 'Parallelogram', 'Components']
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
  version: '1',
  source: 'Mathematics 11 §5.2 · Physics 11 Unit 2',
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
    fixed('Opposites', { ...base, bx: -2, by: -5 }),
  ],
  view(p) {
    const { first, second, sum, a, b, length, direction } = addition(p)
    const grid = plane(
      -Math.max(2, -Math.min(...a, ...b, ...sum) + 1),
      Math.max(2, ...a, ...b, ...sum) + 1,
    )
    const pos = ([x, y]: Point): Point => [grid.x(x), grid.y(y)]
    const colors = ['#125c50', '#6150b7']
    const [one, two] = p.order ? colors.reverse() : colors
    return {
      scene: (
        <div className="math-view">
          <strong>
            <Formula tex={(p.order ? 'B+A' : 'A+B') + '=' + pair(sum)} />
          </strong>
          <Plane
            grid={grid}
            keys={[
              ['A', '#125c50'],
              ['B', '#6150b7'],
              ['Resultant', '#b84914', 'dashed'],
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
            <Arrow from={pos(origin)} to={pos(sum)} color="#b84914" dashed />
            {length === 0 && <circle cx={grid.x(0)} cy={grid.y(0)} r="6" fill="#b84914" />}
          </Plane>
          <p>
            <b style={{ color: '#125c50' }}>A</b> {describe(a)}
            <br />
            <b style={{ color: '#6150b7' }}>B</b> {describe(b)}
          </p>
          <p>
            Dashed orange arrow · resultant. Angles start at <Formula tex="+x" /> and turn
            counterclockwise.
          </p>
        </div>
      ),
      readings: {
        Resultant: pair(sum),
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
