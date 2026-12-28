import { GraphTools } from '../../framework/GraphTools'
import {
  useEffect,
  useEffectEvent,
  useContext,
  useId,
  useMemo,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { Play, Pause, Focus } from 'lucide-react'
import { Handle } from '../../framework/Handle'
import { Formula } from '../../framework/Math'
import { Edit } from '../../framework/manipulation'
import { Plot } from '../../framework/Plot'
import { fmt } from '../../framework/contracts'
import { sampleFunction } from '../functions/expression'
import { approachRows, type Measurement } from './model'
import { fit, ticks, clamp, type Camera } from './viewport'

const green = 'var(--night-mint, #087563)',
  orange = 'var(--night-orange, #d25015)',
  indigo = 'var(--night-purple, #6246cd)',
  blue = 'var(--night-blue, #487496)'
const layers = [
  ['Curve', green],
  ['Secant', orange],
  ['Tangent', indigo],
  ['Normal', blue],
  ['Rise & run', 'var(--night-orange, #a16b26)'],
] as const
export function Graph({ m }: { m: Measurement }) {
  const { a, h, b, ya, yb, fn, tangent, secant, issue } = m
  const id = useId()
  const edit = useContext(Edit)
  const [restart, remember] = useState(0.5)
  const [running, run] = useState(false)
  const animation = useRef({ start: 0, h: 0, a: 0 })
  const advance = useEffectEvent(() => {
    const origin = animation.current
    if (issue || origin.a !== a || Math.abs(h) <= 0.0001) {
      run(false)
      return
    }

    const progress = Math.min(1, (performance.now() - origin.start) / 3400)
    const next =
      Math.sign(origin.h) *
      Math.max(0.0001, Number((Math.abs(origin.h) * (1 - progress) ** 3).toFixed(4)))
    if (next !== h) {
      edit({ h: next })
    }
  })
  useEffect(() => {
    if (!running) return
    const stop = () => run(false)
    let frame: number
    function draw() {
      advance()
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    document.addEventListener('visibilitychange', stop)
    document.addEventListener('pointerdown', stop)
    document.addEventListener('keydown', stop)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', stop)
      document.removeEventListener('pointerdown', stop)
      document.removeEventListener('keydown', stop)
    }
  }, [running])
  const box = useRef<HTMLDivElement>(null)
  const [width, resize] = useState(660)
  const [expanded, expand] = useState(false)
  const [pan, enablePan] = useState(false)
  const [camera, set] = useState<Camera | null>(null)
  const [show, toggle] = useState([true, true, true, false, true])
  const drag = useRef<{ x: number; y: number; initial: Camera } | null>(null)
  useLayoutEffect(() => {
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(([entry]) =>
      resize(Math.max(240, Math.round(entry.contentRect.width))),
    )
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])
  const height = expanded
    ? Math.max(400, Math.min(660, width * 0.72))
    : clamp(width * 0.61, 320, 425)
  const aspect = width / height
  const view = camera ?? fit(m, aspect)
  const { cx, cy, span } = view
  const scale = height / span
  const X = (v: number) => width / 2 + (v - cx) * scale,
    Y = (v: number) => height / 2 - (v - cy) * scale
  const world = (px: number) => cx + (px - width / 2) / scale
  const left = world(0),
    right = world(width)
  const x0 = clamp(X(0), 26, width - 24),
    y0 = clamp(Y(0), 20, height - 27)
  const xt = ticks(left, right, width),
    yt = ticks(cy - span / 2, cy + span / 2, height)
  const paths = useMemo(
    () => sampleFunction(fn.at, left, right, cy - span / 2, cy + span / 2),
    [fn, left, right, cy, span],
  )
  function zoom(factor: number, focusX = cx, focusY = cy) {
    const next = clamp(span * factor, 0.0001, 4e10)
    set({
      cx: cx + (focusX - cx) * (1 - next / span),
      cy: cy + (focusY - cy) * (1 - next / span),
      span: next,
    })
  }
  const wheelZoom = useEffectEvent((event: WheelEvent) => {
    if (!event.ctrlKey && !event.metaKey) return
    const svg = box.current?.querySelector('.plot-surface > svg')
    if (!svg || !svg.contains(event.target as Node)) return
    event.preventDefault()
    const rect = svg.getBoundingClientRect()
    zoom(
      Math.exp(clamp(event.deltaY, -150, 150) * 0.003),
      world(event.clientX - rect.left),
      cy + (height / 2 - event.clientY + rect.top) / scale,
    )
  })
  useEffect(() => {
    const el = box.current!
    const wheel = (event: WheelEvent) => wheelZoom(event)
    el.addEventListener('wheel', wheel, { passive: false })
    return () => el.removeEventListener('wheel', wheel)
  }, [])
  const near = Math.hypot(X(a) - X(b), Y(ya) - Y(yb)) < 36
  const inside = (x: number, y: number) =>
    X(x) > 10 && X(x) < width - 10 && Y(y) > 10 && Y(y) < height - 10
  const finite = Number.isFinite
  const step = (x: number) => (Math.abs(x - a) < 0.0001 ? (x < a ? -0.0001 : 0.0001) : x - a)
  const legend = (
    <>
      {layers.map(([label, color], i) => (
        <button
          key={label}
          aria-pressed={show[i]}
          disabled={i === 1 || i === 4 ? !!issue : i === 2 || i === 3 ? !finite(tangent) : false}
          onClick={() => toggle(show.map((v, j) => (j === i ? !v : v)))}
        >
          <i style={{ borderColor: color, borderTopStyle: i > 1 ? 'dashed' : 'solid' }} />
          {label}
        </button>
      ))}
    </>
  )
  function line(dx: number, dy: number, color: string, dash?: string) {
    if (Math.abs(ya) > 1e10) return null
    const length = (Math.hypot(width, height) + Math.hypot(X(a), Y(ya))) / Math.hypot(dx, dy)
    return (
      <line
        x1={X(a) - length * dx}
        x2={X(a) + length * dx}
        y1={Y(ya) + length * dy}
        y2={Y(ya) - length * dy}
        stroke={color}
        strokeWidth="2.3"
        strokeDasharray={dash}
      />
    )
  }
  function point(first: boolean) {
    const x = first ? a : b,
      y = first ? ya : yb
    if (!inside(x, y)) return null
    const color = first ? '#087563' : '#bf4611'
    const direction = first ? -Math.sign(h) : Math.sign(h)
    const lx = clamp(X(x) + direction * (near ? 30 : 22), 14, width - 14)
    const ly = clamp(Y(y) + (first ? -18 : 18), 15, height - 15)
    return (
      <g>
        {near && <line x1={X(x)} x2={lx} y1={Y(y)} y2={ly} stroke={color} />}
        <circle cx={X(x)} cy={Y(y)} r="5" fill={color} />
        {!near && (
          <g pointerEvents="none">
            <rect x={lx - 11} y={ly - 11} width="22" height="22" rx="8" fill={color} />
            <text
              x={lx}
              y={ly + 4.5}
              textAnchor="middle"
              style={{ fill: 'white', fontWeight: 700 }}
            >
              {first ? 'A' : 'B'}
            </text>
          </g>
        )}
        <Handle
          label={first ? 'Point A' : 'Point B'}
          x={near ? lx : X(x)}
          y={near ? ly : Y(y)}
          color={color}
          badge={near ? (first ? 'A' : 'B') : undefined}
          move={(u) => {
            const next = world(u - (near ? lx - X(x) : 0))
            return { [first ? 'a' : 'h']: first ? next : step(next) }
          }}
        />
      </g>
    )
  }
  const finished = Math.abs(h) <= 0.0001
  const [compare, showComparison] = useState(false)
  const sides = compare ? approachRows(m) : []
  const axisX = x0 === X(0),
    axisY = y0 === Y(0)
  const tick = (n: number) => String(+n.toPrecision(9))
  return (
    <div
      onKeyDownCapture={(e) => {
        if (!pan || !(e.target as HTMLElement).classList.contains('plot-surface')) return
        const dx = Number(e.key === 'ArrowRight') - Number(e.key === 'ArrowLeft')
        const dy = Number(e.key === 'ArrowUp') - Number(e.key === 'ArrowDown')
        if (!dx && !dy) return
        e.preventDefault()
        e.stopPropagation()
        set({ cx: cx + (dx * span) / 8, cy: cy + (dy * span) / 8, span })
      }}
      ref={box}
      className={'slope-graph' + (expanded ? ' wide' : '')}
    >
      <div className="slope-tools">
        <div className="rule">
          <Formula tex={'f(x)=' + fn.tex} />
        </div>
        <GraphTools
          zoom={zoom}
          pan={pan}
          enablePan={enablePan}
          fit={() => set(null)}
          expanded={expanded}
          expand={expand}
        >
          <button
            aria-label="Focus on A and B"
            title="Focus on A and B"
            disabled={!!issue}
            onClick={() => set(fit(m, aspect, true))}
          >
            <Focus />
          </button>
        </GraphTools>
      </div>
      <div className="slope-strip">
        <button
          className="approach"
          disabled={!!issue}
          onPointerDown={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
          onClick={() => {
            if (!running) {
              const next = finished ? Math.sign(h) * restart : h
              remember(Math.abs(next))
              if (finished) edit({ h: next })
              animation.current = { start: performance.now(), h: next, a }
            }
            run(!running)
          }}
        >
          {running ? <Pause size={15} /> : <Play size={15} />}
          {running ? 'Pause' : finished ? 'Replay approach' : 'Approach A'}
        </button>
        <Formula tex={'h=' + fmt(h)} />
        <span>
          Secant <b>{issue ? '—' : fmt(secant)}</b>
        </span>
        <span>
          Tangent <b>{finite(tangent) ? fmt(tangent) : '—'}</b>
        </span>
      </div>
      <Plot
        label="Function and slopes"
        keys={[]}
        legend={legend}
        bounds={[0, 0, 1, 1]}
        steps={200}
        read={(u) => {
          const x = world(u * width),
            v = fn.at(x)
          return 'x = ' + fmt(x) + ' · f(x) = ' + (finite(v) ? fmt(v) : 'Undefined')
        }}
        apply={['Move B', (u) => ({ h: step(world(u * width)) })]}
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Coordinate plane with points A and B"
          className={pan ? 'pan' : ''}
          onPointerDown={(e) => {
            if (!pan || e.button !== 0) return
            e.stopPropagation()
            e.currentTarget.setPointerCapture(e.pointerId)
            drag.current = { x: e.clientX, y: e.clientY, initial: view }
          }}
          onPointerMove={(e) => {
            if (!pan) return
            e.stopPropagation()
            const d = drag.current
            if (d && e.currentTarget.hasPointerCapture(e.pointerId))
              set({
                ...d.initial,
                cx: d.initial.cx + (d.x - e.clientX) / scale,
                cy: d.initial.cy + (e.clientY - d.y) / scale,
              })
          }}
          onLostPointerCapture={() => {
            drag.current = null
          }}
        >
          <defs>
            <pattern
              id={id}
              width={(scale * (xt[1] - xt[0])) / 4}
              height={(scale * (xt[1] - xt[0])) / 4}
              x={X(xt[0])}
              y={Y(yt[0])}
              patternUnits="userSpaceOnUse"
            >
              <path d="M0 1000V0H1000" stroke="var(--grid-minor)" strokeWidth="1" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${id})`} />
          {xt.map((v) => (
            <path key={v} d={`M${X(v)} 0V${height}`} stroke="var(--grid-major)" />
          ))}
          {yt.map((v) => (
            <path key={v} d={`M0 ${Y(v)}H${width}`} stroke="var(--grid-major)" />
          ))}
          <path
            d={
              (axisY ? `M0 ${y0}H${width - 5}m-7 -4l7 4-7 4` : '') +
              (axisX ? `M${x0} ${height}V5m-4 7l4-7 4 7` : '')
            }
            stroke="var(--axis)"
            strokeWidth="1.5"
            fill="none"
          />
          <g className="tick">
            {xt.map(
              (v) =>
                X(v) > 20 &&
                X(v) < width - 32 &&
                Math.abs(X(v) - x0) > 18 && (
                  <text key={v} x={X(v)} y={y0 + 17} textAnchor="middle">
                    {tick(v)}
                  </text>
                ),
            )}
            {yt.map(
              (v) =>
                Y(v) > 26 &&
                Y(v) < height - 12 &&
                Math.abs(Y(v) - y0) > 15 && (
                  <text
                    key={v}
                    x={x0 < 50 ? x0 + 8 : x0 - 8}
                    y={Y(v) + 4}
                    textAnchor={x0 < 50 ? 'start' : 'end'}
                  >
                    {tick(v)}
                  </text>
                ),
            )}
            {X(0) === x0 && Y(0) === y0 && (
              <text x={x0 - 15} y={y0 + 17}>
                0
              </text>
            )}
          </g>
          <foreignObject x={width - 22} y={y0 - 26} width="20" height="24">
            <Formula tex="x" />
          </foreignObject>
          <foreignObject x={x0 + 9} y="1" width="20" height="24">
            <Formula tex="y" />
          </foreignObject>
          {!issue && show[4] && (
            <path
              d={`M${X(a)} ${Y(ya)}H${X(b)}V${Y(yb)}`}
              fill="#efa23322"
              stroke="#b97a2f"
              strokeWidth="1.7"
              strokeDasharray="4 3"
            />
          )}
          {show[0] &&
            paths.map((points, i) => (
              <polyline
                key={i}
                points={points.map(([u, v]) => X(u) + ',' + Y(v)).join(' ')}
                fill="none"
                stroke={green}
                strokeWidth="3.4"
                strokeLinejoin="round"
              />
            ))}
          {show[3] && finite(tangent) && line(-tangent, 1, blue, '3 5')}
          {show[1] && !issue && line(1, secant, orange)}
          {show[2] && finite(tangent) && line(1, tangent, indigo, '9 5')}
          {point(true)}
          {point(false)}
        </svg>
      </Plot>
      <div className="slope-tip">
        {issue ??
          (pan
            ? 'Drag the grid or use arrow keys to pan. Turn off the hand to inspect.'
            : !inside(a, ya) || !inside(b, yb)
              ? 'A point is off screen. Choose Fit to bring it back.'
              : 'Drag A to shift the pair or B to change the step. Select a legend item to hide or show it.')}
      </div>
      <div className="slope-actions">
        <button onClick={() => edit({ h: -h })}>Reverse step</button>
        <button
          disabled={Math.abs(h) <= 0.0001}
          onClick={() => edit({ h: Math.sign(h) * Math.max(0.0001, Math.abs(h) / 2) })}
        >
          Halve step
        </button>
        <button disabled={Math.abs(h) > 5} onClick={() => edit({ h: h * 2 })}>
          Double step
        </button>
      </div>
      <details
        className="limit-table"
        onToggle={(event) => showComparison(event.currentTarget.open)}
      >
        <summary>Compare slopes from both sides</summary>
        <p>Choose a slope to move B. Compare both columns as the step shrinks.</p>
        {compare && (
          <table aria-label="Left and right secant slopes">
            <thead>
              <tr>
                <th>Step size</th>
                <th>From left</th>
                <th>From right</th>
              </tr>
            </thead>
            <tbody>
              {sides.map(({ step, left, right, active }) => (
                <tr key={step}>
                  <th>{step}</th>
                  {[left, right].map((value, i) => (
                    <td key={i}>
                      <button
                        disabled={!finite(value)}
                        aria-pressed={active && (i === 0 ? h < 0 : h > 0)}
                        onClick={() => edit({ h: i ? step : -step })}
                      >
                        {finite(value) ? fmt(value) : '—'}
                      </button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </details>
    </div>
  )
}
