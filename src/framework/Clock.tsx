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
    const pause = () => start(null)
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
        disabled={disabled}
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
        {origin ? 'Pause' : time === duration ? 'Replay' : time ? 'Resume' : 'Play'}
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
        type="range"
        step="any"
        min="0"
        max={duration}
        value={time}
        disabled={disabled}
        onChange={(e) => {
          start(null)
          seek(Number(e.target.value))
        }}
      />
      <output>{time.toFixed(3)} s</output>
    </div>
  )
}
