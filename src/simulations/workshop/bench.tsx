import { green, violet, orange, fmt, Handle, Actions } from '../studio/kit'
import './bench.css'
export * from '../studio/kit'
export const range = (n: number) => Array.from({ length: n }, (_, i) => i)
export function Arrow({
  x,
  y,
  u,
  v,
  color = green,
}: {
  x: number
  y: number
  u: number
  v: number
  color?: string
}) {
  const d = Math.hypot(u - x, v - y)
  if (d < 0.1) return null
  return (
    <g
      transform={
        'translate(' + x + ' ' + y + ') rotate(' + (Math.atan2(v - y, u - x) * 180) / Math.PI + ')'
      }
    >
      <path d={'M0 0H' + d} stroke={color} strokeWidth={2.4} />
      <path
        transform={'translate(' + d + ' 0) scale(' + Math.min(1, d / 14) + ')'}
        fill={color}
        d="M0 0L-10 -5L-8 0L-10 5Z"
      />
    </g>
  )
}
export function Rail({
  name,
  label,
  value,
  min,
  max,
  y = 204,
  color = violet,
}: {
  name: string
  label: string
  value: number
  min: number
  max: number
  y?: number
  color?: string
}) {
  const end = 156 + (254 * (value - min)) / (max - min)
  return (
    <g>
      <text x="16" y={y + 5}>
        {label} {fmt(value)}
      </text>
      <path d={'M156 ' + y + 'H410'} stroke="#b9d2cf" strokeWidth="7" strokeLinecap="round" />
      <path d={'M156 ' + y + 'H' + end} stroke={color} strokeWidth="7" strokeLinecap="round" />
      <Handle
        label={label}
        x={end}
        y={y}
        color={color}
        move={(x) => ({ [name]: min + ((x - 156) * (max - min)) / 254 })}
      />
    </g>
  )
}
export function Meter({ items }: { items: [string, number][] }) {
  const max = Math.max(1e-9, ...items.map((a) => Math.abs(a[1])))
  return (
    <div className="bench-meters">
      {items.map(([s, v], i) => (
        <div key={s}>
          <span>{s}</span>
          <div>
            <i
              style={{
                width: (Math.abs(v) / max) * 100 + '%',
                background: [green, violet, orange][i % 3],
              }}
            />
          </div>
          <b>{fmt(v)}</b>
        </div>
      ))}
    </div>
  )
}
export function Pick({ name, items }: { name: string; items: string[] }) {
  return <Actions items={items.map((s, i) => [s, { [name]: i }])} />
}
