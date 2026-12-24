import { ControlHelp } from '../../framework/ControlHelp'
import { useContext, useState, useEffect, useEffectEvent, type ReactNode } from 'react'
import { Edit } from '../../framework/manipulation'
import type { Inputs } from '../../framework/contracts'
import './labs.css'
export { investigation, field, Actions, green, violet, orange } from '../investigations/shared'
export { choice, whole } from '../math'
export { fmt } from '../../framework/contracts'
export { Formula } from '../../framework/Math'
export { Chart, type Point } from '../../framework/Chart'
export { Handle } from '../../framework/Handle'
export function Scene({
  label,
  children,
  height = 236,
}: {
  label: string
  children: ReactNode
  height?: number
}) {
  return (
    <svg role="img" aria-label={label} className="plane lab-art" viewBox={'0 0 440 ' + height}>
      {children}
    </svg>
  )
}
export function Play({
  name,
  param,
  value,
  start = 0,
  end,
  step,
}: {
  name: string
  param: string
  value: number
  start?: number
  end: number
  step: number
}) {
  const edit = useContext(Edit)
  const [playing, set] = useState(false)
  const first = step < 0 ? end : start
  const tick = useEffectEvent(() => {
    if (step > 0 ? value >= end : value <= start) return set(false)
    edit({ [param]: Math.max(start, Math.min(end, value + step)) })
  })
  useEffect(() => {
    if (!playing) return
    const timer = setInterval(tick, 50)
    const stop = () => set(false)
    document.addEventListener('visibilitychange', stop)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', stop)
    }
  }, [playing])
  return (
    <div className="presets">
      <button
        disabled={!step}
        onClick={() => {
          if (!playing && (step > 0 ? value >= end : value <= start)) edit({ [param]: first })
          set(!playing)
        }}
      >
        {playing ? 'Pause ' : 'Play '}
        {name}
      </button>
      <button
        onClick={() => {
          set(false)
          edit({ [param]: first })
        }}
      >
        Rewind
      </button>
      <ControlHelp
        label={name + ' position'}
        text="Move directly to a position in the animation. Dragging pauses playback so you can inspect the model."
      />
      <input
        aria-label={name + ' position'}
        type="range"
        min={start}
        max={end}
        step={Math.abs(step) || 0.1}
        value={value}
        onChange={(e) => {
          set(false)
          edit({ [param]: +e.target.value })
        }}
      />
    </div>
  )
}
export function Pick({
  label,
  values,
  active,
  tabIndex,
}: {
  label: string
  values: Inputs
  active?: boolean
  tabIndex?: number
}) {
  const edit = useContext(Edit)
  return (
    <button tabIndex={tabIndex} aria-pressed={active} onClick={() => edit(values)}>
      {label}
    </button>
  )
}
export function task(goal: string, hint: string, why: string, met: boolean) {
  return { goal, hint, why, met }
}
