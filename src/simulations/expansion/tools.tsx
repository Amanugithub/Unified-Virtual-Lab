import { Diagram } from '../../framework/Diagram'
import { PlaybackControls } from '../../framework/PlaybackStage'
import { coordinate, timeFraction, type Timing } from './playback'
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
    <Diagram role="img" aria-label={label} className="plane lab-art" viewBox={'0 0 440 ' + height}>
      {children}
    </Diagram>
  )
}
export function Play({
  name,
  param,
  value,
  start = 0,
  end,
  step,
  timing = 'linear',
  duration,
  inline,
}: {
  name: string
  param: string
  value: number
  start?: number
  end: number
  step: number
  timing?: Timing
  inline?: boolean
  duration?: number
}) {
  const edit = useContext(Edit)
  const [playing, set] = useState(false)
  const first = step < 0 ? end : start
  const origin = useEffectEvent(() => value)
  const advance = useEffectEvent((next: number) => {
    if (value !== next) edit({ [param]: next })
  })
  useEffect(() => {
    if (!playing) return
    const stop = () => set(false)
    if (!step || end <= start) {
      stop()
      return
    }
    // Keep a continuous playhead. Quantizing each frame separately loses sub-step motion.
    let position = timeFraction(origin(), start, end, timing)
    const seconds = duration ?? ((end - start) * 0.05) / Math.abs(step)
    let last = performance.now(),
      frame: number
    function draw(now: number) {
      const elapsed = Math.max(0, Math.min(100, now - last))
      last = now
      position = Math.min(1, Math.max(0, position + (Math.sign(step) * elapsed) / (1000 * seconds)))
      advance(coordinate(position, start, end, timing))
      if (step > 0 ? position >= 1 : position <= 0) stop()
      else frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    const interrupt = (event: Event) => {
      if (event.target instanceof Element && event.target.closest('.grip,.field,.plot-surface'))
        stop()
    }
    document.addEventListener('pointerdown', interrupt, true)
    document.addEventListener('keydown', interrupt, true)
    document.addEventListener('visibilitychange', stop)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('pointerdown', interrupt, true)
      document.removeEventListener('keydown', interrupt, true)
      document.removeEventListener('visibilitychange', stop)
    }
  }, [playing, step, start, end, timing, duration])
  return (
    <PlaybackControls inline={inline}>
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
    </PlaybackControls>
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
