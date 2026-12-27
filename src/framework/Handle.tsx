import { useContext, useRef, useEffect } from 'react'
import { Edit } from './manipulation'
import type { Inputs } from './contracts'

// Keep the coordinate transform from pointer-down when a graph auto-scales.
type MapPoint = (x: number, y: number) => Inputs
export function Handle({
  x,
  y,
  label,
  move,
  color = '#c14c1a',
  badge,
}: {
  x: number
  y: number
  label: string
  move: MapPoint
  color?: string
  badge?: string
}) {
  const edit = useContext(Edit)
  const target = useRef<SVGGElement>(null)
  // Some touch browsers only honour touch-action on the outer SVG. Keep the rest of the drawing scrollable.
  useEffect(() => {
    const node = target.current!
    const hold = (event: TouchEvent) => {
      if (event.touches.length === 1 && event.cancelable) event.preventDefault()
    }
    node.addEventListener('touchstart', hold, { passive: false })
    return () => node.removeEventListener('touchstart', hold)
  }, [])
  const drag = useRef<{ inverse: DOMMatrix; map: MapPoint } | null>(null)
  return (
    <g
      className="grip"
      ref={target}
      transform={`translate(${x} ${y})`}
      data-handle={label}
      onPointerDown={(e) => {
        if (e.button !== 0 || !e.isPrimary) return
        e.stopPropagation()
        const inverse = e.currentTarget.ownerSVGElement?.getScreenCTM()?.inverse()
        if (!inverse) return
        // Preserve the grab offset, especially on enlarged touch targets.
        const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(inverse)
        drag.current = { inverse, map: (px, py) => move(x + (px - point.x), y + (py - point.y)) }
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => {
        if (!drag.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return
        e.stopPropagation()
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(drag.current.inverse)
        edit(drag.current.map(p.x, p.y))
      }}
      onLostPointerCapture={() => {
        drag.current = null
      }}
    >
      <title>Drag to change {label}</title>
      <circle r="17" fill="transparent" />
      {badge ? (
        <>
          <circle r="12" fill={color} stroke="white" strokeWidth="2" />
          <text y="4.5" textAnchor="middle" fill="white" fontWeight="700" fontSize="13">
            {badge}
          </text>
        </>
      ) : (
        <>
          <circle r="11" fill={color} opacity=".2" />
          <circle r="7" fill={color} stroke="white" strokeWidth="2" />
          <circle r="2" fill="white" />
        </>
      )}
    </g>
  )
}
