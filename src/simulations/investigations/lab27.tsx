import { fmt } from '../../framework/contracts'
import { Handle } from '../../framework/Handle'
import { useState, useEffect, useContext, useEffectEvent } from 'react'
import { Edit } from '../../framework/manipulation'
import { orbit, orbitalPhase } from './mechanics'
import { field, investigation, Actions } from './shared'
function Playback({ phase }: { phase: number }) {
  const edit = useContext(Edit)
  const [playing, play] = useState(false)
  const tick = useEffectEvent(() => {
    if (phase >= 360) {
      play(false)
      return
    }
    edit({ phase: Math.min(360, phase + 1) })
  })
  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(tick, 40)
    const stop = () => play(false)
    document.addEventListener('visibilitychange', stop)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', stop)
    }
  }, [playing])
  return (
    <div className="presets">
      <button
        onClick={() => {
          if (!playing && phase === 360) edit({ phase: 0 })
          play(!playing)
        }}
      >
        {playing ? 'Pause orbit' : 'Play orbit'}
      </button>
      <small>Playback uses the same duration for every orbit.</small>
    </div>
  )
}
export default investigation({
  activity: 'ACT-27',
  source: 'Physics 12 §2.4 · Figures 2.20–2.21 and Eq. 2.22',
  notes:
    'Two-body ellipse around one solar mass, with negligible planet mass. Time is measured by mean anomaly in degrees from perihelion. Each sector spans one twelfth of a period. Planet and star sizes are schematic.',
  fields: [
    field('a', 'Semi-major axis (AU)', 1, 0.5, 6, 0.1),
    field('e', 'Eccentricity', 0.5, 0, 0.85, 0.01),
    field('phase', 'Elapsed phase (degrees)', 0, 0, 360, 1),
  ],
  cases: [
    ['One AU', {}, 'Record the period and compare the sectors near and far from the star.'],
    [
      'Four AU',
      { a: 4 },
      'Record the period. Vary eccentricity while keeping the semi-major axis fixed.',
    ],
  ],
  metric: 'Period (years)',
  predict: 'Will an orbit four times wider take four times as long?',
  conclude:
    'Why can two equal areas contain arcs of different lengths? Check the speeds at opposite ends.',
  view(p) {
    const o = orbit(p)
    const scale = 182 / p.a
    const sun = 220 + 182 * p.e
    const pos = (t: number) => {
      const { x, y } = o.at(t)
      return [sun + x * scale, 210 - y * scale].join(',')
    }
    return {
      challenge: {
        goal: 'Reach a distance of 1 AU on a circular orbit.',
        hint: 'A circular orbit has no eccentricity.',
        why: 'Speed and distance stay constant all around this orbit.',
        met: p.e === 0 && p.a === 1,
      },
      scene: (
        <div className="math-view">
          <strong>Two equal times · each spans {fmt(o.period / 12)} years</strong>
          <svg
            className="plane"
            viewBox="0 0 440 425"
            role="img"
            aria-label="Equal swept areas half a period apart"
          >
            <rect width="440" height="425" rx="22" fill="#142e37" />
            <ellipse
              cx="220"
              cy="210"
              rx="182"
              ry={scale * o.b}
              fill="none"
              stroke="#bbded4"
              strokeWidth="2"
            />
            {[0, 180].map((d, i) => (
              <polygon
                key={d}
                points={
                  sun +
                  ',210 ' +
                  Array.from({ length: 61 }, (_, j) => pos(p.phase + d + j / 2)).join(' ')
                }
                fill={i ? '#c8afff' : '#65e7bb'}
                fillOpacity=".65"
                stroke={i ? '#c8afff' : '#65e7bb'}
              />
            ))}
            <circle cx={sun} cy="210" r="10" fill="#fec76a" />
            <Handle
              x={sun + o.x * scale}
              y={210 - o.y * scale}
              label="Planet"
              color="#279683"
              move={(x, y) => ({ phase: orbitalPhase(x - 220, 210 - y, p.e) })}
            />
            <path d="M38 399H402" stroke="#70989d" strokeWidth="4" />
            <Handle
              label="Elapsed phase"
              x={38 + (p.phase * 364) / 360}
              y={399}
              move={(x) => ({ phase: ((x - 38) * 360) / 364 })}
            />
          </svg>
          <small>
            Drag the planet or time strip. Mint starts now, purple starts half a period later. The
            star marks a focus.
          </small>
          <Playback key={p.a + '-' + p.e} phase={p.phase} />
          <Actions
            items={[
              ['Nearest', { phase: 0 }],
              ['Farthest', { phase: 180 }],
              ['Advance one sector', { phase: (p.phase + 30) % 360 }],
            ]}
          />
        </div>
      ),
      readings: {
        'Period (years)': fmt(o.period),
        'Distance (AU)': fmt(o.r),
        'Speed (AU/year)': fmt(o.speed),
        'Each sector (AU²)': fmt(o.area),
        'Time (years)': fmt((o.period * p.phase) / 360),
      },
    }
  },
})
