import { fmt } from './contracts'
export type Point = [number, number]
interface Series {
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
}) {
  const h = tall ? tallHeight : 140
  const px = (v: number) => 54 + (388 * (v - x[0])) / (x[1] - x[0])
  const py = (v: number) => h - 36 - ((h - 56) * (v - y[0])) / (y[1] - y[0])
  const coord = ([a, b]: Point) => px(a) + ',' + py(b)
  const ticks = (range: Point) => [range[0], (range[0] + range[1]) / 2, range[1]]
  return (
    <div className="chart">
      <strong>{title}</strong>
      <svg viewBox={'0 0 470 ' + h} role="img" aria-label={title + ' against ' + xLabel}>
        {ticks(y).map((v) => (
          <g key={v}>
            <path d={'M54 ' + py(v) + 'h388'} stroke="#dbe8e4" />
            <text x="47" y={py(v) + 4} textAnchor="end">
              {fmt(+v.toPrecision(3))}
            </text>
          </g>
        ))}
        {ticks(x).map((v) => (
          <g key={v}>
            <path d={'M' + px(v) + ' 20v' + (h - 56)} stroke="#dbe8e4" />
            <text x={px(v)} y={h - 18} textAnchor="middle">
              {fmt(+v.toPrecision(3))}
            </text>
          </g>
        ))}
        <text x="248" y={h - 2} textAnchor="middle">
          {xLabel}
        </text>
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
          {lines.map(({ points, color = '#125c50', dash, dots }, i) => (
            <g key={i}>
              <polyline
                points={points.map(coord).join(' ')}
                stroke={color}
                strokeWidth="2.8"
                strokeDasharray={dash}
                fill="none"
              />
              {dots &&
                points.map(([a, b], j) => (
                  <circle key={j} cx={px(a)} cy={py(b)} r="5" fill={color} />
                ))}
            </g>
          ))}
        </svg>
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
    </div>
  )
}
