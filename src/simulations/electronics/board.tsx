import type { ReactNode } from 'react'
import { Scene } from '../workshop/bench'
import './electronics.css'
export * from '../workshop/bench'

export function Board({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="electronics">
      <Scene label={label}>
        <rect
          x="6"
          y="6"
          width="428"
          height="224"
          rx="16"
          fill="none"
          stroke="#819c9b"
          opacity=".38"
        />
        {[
          [17, 17],
          [423, 17],
          [17, 219],
          [423, 219],
        ].map(([x, y]) => (
          <circle key={x + ',' + y} cx={x} cy={y} r="3" fill="#78979a" />
        ))}
        {children}
      </Scene>
    </div>
  )
}
export function Wire({
  d,
  on = false,
  reverse = false,
}: {
  d: string
  on?: boolean
  reverse?: boolean
}) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path className={on ? 'trace-on' : 'trace-off'} d={d} strokeWidth="4" />
      {on && (
        <path
          className="pulse-wire"
          d={d}
          strokeWidth="2.5"
          style={{ animationDirection: reverse ? 'reverse' : 'normal' }}
        />
      )}
    </g>
  )
}
export function Label({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor="middle">
      {children}
    </text>
  )
}
export function Lamp({
  x,
  y,
  level,
  color = '#ffc44a',
}: {
  x: number
  y: number
  level: number
  color?: string
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[36, 27].map((r) => (
        <circle key={r} r={r} fill={color} opacity={0.18 * level} />
      ))}
      <circle r="18" fill={level ? color : '#96abaf'} stroke="#526e77" strokeWidth="2" />
      <path d="M-9-9L9 9M-9 9L9-9" strokeWidth="2.5" stroke="#293741" />
      <circle cx="-6" cy="-9" r="4" fill="white" opacity=".7" />
    </g>
  )
}
export function Readout({ children }: { children: ReactNode }) {
  return <div className="instrument-note">{children}</div>
}
