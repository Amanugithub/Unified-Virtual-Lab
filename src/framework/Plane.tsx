import { useId, type ReactNode } from 'react'
import type { Point } from './Chart'
import { fmt } from './contracts'

// Equal units on both axes. Leave a gutter for ticks and axis names.
export function plane(min: number, max: number) {
  const scale = 320 / (max - min)
  const x = (n: number) => 45 + (n - min) * scale
  const y = (n: number) => 338 - (n - min) * scale
  const point = ([a, b]: Point) => x(a) + ',' + y(b)
  return { x, y, point, scale, min, max }
}
export function Plane({
  grid,
  children,
  label,
}: {
  grid: ReturnType<typeof plane>
  children: ReactNode
  label: string
}) {
  const { x, y, min, max } = grid
  const id = useId()
  const step = Math.max(1, Math.ceil((max - min) / 8))
  const ticks = Array.from(
    { length: Math.floor(max / step) - Math.ceil(min / step) + 1 },
    (_, i) => (i + Math.ceil(min / step)) * step,
  )
  return (
    <svg className="plane" role="img" aria-label={label} viewBox="0 0 400 372">
      <defs>
        <clipPath id={id}>
          <rect x="45" y="18" width="320" height="320" />
        </clipPath>
      </defs>
      <rect x="45" y="18" width="320" height="320" fill="#f5faf8" />
      {ticks.map((v) => (
        <g key={v}>
          <path d={`M${x(v)} 18v320 M45 ${y(v)}h320`} stroke={v === 0 ? '#66867e' : '#d8e7e1'} />
          <text x={x(v)} y="358" textAnchor="middle">
            {fmt(v)}
          </text>
          <text x="36" y={y(v) + 5} textAnchor="end">
            {fmt(v)}
          </text>
        </g>
      ))}
      <text x="377" y={y(0) + 4}>
        x
      </text>
      <text x={x(0) - 3} y="14">
        y
      </text>
      <g clipPath={`url(#${id})`}>{children}</g>
    </svg>
  )
}
