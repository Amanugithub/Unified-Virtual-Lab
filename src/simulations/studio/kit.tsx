import type { ReactNode } from 'react'
import type { Inputs } from '../../framework/contracts'
import { Chart, type Point, Formula, fmt, green, violet, orange } from '../expansion/tools'
import { Rotate, type V } from '../expansion/Rotate'
import './studio.css'
export * from '../expansion/tools'
export { Rotate, type V }
export { Plane } from '../../framework/Plane'
export type { Inputs }
export function Explain({
  title,
  tex,
  children,
}: {
  title: string
  tex?: string
  children: ReactNode
}) {
  return (
    <details className="lab-task">
      <summary>{title}</summary>
      {tex && <Formula tex={tex} />}
      <p>{children}</p>
    </details>
  )
}
export function Trend({
  title,
  axis,
  max,
  min = 0,
  value,
  curves,
  set,
  discrete = false,
  includeZero = true,
}: {
  title: string
  axis: string
  max: number
  min?: number
  value: number
  curves: [string, (x: number) => number][]
  set?: [string, string]
  discrete?: boolean
  includeZero?: boolean
}) {
  const n = discrete ? max - min : 180
  const lines = curves.map(([name, f], i) => ({
    name,
    color: [green, violet, orange][i],
    points: Array.from({ length: n + 1 }, (_, k): Point => {
      const u = min + ((max - min) * k) / n
      return [u, f(u)]
    }),
  }))
  const ys = lines.flatMap((l) => l.points.map((v) => v[1])),
    lo = Math.min(includeZero ? 0 : Infinity, ...ys),
    hi = Math.max(includeZero ? 0 : -Infinity, ...ys),
    pad = (hi - lo || 1) * 0.09
  return (
    <Chart
      title={title}
      xLabel={axis}
      x={[min, max]}
      y={[lo - pad, hi + pad]}
      discrete={discrete}
      lines={lines}
      marker={[value, curves[0][1](value)]}
      apply={set ? [set[0], (x) => ({ [set[1]]: x })] : undefined}
    />
  )
}
export function Ball({
  at,
  color,
  label,
  r = 15,
}: {
  at: V
  color: string
  label?: string
  r?: number
}) {
  return (
    <g transform={'translate(' + at[0] + ' ' + at[1] + ')'}>
      <circle r={r} fill={color} />
      <circle r={r * 0.28} cx={-r * 0.36} cy={-r * 0.38} fill="white" opacity=".26" />
      <circle r={r} fill="none" stroke="white" opacity=".42" />
      {label && (
        <text y="5" textAnchor="middle">
          {label}
        </text>
      )}
    </g>
  )
}
export function Bars({ items, ceiling = 0 }: { items: [string, number][]; ceiling?: number }) {
  const max = Math.max(ceiling, ...items.map(([, v]) => Math.abs(v)), 1e-15)
  return (
    <div className="study-bars">
      {items.map(([label, v], i) => (
        <div key={label}>
          {label} <strong>{fmt(v)}</strong>
          <div>
            <div
              style={{
                background: [green, violet, orange][i % 3],
                width: (100 * Math.abs(v)) / max + '%',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
