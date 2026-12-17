import { Plot, type KeyItem } from './Plot'
import { Notation } from './Math'
import { fmt } from './contracts'
export type Point = [number, number]
interface Series {
  name?: string
  points: Point[]
  color?: string
  dash?: string
  dots?: boolean
}
const tallHeight = 290
export const plotRatio = 388 / (tallHeight - 56)
export function Chart({
  title,
  xLabel,
  x,
  y,
  lines,
  marker,
  tall = false,
  cursor = false,
  marks = [],
  discrete = false,
}: {
  title: string
  xLabel: string
  x: Point
  y: Point
  lines: Series[]
  marker?: Point
  tall?: boolean
  cursor?: boolean
  marks?: number[]
  discrete?: boolean
}) {
  const h = tall ? tallHeight : 175
  const px = (v: number) => 54 + (388 * (v - x[0])) / (x[1] - x[0])
  const py = (v: number) => h - 36 - ((h - 56) * (v - y[0])) / (y[1] - y[0])
  const coord = ([a, b]: Point) => px(a) + ',' + py(b)
  const ticks = (range: Point) => [range[0], (range[0] + range[1]) / 2, range[1]]
  const keys: KeyItem[] = lines.map(({ name, color, dash, points, dots }) => [
    name ?? title,
    color ?? '#125c50',
    dots && points.length === 1 ? 'point' : dash,
  ])
  if (marker) keys.push(['Current point', '#e26326', 'point'])
  if (marks.length) keys.push(['Change', '#9b502e', 'dashed'])
  function inspect(u: number) {
    const raw = x[0] + u * (x[1] - x[0])
    const t = discrete ? Math.round(raw) : raw
    const readings = [xLabel + ' ' + fmt(t)]
    for (const { points, name } of lines) {
      // Read the plotted polyline. At a jump use the last point at that x.
      const exact = points.filter(([a]) => a === t).at(-1)
      let value = exact?.[1]
      if (value === undefined && (!discrete || points.length === 2)) {
        for (let j = 1; j < points.length; j++) {
          const [a, b] = points[j - 1],
            [c, d] = points[j]
          if ((a < t && t < c) || (c < t && t < a)) {
            value = b + ((d - b) * (t - a)) / (c - a)
            break
          }
        }
      }
      if (value !== undefined) readings.push((name ?? title) + (exact ? ' ' : ' ≈ ') + fmt(value))
    }
    return readings.join(' · ')
  }
  return (
    <div className="chart">
      <strong>
        <Notation text={title} />
      </strong>
      <Plot
        label={title}
        keys={keys}
        read={inspect}
        snap={discrete}
        steps={discrete ? x[1] - x[0] : 100}
        bounds={[54 / 470, 20 / h, 442 / 470, (h - 36) / h]}
      >
        <svg viewBox={'0 0 470 ' + h} role="img" aria-label={title + ' against ' + xLabel}>
          {ticks(y).map((v) => (
            <g key={v}>
              <path d={'M54 ' + py(v) + 'h388'} stroke="#dbe8e4" />
              <text
                x="47"
                y={py(v) + 4}
                textAnchor="end"
                style={{ fontSize: fmt(+v.toPrecision(3)).length > 6 ? 10 : 14 }}
              >
                {fmt(+v.toPrecision(3))}
              </text>
            </g>
          ))}
          {[...new Set(ticks(x).map((t) => (discrete ? Math.round(t) : t)))].map((v) => (
            <g key={v}>
              <path d={'M' + px(v) + ' 20v' + (h - 56)} stroke="#dbe8e4" />
              <text x={px(v)} y={h - 22} textAnchor="middle">
                {fmt(+v.toPrecision(3))}
              </text>
            </g>
          ))}
          <foreignObject x="54" y={h - 19} width="388" height="19">
            <div style={{ textAlign: 'center', fontSize: 15 }}>
              <Notation text={xLabel} />
            </div>
          </foreignObject>
          <svg
            x="54"
            y="20"
            width="388"
            height={h - 56}
            viewBox={'54 20 388 ' + (h - 56)}
            overflow="hidden"
          >
            {y[0] < 0 && y[1] > 0 && <path stroke="#9aafab" d={'M54 ' + py(0) + 'h388'} />}
            {x[0] < 0 && x[1] > 0 && <path stroke="#9aafab" d={'M' + px(0) + ' 20v' + (h - 56)} />}
            {marks.map((v, i) => (
              <line
                key={i}
                x1={px(v)}
                x2={px(v)}
                y1={20}
                y2={h - 36}
                stroke="#9b502e"
                strokeWidth="2"
                strokeDasharray="3 3"
              />
            ))}
            {lines.map(({ points, color = '#125c50', dash }, i) => (
              <g key={i}>
                <polyline
                  points={points.map(coord).join(' ')}
                  stroke={color}
                  strokeWidth="2.8"
                  strokeDasharray={dash}
                  fill="none"
                />
              </g>
            ))}
          </svg>
          {/* Keep the full marker visible when its centre lies on the plot boundary. */}
          {lines.map(
            ({ dots, points, color = '#125c50' }, i) =>
              dots && (
                <g key={i}>
                  {points.map(
                    ([a, b], j) =>
                      a >= x[0] &&
                      a <= x[1] &&
                      b >= y[0] &&
                      b <= y[1] && <circle key={j} cx={px(a)} cy={py(b)} r="5" fill={color} />,
                  )}
                </g>
              ),
          )}
          {cursor && marker && (
            <line
              x1={px(marker[0])}
              x2={px(marker[0])}
              y1={20}
              y2={h - 36}
              stroke="#96502a"
              strokeDasharray="4 3"
              strokeWidth={1.7}
            />
          )}
          {marker && (
            <circle
              cx={px(marker[0])}
              cy={py(marker[1])}
              r="6"
              fill="#e26326"
              stroke="white"
              strokeWidth="2"
            />
          )}
        </svg>
      </Plot>
    </div>
  )
}
