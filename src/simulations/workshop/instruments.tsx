import type { ReactNode } from 'react'
import { Scene, Rail } from './bench'
export * from './bench'
export function Note({ children }: { children: ReactNode }) {
  return <p className="bench-note">{children}</p>
}
export function Text({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor="middle">
      {children}
    </text>
  )
}
export function Scale({
  name,
  label,
  value,
  min,
  max,
}: {
  name: string
  label: string
  value: number
  min: number
  max: number
}) {
  return (
    <Scene height={52} label={'Adjust ' + label}>
      <Rail name={name} label={label} value={value} min={min} max={max} y={26} />
    </Scene>
  )
}
