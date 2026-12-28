import { useRef, useState } from 'react'
import { fmt } from './contracts'
import { GroundGrid, Orientation } from './Orientation'
import { Box } from 'lucide-react'

type Point3 = [number, number, number]
type Model = { kind: 'tank'; fraction: number; air: boolean } | { kind: 'gas'; litres: number }
type Face = { points: Point3[]; color: string; opacity: number }

// Orthographic camera. y is height above the base. The horizontal plane is x,z.
function ring(width: number, y: number): Point3[] {
  return [
    [-width, y, -width],
    [width, y, -width],
    [width, y, width],
    [-width, y, width],
  ]
}
function prism(width: number, low: number, high: number, colors: string[], opacity = 1): Face[] {
  if (high <= low) return []
  const bottom = ring(width, low),
    top = ring(width, high)
  return [
    ...bottom.map((v, i) => {
      const j = (i + 1) % 4
      return { points: [v, bottom[j], top[j], top[i]], color: colors[i % 2], opacity }
    }),
    { points: top, color: colors[2], opacity },
  ]
}

export function VolumeView(model: Model) {
  const [yaw, turn] = useState(32)
  const [tilt, lift] = useState(18)
  const start = useRef<[number, number, number, number] | null>(null)
  const [open, toggle] = useState(false)
  return (
    <details onToggle={(event) => toggle(event.currentTarget.open)} className="volume-view">
      <summary>
        <Box size={17} />
        Inspect volume in 3D
      </summary>
      {open && renderView()}
    </details>
  )
  function renderView() {
    const a = (yaw * Math.PI) / 180,
      b = (tilt * Math.PI) / 180
    const depth = ([x, , z]: Point3) => x * Math.sin(a) + z * Math.cos(a)
    const project = (p: Point3) => [
      205 + p[0] * Math.cos(a) - p[2] * Math.sin(a),
      154 - (p[1] - 88) * Math.cos(b) + depth(p) * Math.sin(b),
    ]
    const path = (points: Point3[]) => points.map((p) => project(p).join(',')).join(' ')
    function faces(parts: Face[]) {
      return parts
        .sort(
          (a, b) =>
            a.points.reduce((n, p) => n + depth(p), 0) - b.points.reduce((n, p) => n + depth(p), 0),
        )
        .map(({ points, color, opacity }, i) => (
          <polygon
            key={i}
            points={path(points)}
            stroke="#225751"
            strokeWidth=".9"
            fill={color}
            opacity={opacity}
          />
        ))
    }
    const gas = model.kind === 'gas'
    const height = gas ? model.litres * 1.8 : 90
    const bottom = gas ? 0 : model.air ? 111 : model.fraction === 1 ? 17 : 90 - 56 * model.fraction
    const label = gas
      ? fmt(model.litres) + ' L · 24 sample particles'
      : fmt(model.fraction * 100) + '% of the block under water'
    const particles: Point3[] = Array.from({ length: 24 }, (_, i) => [
      Math.sin(i * 7) * 56,
      (0.08 + (0.84 * ((i * 7) % 24)) / 23) * height,
      Math.cos(i * 3) * 55,
    ])
    const fluid = ['#2298ac', '#31869b', '#6ccbc3']
    return (
      <>
        <svg
          viewBox="0 0 410 312"
          className="plane"
          role="img"
          aria-label={label}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return
            e.currentTarget.setPointerCapture(e.pointerId)
            start.current = [e.clientX, e.clientY, yaw, tilt]
          }}
          onLostPointerCapture={() => {
            start.current = null
          }}
          onPointerMove={(e) => {
            if (!start.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return
            const [x, y, angle, elevation] = start.current
            turn((angle + (Math.round(e.clientX - x) % 360) + 360) % 360)
            lift(Math.max(0, Math.min(65, elevation + Math.round((y - e.clientY) / 2))))
          }}
        >
          <rect width="410" height="312" rx="20" fill="var(--night-inset, #ebf5f2)" />
          <GroundGrid project={project} light />
          <polygon points={path(ring(74, 0))} fill="#b2d7cd" />
          {ring(74, 0).map(([x, , z], i) => (
            <polyline
              key={i}
              points={path([
                [x, 0, z],
                [x, 182, z],
              ])}
              stroke="#60938c"
              strokeWidth="2"
            />
          ))}
          {gas ? (
            <>
              {faces(prism(73, 0, height, fluid, 0.18))}
              {particles
                .sort((x, y) => depth(x) - depth(y))
                .map((p, i) => {
                  const [x, y] = project(p)
                  return <circle key={i} cx={x} cy={y} r="4.5" fill="#116c61" stroke="#ebfffa" />
                })}
              {faces(prism(74, height, height + 6, ['#274e50', '#507779', '#77a099'], 0.5))}
            </>
          ) : (
            <>
              {faces(prism(73, 0, height, fluid, 0.23))}
              {faces(
                prism(28, bottom, Math.min(bottom + 56, height), ['#246d91', '#3593aa', '#65cbd4']),
              )}
              {faces(
                prism(28, Math.max(height, bottom), bottom + 56, ['#bf652b', '#e59845', '#f7cc77']),
              )}
            </>
          )}
          <polygon points={path(ring(74, 182))} stroke="#47857b" strokeWidth="2" fill="none" />
          <polygon
            points={path(ring(74, height))}
            stroke="#187576"
            strokeDasharray="4 4"
            fill="none"
          />
          <Orientation project={project} />
        </svg>
        <strong>{label}</strong>
        <p>
          Drag to rotate.{' '}
          {gas
            ? 'A square chamber with the same volume shows spacing as the piston moves. Particle positions are illustrative.'
            : 'Blue shows the displaced volume. Orange stays dry. Block size is normalized.'}
        </p>
        <label>
          Rotate
          <input
            type="range"
            min="0"
            max="359"
            value={yaw}
            onChange={(e) => turn(+e.target.value)}
          />
        </label>
        <label>
          Tilt
          <input
            type="range"
            min="0"
            max="65"
            value={tilt}
            onChange={(e) => lift(+e.target.value)}
          />
        </label>
      </>
    )
  }
}
