import { GroundGrid, Orientation } from '../../framework/Orientation'
import { ControlHelp } from '../../framework/ControlHelp'
import { useState, useEffect, useRef, useId, type ReactNode } from 'react'
export type V = [number, number, number]
export type Project = (p: V) => V
export function Rotate({
  label,
  initialYaw = 0.47,
  children,
}: {
  label: string
  initialYaw?: number
  children: (project: Project) => ReactNode
}) {
  const [angles, set] = useState([initialYaw, 0.3])
  const [spin, turn] = useState(false)
  const [zoom, magnify] = useState(1)
  const viewport = useRef<HTMLDivElement>(null)
  const [visible, show] = useState(true)
  useEffect(() => {
    if (!spin || !viewport.current || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => show(entry.isIntersecting))
    observer.observe(viewport.current)
    return () => observer.disconnect()
  }, [spin])
  useEffect(() => {
    if (!spin || !visible) return
    let frame = 0,
      last = performance.now()
    function step(now: number) {
      if (now > last) {
        const change = Math.min(now - last, 100) * 0.0006
        set(([a, b]) => [a + change, b])
        last = now
      }
      frame = requestAnimationFrame(step)
    }
    const pause = () => turn(false)
    document.addEventListener('visibilitychange', pause)
    frame = requestAnimationFrame(step)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', pause)
    }
  }, [spin, visible])
  function face(a: number, b: number) {
    turn(false)
    set([a, b])
  }
  const anchor = useRef<number[]>([])
  const [a, b] = angles
  const ca = Math.cos(a),
    sa = Math.sin(a),
    cb = Math.cos(b),
    sb = Math.sin(b)
  const project: Project = ([x, y, z]) => {
    const u = x * ca - z * sa,
      v = x * sa + z * ca
    return [220 + u, 160 - y * cb + v * sb, v * cb + y * sb]
  }
  const id = useId()
  return (
    <>
      <div
        className="orbit-globe"
        ref={viewport}
        aria-describedby={id + '-help'}
        role="group"
        aria-label={label}
        tabIndex={0}
        onPointerDown={(e) => {
          turn(false)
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
          if (e.altKey || e.metaKey || e.ctrlKey) return
          if (e.key === 'Home') {
            e.preventDefault()
            face(initialYaw, 0.3)
            magnify(1)
            return
          }
          if (['+', '=', '-'].includes(e.key)) {
            e.preventDefault()
            magnify((z) =>
              Math.min(
                2,
                Math.max(0.7, Math.round((z + (e.key === '-' ? -0.05 : 0.05)) * 100) / 100),
              ),
            )
            return
          }
          const i = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].indexOf(e.key)
          if (i < 0) return
          turn(false)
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
          <g transform={'translate(220 160) scale(' + zoom + ') translate(-220 -160)'}>
            <GroundGrid project={project} />
            {children(project)}
          </g>
          <Orientation project={project} />
        </svg>
      </div>
      <div className="presets">
        <button aria-pressed={spin} onClick={() => turn(!spin)}>
          {spin ? 'Pause spin' : 'Spin model'}
        </button>
        <button onClick={() => face(0, Math.PI / 2)}>Top view</button>
        <button onClick={() => face(0, 0)}>Front view</button>
        <button onClick={() => face(Math.PI / 2, 0)}>Side view</button>
        <button
          onClick={() => {
            face(initialYaw, 0.3)
            magnify(1)
          }}
        >
          Reset camera
        </button>
        <ControlHelp
          label="Model zoom"
          text="Enlarge or shrink the view without changing the physical model. Reset camera restores the original scale."
        />{' '}
        <input
          aria-label="Model zoom"
          type="range"
          min=".7"
          max="2"
          step=".05"
          value={zoom}
          onChange={(e) => magnify(+e.target.value)}
        />
        <small>{Math.round(zoom * 100)}%</small>
      </div>
      <small id={id + '-help'}>
        Drag or use arrow keys to rotate. Use + and − to zoom and Home to reset.
      </small>
    </>
  )
}
