import { useEffect, useState } from 'react'
import { Pause, Play, StepForward } from 'lucide-react'

export function Clock({
  time,
  duration,
  step,
  seek,
  disabled,
}: {
  time: number
  duration: number
  step: number
  seek: (t: number) => void
  disabled: boolean
}) {
  const [origin, start] = useState<{ now: number; time: number } | null>(null)
  useEffect(() => {
    if (!origin) return
    let frame: number
    const pause = () => {
      cancelAnimationFrame(frame)
      start(null)
    }
    function draw(now: number) {
      if (!origin) return
      const next = origin.time + Math.max(0, now - origin.now) / 1000
      seek(Math.min(next, duration))
      if (next >= duration) pause()
      else frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    document.addEventListener('visibilitychange', pause)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', pause)
    }
  }, [duration, origin, seek])
  return (
    <div className="transport">
      <button
        className="primary"
        disabled={disabled || duration === 0}
        onClick={() => {
          if (origin) start(null)
          else {
            const t = time >= duration ? 0 : time
            seek(t)
            start({ now: performance.now(), time: t })
          }
        }}
      >
        {origin ? <Pause size={16} /> : <Play size={16} />}
        {origin ? 'Pause' : duration > 0 && time === duration ? 'Replay' : time ? 'Resume' : 'Play'}
      </button>
      <button
        disabled={disabled || !!origin || time >= duration}
        onClick={() => {
          const next = time + step
          seek(next >= duration - 1e-12 ? duration : next)
        }}
      >
        <StepForward size={16} />
        Step {step} s
      </button>
      <input
        aria-label="Elapsed time in seconds"
        aria-valuetext={time.toFixed(3) + ' seconds of ' + duration.toFixed(3)}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
          e.preventDefault()
          start(null)
          const next = time + (e.key === 'ArrowRight' ? step : -step)
          seek(next >= duration - 1e-12 ? duration : next < 1e-12 ? 0 : next)
        }}
        type="range"
        step="any"
        min="0"
        max={duration}
        value={time}
        disabled={disabled || duration === 0}
        onChange={(e) => {
          start(null)
          seek(Number(e.target.value))
        }}
      />
      <output>{time.toFixed(3)} s</output>
    </div>
  )
}
