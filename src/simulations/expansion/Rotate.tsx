import { useState, useRef, useId, type ReactNode } from 'react'
export type V = [number, number, number]
export type Project = (p: V) => V
export function Rotate({
  label,
  children,
}: {
  label: string
  children: (project: Project) => ReactNode
}) {
  const [angles, set] = useState([0.47, 0.3])
  const anchor = useRef<number[]>([])
  const [a, b] = angles
  const project: Project = ([x, y, z]) => {
    const u = x * Math.cos(a) - z * Math.sin(a),
      v = x * Math.sin(a) + z * Math.cos(a)
    return [220 + u, 160 - y * Math.cos(b) + v * Math.sin(b), v * Math.cos(b) + y * Math.sin(b)]
  }
  const id = useId()
  return (
    <>
      <div
        className="orbit-globe"
        role="group"
        aria-label={label}
        tabIndex={0}
        onPointerDown={(e) => {
          anchor.current = [e.clientX, e.clientY, a, b]
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            const [x, y, u, v] = anchor.current
            set([u - (e.clientX - x) * 0.013, v + (e.clientY - y) * 0.013])
          }
        }}
        onKeyDown={(e) => {
          const i = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].indexOf(e.key)
          if (i < 0) return
          e.preventDefault()
          set([
            a + (i === 0 ? 0.15 : i === 1 ? -0.15 : 0),
            b + (i === 2 ? -0.15 : i === 3 ? 0.15 : 0),
          ])
        }}
      >
        <svg viewBox="0 0 440 320" role="img" aria-label={label}>
          <defs>
            <pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r=".9" fill="#b6dce5" opacity=".23" />
            </pattern>
          </defs>
          <rect fill={'url(#' + id + ')'} width="440" height="320" />
          {children(project)}
        </svg>
      </div>
      <div className="presets">
        <button onClick={() => set([0, 0])}>Front view</button>
        <button onClick={() => set([Math.PI / 2, 0])}>Side view</button>
        <button onClick={() => set([0.47, 0.3])}>Reset camera</button>
      </div>
      <small>Rotate the model by dragging it or focusing it and using arrow keys.</small>
    </>
  )
}
