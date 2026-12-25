import {
  useEffect,
  useEffectEvent,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { Pause, Play, Square } from 'lucide-react'
import { Notation, Formula } from './Math'
import { GraphTools } from './GraphTools'
import { Plot, type KeyItem } from './Plot'
import type { Point } from './Chart'
import { fmt, type Inputs } from './contracts'
import { home, clamp, span, navigate, ticks, windowRange, type View } from './viewport'

type Grid = {
  x: (v: number) => number
  y: (v: number) => number
  point: (p: Point) => string
  unproject: (px: number, py: number) => Point
  scale: number
  left: number
  right: number
  top: number
  bottom: number
  width: number
  height: number
}
type Props = {
  xRange: Point
  yRange: Point
  children: (grid: Grid, progress: number) => ReactNode
  label: string
  keys: KeyItem[]
  apply?: [string, (x: number, y: number) => Inputs]
  inspect?: (x: number, y: number) => string
  discrete?: boolean
  lastSample?: number
  integerY?: boolean
  independent?: boolean
  edgeMarkers?: boolean
  xLabel?: string
  yLabel?: string
  compact?: boolean
  vertical?: boolean
  animation?: string
  steps?: number
  trace?: (x: number) => Point[]
}
// Subdivide major ticks into readable intervals (e.g. 5 units into five 1-unit cells).
function spacing(labels: number[], length: number, pixels: number) {
  const step = labels.length > 1 ? labels[1] - labels[0] : length
  const divisor = Math.round(step / 10 ** Math.floor(Math.log10(step))) === 5 ? 5 : 4
  return Math.max(5, (pixels * step) / length / divisor)
}
function tickText(n: number) {
  if (n === 0) return '0'
  return Math.abs(n) >= 1e5 || Math.abs(n) < 0.001
    ? n.toExponential(2).replace(/\.?0+e/, 'e')
    : String(+n.toPrecision(6))
}
export function Plane({
  xRange,
  yRange,
  children,
  label,
  keys,
  apply,
  inspect,
  discrete = false,
  lastSample,
  integerY = false,
  independent = false,
  edgeMarkers = false,
  xLabel,
  yLabel,
  compact,
  vertical = true,
  animation,
  steps,
  trace,
}: Props) {
  const id = useId()
  const box = useRef<HTMLDivElement>(null)
  const [width, resize] = useState(520)
  const [expanded, expand] = useState(false)
  const [pan, enablePan] = useState(false)
  const [view, set] = useState(home)
  const drag = useRef<{ x: number; y: number; initial: View } | null>(null)
  const [running, play] = useState(false)
  const [progress, move] = useState<number | null>(null)
  const bounded = !!xLabel
  const height = expanded
    ? clamp(width * 0.65, 400, 645)
    : compact
      ? clamp(width * 0.55, 200, 295)
      : clamp(width * 0.64, 290, 430)
  const l = bounded ? 52 : 42,
    r = width - 22,
    t = 24,
    b = height - (bounded ? 50 : 29)
  const w = r - l,
    h = b - t
  const scale = Math.min(w / span(xRange), h / span(yRange))
  function pad(range: Point, length: number): Point {
    const inset = (length / scale - span(range)) / 2
    return bounded || independent ? range : [range[0] - inset, range[1] + inset]
  }
  const [left, right] = windowRange(pad(xRange, w), view.u, view.size, discrete)
  const [bottom, top] = windowRange(pad(yRange, h), view.v, view.size)
  const grid = useMemo(() => {
    const x = (a: number) => l + (w * (a - left)) / (right - left)
    const y = (a: number) => b - (h * (a - bottom)) / (top - bottom)
    return {
      left,
      right,
      bottom,
      top,
      width,
      height,
      x,
      y,
      scale: w / (right - left),
      unproject: (px: number, py: number): Point => [
        left + ((px - l) * (right - left)) / w,
        bottom + ((b - py) * (top - bottom)) / h,
      ],
      point: ([a, b]: Point) => x(a) + ',' + y(b),
    }
  }, [left, right, top, bottom, l, w, b, h, width, height])
  const { x, y } = grid
  const world = (u: number) => left + u * (right - left)
  const phase = animation ? (progress ?? 1) : 1
  const shapes = useMemo(() => children(grid, phase), [grid, phase, children])
  const xt = ticks(left, right, w * (bounded ? 0.96 : 1.25)).filter(
    (a) => !discrete || Number.isInteger(a),
  )
  const yt = ticks(bottom, top, h * 1.75).filter(
    (n) => !integerY || top - bottom < 2 || Number.isInteger(n),
  )
  const xs =
    discrete && right - left <= 5
      ? Array.from({ length: right - left + 1 }, (_, i) => left + i)
      : xt
  const progressX =
    progress === null ? null : discrete ? Math.round(world(progress)) : world(progress)
  const bounds: [number, number, number, number] = [l / width, t / height, r / width, b / height]
  function stop() {
    play(false)
    move(null)
  }
  function zoom(factor: number, u = 0.5, v = 0.5) {
    stop()
    set(navigate(view, factor, u, v, bounded))
  }
  function shift(initial: View, du: number, dv: number) {
    set(
      navigate(
        { ...initial, u: initial.u + du * initial.size, v: initial.v + dv * initial.size },
        1,
        0.5,
        0.5,
        bounded,
      ),
    )
  }
  useLayoutEffect(() => {
    if (typeof ResizeObserver === 'undefined') return
    const measure = () =>
      resize(Math.max(220, Math.round(box.current!.getBoundingClientRect().width)))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])
  const wheel = useEffectEvent((e: WheelEvent) => {
    if (!e.ctrlKey && !e.metaKey) return
    const surface = box.current?.querySelector('.plot-surface')
    if (!surface?.contains(e.target as Node)) return
    e.preventDefault()
    const rect = surface.getBoundingClientRect()
    zoom(
      Math.exp(clamp(e.deltaY, -150, 150) * 0.003),
      clamp((((e.clientX - rect.left) * width) / rect.width - l) / w, 0, 1),
      clamp((b - ((e.clientY - rect.top) * height) / rect.height) / h, 0, 1),
    )
  })
  useEffect(() => {
    const el = box.current!
    const handle = (e: WheelEvent) => wheel(e)
    el.addEventListener('wheel', handle, { passive: false })
    return () => el.removeEventListener('wheel', handle)
  }, [])
  const start = useEffectEvent(() => progress ?? 0)
  useEffect(() => {
    if (!running) return
    const duration = animation ? 2400 : 6000
    const origin = performance.now() - start() * duration
    let frame: number
    function update(now: number) {
      const next = clamp((now - origin) / duration, 0, 1)
      move(next)
      if (next < 1) frame = requestAnimationFrame(update)
      else play(false)
    }
    frame = requestAnimationFrame(update)
    const hide = () => {
      if (document.hidden) play(false)
    }
    document.addEventListener('visibilitychange', hide)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', hide)
    }
  }, [running, animation])
  const surface = (target: EventTarget) => (target as Element).closest('.plot-surface')
  const gutter = edgeMarkers ? 7 : 1
  const action = animation ?? 'Trace'
  return (
    <div
      className={'graph-frame' + (expanded ? ' wide' : '') + (pan ? ' panning' : '')}
      ref={box}
      onPointerDownCapture={(e) => {
        const area = surface(e.target)
        if (!area || e.button !== 0 || !e.isPrimary) return
        stop()
        if (!pan) return
        e.stopPropagation()
        area.setPointerCapture(e.pointerId)
        drag.current = { x: e.clientX, y: e.clientY, initial: view }
      }}
      onPointerMoveCapture={(e) => {
        if (!pan || !surface(e.target)) return
        e.stopPropagation()
        const d = drag.current
        if (d && surface(e.target)?.hasPointerCapture(e.pointerId))
          shift(d.initial, (d.x - e.clientX) / w, (e.clientY - d.y) / h)
      }}
      onLostPointerCapture={() => {
        drag.current = null
      }}
      onKeyDownCapture={(e) => {
        if (e.key === 'Escape') {
          stop()
          enablePan(false)
          expand(false)
        }
        if (!surface(e.target)) return
        stop()
        if (!pan) return
        const dx = Number(e.key === 'ArrowRight') - Number(e.key === 'ArrowLeft'),
          dy = Number(e.key === 'ArrowUp') - Number(e.key === 'ArrowDown')
        if (!dx && !dy) return
        e.preventDefault()
        e.stopPropagation()
        shift(view, dx / 6, dy / 6)
      }}
    >
      <div className="graph-bar">
        <div className="graph-play">
          <button
            type="button"
            onClick={() => {
              enablePan(false)
              if (!running && (progress === null || progress === 1)) move(0)
              play(!running)
            }}
          >
            {running ? <Pause /> : <Play />}
            {running ? 'Pause' : progress === 1 ? 'Replay' : progress === null ? action : 'Resume'}
          </button>
          {progress !== null && (
            <button type="button" aria-label="Stop animation" title="Stop animation" onClick={stop}>
              <Square />
            </button>
          )}
        </div>
        <GraphTools
          zoom={zoom}
          pan={pan}
          enablePan={(on) => {
            stop()
            if (on && bounded && view.size === 1) zoom(2 / 3)
            enablePan(on)
          }}
          fit={() => {
            stop()
            set(home)
          }}
          expanded={expanded}
          expand={expand}
          atMin={view.size >= (bounded ? 1 : 8)}
          atMax={view.size <= 1 / 64}
        />
      </div>
      {progress !== null && (
        <input
          type="range"
          className="graph-scrub"
          aria-label={action + ' progress'}
          aria-valuetext={Math.round(progress * 100) + '%'}
          min={0}
          max={1000}
          step={1}
          value={Math.round(progress * 1000)}
          onChange={(e) => {
            play(false)
            move(e.currentTarget.valueAsNumber / 1000)
          }}
        />
      )}
      <Plot
        label={label}
        keys={keys}
        vertical={vertical}
        bounds={bounds}
        snap={discrete}
        endPosition={lastSample === undefined ? 1 : (lastSample - left) / (right - left)}
        camera={[view.u, view.v, view.size, pan, progress !== null].join(',')}
        panning={pan}
        sweep={animation ? null : progress}
        running={running}
        steps={
          discrete
            ? right - left
            : (steps ??
              (bounded ? 100 : Math.max(100, Math.min(500, Math.round((right - left) * 10)))))
        }
        read={(u, v) => {
          const a = bounded ? world(u) : +world(u).toFixed(7),
            c = +(top - v * (top - bottom)).toFixed(9)
          return inspect ? inspect(a, c) : 'x = ' + fmt(a) + ' · y = ' + fmt(c)
        }}
        apply={apply && [apply[0], (u, v) => apply[1](world(u), top - v * (top - bottom))]}
      >
        <svg className="plane" role="img" aria-label={label} viewBox={`0 0 ${width} ${height}`}>
          <defs>
            <clipPath id={id}>
              <rect x={l - gutter} y={t - gutter} width={w + 2 * gutter} height={h + 2 * gutter} />
            </clipPath>
            <pattern
              id={id + 'minor'}
              x={x(xs[0] ?? left)}
              y={y(yt[0] ?? top)}
              width={spacing(xs, right - left, w)}
              height={spacing(yt, top - bottom, h)}
              patternUnits="userSpaceOnUse"
            >
              <path d="M0 500V0H500" stroke="#e4efeb" fill="none" />
            </pattern>
          </defs>
          <rect x={l} y={t} width={w} height={h} fill={`url(#${id}minor)`} />
          {xs.map((n) => (
            <g key={n}>
              <path d={`M${x(n)} ${t}V${b}`} stroke={n ? '#d8e7e2' : '#74938c'} />
              <text
                x={x(n)}
                y={b + 18}
                textAnchor={x(n) > width - 29 && tickText(n).length > 5 ? 'end' : 'middle'}
              >
                {tickText(n)}
              </text>
            </g>
          ))}
          {yt.map((n) => (
            <g key={n}>
              <path d={`M${l} ${y(n)}H${r}`} stroke={n ? '#d8e7e2' : '#74938c'} />
              <text
                x={l - 7}
                y={y(n) + 4}
                textAnchor="end"
                style={{ fontSize: tickText(n).length > 5 ? 10 : 12 }}
              >
                {tickText(n)}
              </text>
            </g>
          ))}
          {bounded ? (
            <>
              <path d={`M${l} ${t}V${b}H${r}`} stroke="#74938c" fill="none" />
              <foreignObject x={l} y={b + 24} width={w} height="25">
                <div style={{ textAlign: 'center' }}>
                  <Notation text={xLabel} />
                </div>
              </foreignObject>
              {yLabel && (
                <foreignObject x={l} y="0" width={w} height="24">
                  <Notation text={yLabel} />
                </foreignObject>
              )}
            </>
          ) : (
            <>
              <foreignObject x={r + 4} y={clamp(y(0) - 11, t, b - 15)} width="18" height="24">
                <Formula tex="x" />
              </foreignObject>
              <foreignObject x={clamp(x(0) - 4, l, r - 10)} y="0" width="20" height="24">
                <Formula tex="y" />
              </foreignObject>
            </>
          )}
          <g clipPath={`url(#${id})`}>{shapes}</g>
          {progressX !== null &&
            trace?.(progressX).map(
              ([a, v], i) =>
                v >= bottom &&
                v <= top && (
                  <circle
                    key={i}
                    cx={x(a)}
                    cy={y(v)}
                    r={5}
                    stroke="white"
                    strokeWidth="2"
                    fill={keys[i]?.[1] ?? '#17483d'}
                  />
                ),
            )}
        </svg>
      </Plot>
    </div>
  )
}
