import { Edit } from './manipulation'
import type { Inputs } from './contracts'
import { useContext, useState, type ReactNode, type PointerEvent } from 'react'
import { Notation } from './Math'
import './plot.css'

export type KeyItem = [string, string, string?]
type Props = {
  children: ReactNode
  label: string
  keys: KeyItem[]
  legend?: ReactNode
  xLabel?: string
  camera?: string
  panning?: boolean
  sweep?: number | null
  running?: boolean
  // Fractional plot bounds within the outer SVG.
  bounds: [number, number, number, number]
  read: (u: number, v: number) => string
  steps?: number
  endPosition?: number
  vertical?: boolean
  snap?: boolean
  apply?: [string, (u: number, v: number) => Inputs]
}
const clamp = (v: number) => Math.min(1, Math.max(0, v))
export function Plot({
  children,
  label,
  keys,
  legend,
  xLabel,
  camera,
  panning,
  sweep = null,
  running,
  bounds,
  read,
  steps = 100,
  endPosition = 1,
  vertical = false,
  snap = false,
  apply,
}: Props) {
  const edit = useContext(Edit)
  const [saved, set] = useState<[number, number] | null>(null)
  const [pinned, pin] = useState(false)
  const [previous, remember] = useState(camera)
  if (previous !== camera) {
    remember(camera)
    set(null)
    pin(false)
  }
  const position = panning ? null : sweep === null ? saved : [sweep, 0.5]
  const fixed = sweep === null && pinned
  const [left, top, right, bottom] = bounds
  function point(event: PointerEvent<HTMLDivElement>): [number, number] {
    const box = event.currentTarget.getBoundingClientRect()
    return [
      clamp(((event.clientX - box.left) / box.width - left) / (right - left)),
      clamp(((event.clientY - box.top) / box.height - top) / (bottom - top)),
    ]
  }
  const [raw, v] = position ?? [0.5, 0.5]
  const u = snap ? Math.round(raw * steps) / steps : raw
  const value = position ? read(u, v) : null
  return (
    <div className="plot">
      <div
        className="plot-surface"
        role="group"
        aria-label={
          panning
            ? 'Pan ' + label + '. Use arrow keys to move or Escape to stop.'
            : 'Inspect ' + label + '. Arrow keys move, Enter pins, Escape clears.'
        }
        tabIndex={0}
        onPointerMove={(e) => {
          if (!fixed && e.pointerType !== 'touch') set(point(e))
        }}
        onPointerDown={(e) => {
          if (e.button !== 0) return
          const next = point(e)
          const same = fixed && Math.abs(next[0] - u) < 0.012 && Math.abs(next[1] - v) < 0.03
          pin(!same)
          set(same ? null : next)
        }}
        onPointerLeave={() => {
          if (!fixed) set(null)
        }}
        onFocus={(e) => {
          if (e.currentTarget.matches(':focus-visible')) set((p) => p ?? [0.5, 0.5])
        }}
        onBlur={() => {
          if (!fixed) set(null)
        }}
        onKeyDown={(e) => {
          const d = (e.shiftKey ? 10 : 1) / steps
          switch (e.key) {
            case 'ArrowRight':
              set([clamp(u + d), v])
              break
            case 'ArrowLeft':
              set([clamp(u - d), v])
              break
            case 'ArrowUp':
              set([u, clamp(v - d)])
              break
            case 'ArrowDown':
              set([u, clamp(v + d)])
              break
            case 'Home':
              set([0, v])
              break
            case 'End':
              set([clamp(endPosition), v])
              break
            case 'Enter':
            case ' ':
              pin(!fixed)
              set([u, v])
              break
            case 'Escape':
              pin(false)
              set(null)
              break
            default:
              return
          }
          e.preventDefault()
        }}
      >
        {children}
        {position && (
          <>
            <i
              className="plot-rule"
              style={{
                left: (left + u * (right - left)) * 100 + '%',
                top: top * 100 + '%',
                height: (bottom - top) * 100 + '%',
              }}
            />
            {vertical && sweep === null && (
              <i
                className="plot-rule across"
                style={{
                  top: (top + v * (bottom - top)) * 100 + '%',
                  left: left * 100 + '%',
                  width: (right - left) * 100 + '%',
                }}
              />
            )}
          </>
        )}
      </div>
      {xLabel && (
        <div className="plot-axis-title">
          <Notation text={xLabel} />
        </div>
      )}
      <div className="plot-key">
        {legend ??
          keys.map(([name, color, style]) => (
            <span key={name}>
              <i
                className={style === 'point' ? 'point' : ''}
                style={{
                  borderColor: color,
                  borderTopStyle: style === 'point' || !style ? 'solid' : 'dashed',
                }}
              />
              <Notation text={name} />
            </span>
          ))}
      </div>
      <div className={'probe' + (position ? ' active' : '')} aria-live={running ? 'off' : 'polite'}>
        {panning ? (
          'Drag or use arrow keys to pan. Select the hand again to inspect.'
        ) : value ? (
          <>
            <Notation text={value} />
            {fixed && apply && (
              <button
                type="button"
                onClick={() => {
                  edit(apply[1](u, v))
                  pin(false)
                  set(null)
                }}
              >
                {apply[0]}
              </button>
            )}
            {fixed && (
              <button
                type="button"
                onClick={() => {
                  pin(false)
                  set(null)
                }}
              >
                Clear probe
              </button>
            )}
          </>
        ) : apply ? (
          'Tap or press Enter to pin, then choose “' + apply[0] + '”.'
        ) : (
          'Hover, tap or use arrow keys to inspect'
        )}
      </div>
    </div>
  )
}
