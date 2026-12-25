import { Handle } from './Handle'
import { Plane } from './Plane'
import { type KeyItem } from './Plot'
import { Notation } from './Math'
import { fmt } from './contracts'
export type Point = [number, number]
interface Series {
  name?: string
  points: Point[]
  color?: string
  dash?: string
  dots?: boolean
  scatter?: boolean
  bars?: boolean
}

export function Chart({
  title,
  xLabel,
  x,
  y,
  lines,
  marker,
  draggable = true,
  tall = false,
  cursor = false,
  marks = [],
  apply,
  discrete = false,
}: {
  title: string
  xLabel: string
  x: Point
  y: Point
  lines: Series[]
  marker?: Point
  draggable?: boolean
  tall?: boolean
  cursor?: boolean
  marks?: number[]
  apply?: [string, (x: number, y: number) => import('./contracts').Inputs]
  discrete?: boolean
}) {
  const keys: KeyItem[] = lines.map(({ name, color, dash, points, dots, scatter }) => [
    name ?? title,
    color ?? '#125c50',
    scatter || (dots && points.length === 1) ? 'point' : dash,
  ])
  if (marker)
    keys.push([apply && draggable ? 'Drag current point' : 'Current point', '#e26326', 'point'])
  if (marks.length) keys.push(['Change', '#9b502e', 'dashed'])
  function sample(t: number) {
    return lines.map(({ points, name, scatter }) => {
      // Read the plotted polyline. At a jump use the last point at that x.
      const exact = points.filter(([a]) => a === t).at(-1)
      let value = exact?.[1]
      if (value === undefined && !scatter && (!discrete || points.length === 2)) {
        for (let j = 1; j < points.length; j++) {
          const [a, b] = points[j - 1],
            [c, d] = points[j]
          if ((a < t && t < c) || (c < t && t < a)) {
            value = b + ((d - b) * (t - a)) / (c - a)
            break
          }
        }
      }

      return { name, value, exact }
    })
  }
  function inspect(t: number) {
    const readings = [xLabel + ' ' + fmt(t)]
    for (const { name, value, exact } of sample(t)) {
      if (value !== undefined) readings.push((name ?? title) + (exact ? ' ' : ' ≈ ') + fmt(value))
    }
    return readings.join(' · ')
  }
  return (
    <div className="chart">
      <strong>
        <Notation text={title} />
      </strong>

      <Plane
        label={title + ' against ' + xLabel}
        keys={keys}
        xLabel={xLabel}
        compact={!tall}
        vertical={false}
        edgeMarkers
        discrete={discrete}
        lastSample={
          discrete ? Math.max(...lines.map((line) => line.points.at(-1)?.[0] ?? x[0])) : undefined
        }
        xRange={x}
        yRange={y}
        inspect={inspect}
        apply={apply}
        trace={(t) => sample(t).map(({ value }) => [t, value ?? NaN])}
      >
        {({ x: px, y: py, point, top, bottom, left, right, unproject }) => (
          <>
            {marks
              .filter((v) => v >= left && v <= right)
              .map((v, i) => (
                <line
                  key={i}
                  x1={px(v)}
                  x2={px(v)}
                  y1={py(top)}
                  y2={py(bottom)}
                  stroke="#9b502e"
                  strokeWidth="2"
                  strokeDasharray="3 3"
                />
              ))}
            {lines.map(({ points, color = '#125c50', dash, dots, scatter, bars }, i) => (
              <g key={i}>
                {bars &&
                  points.map(([a, b], j) => {
                    const width = 0.84 * (px(1) - px(0))
                    return (
                      <rect
                        key={j}
                        x={px(a) - width / 2}
                        y={py(Math.max(b, 0))}
                        width={width}
                        height={Math.abs(py(0) - py(b))}
                        fill={color}
                        rx={Math.min(2, width / 4)}
                      />
                    )
                  })}
                {!scatter && !bars && (
                  <polyline
                    points={points.map(point).join(' ')}
                    stroke={color}
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                    strokeDasharray={dash}
                    fill="none"
                  />
                )}
                {(dots || scatter) &&
                  points.map(
                    ([a, b], j) =>
                      a >= left &&
                      a <= right &&
                      b >= bottom &&
                      b <= top && (
                        <circle key={j} cx={px(a)} cy={py(b)} r="4" fill={color} stroke="white" />
                      ),
                  )}
              </g>
            ))}
            {cursor && marker && marker[0] >= left && marker[0] <= right && (
              <line
                x1={px(marker[0])}
                x2={px(marker[0])}
                y1={py(top)}
                y2={py(bottom)}
                stroke="#96502a"
                strokeDasharray="4 3"
                strokeWidth={1.7}
              />
            )}
            {marker &&
              marker[0] >= left &&
              marker[0] <= right &&
              marker[1] >= bottom &&
              marker[1] <= top &&
              (apply && draggable ? (
                <Handle
                  label={apply[0]}
                  x={px(marker[0])}
                  y={py(marker[1])}
                  color="#e26326"
                  move={(u, v) => {
                    const [a, b] = unproject(u, v)
                    return apply[1](Math.min(x[1], Math.max(x[0], discrete ? Math.round(a) : a)), b)
                  }}
                />
              ) : (
                <circle
                  cx={px(marker[0])}
                  cy={py(marker[1])}
                  r="6"
                  fill="#e26326"
                  stroke="white"
                  strokeWidth="2"
                />
              ))}
          </>
        )}
      </Plane>
    </div>
  )
}
