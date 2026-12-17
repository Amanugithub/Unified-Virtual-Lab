// @vitest-environment jsdom
import { act, fireEvent, render } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Clock } from '../framework/Clock'
import { trajectory } from './free-fall/model'
import { flight, high } from './ball/model'
import { reaction } from './equilibrium/model'

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

// Drive the actual playback callback with a nonzero origin and no wall-clock delays.
function timestamps(hz: number, duration: number) {
  const times: number[] = []
  let frame: FrameRequestCallback | undefined
  vi.spyOn(performance, 'now').mockReturnValue(1000)
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
    frame = callback
    return 1
  })
  vi.stubGlobal('cancelAnimationFrame', () => {
    frame = undefined
  })
  const clock = render(
    <Clock time={0} step={0.1} duration={duration} disabled={false} seek={(t) => times.push(t)} />,
  )
  fireEvent.click(clock.getByRole('button', { name: 'Play' }))
  act(() => {
    for (let i = 1; i <= duration * hz; i++) {
      const next = frame
      frame = undefined
      next!(1000 + (1000 * i) / hz)
    }
  })
  expect(frame).toBeUndefined()
  clock.unmount()
  expect(times).toHaveLength(duration * hz + 1)
  return times
}

it('ACT-01, 09 and 14 agree at all shared 30 and 60 Hz callbacks, including dose and impact', () => {
  const fall = trajectory(19.6, 0, 9.8)
  const arc = flight(high)
  const mix = reaction({ a: 1, b: 2 }, [{ time: 1, kind: 'dose', value: 1 }])
  const sample = (hz: number) =>
    timestamps(hz, 6).map((t, i) => {
      const seconds = i / hz
      expect(t).toBeCloseTo(seconds, 12)
      const drop = fall.sample(t),
        ball = arc.sample(t),
        state = mix.at(t)
      const d = Math.min(2, seconds),
        b = Math.min(4, seconds)
      expect(drop.y).toBeCloseTo(4.9 * (2 - d) * (2 + d), 10)
      expect(drop.v).toBeCloseTo(-9.8 * d, 10)
      expect(ball.x).toBeCloseTo(15 * b, 10)
      expect(ball.y).toBeCloseTo(20 - 5 * (b - 2) ** 2, 10)
      expect(ball.vy).toBeCloseTo(20 - 10 * b, 10)
      const residual = seconds < 1 ? 0 : 2 * Math.exp(-3 * (seconds - 1))
      expect(state.A + state.B).toBeCloseTo(seconds < 1 ? 3 : 4, 10)
      expect(state.net).toBeCloseTo(residual, 10)
      expect(state.B).toBeCloseTo(seconds < 1 ? 2 : (8 - residual) / 3, 10)
      return { drop, ball, state }
    })
  expect(sample(30)).toEqual(sample(60).filter((_, i) => i % 2 === 0))
})
