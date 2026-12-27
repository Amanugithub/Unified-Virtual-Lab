import {
  investigation,
  Scene,
  field,
  Actions,
  Play,
  Handle,
  fmt,
  task,
  green,
  violet,
} from './tools'
import { collision } from './physics'
export default investigation({
  activity: 'ACT-33',
  source: 'Physics 11 §4.6 · elastic and inelastic collisions',
  notes:
    'Two isolated carts move along a frictionless line. The coefficient of restitution sets their separation speed. When the green cart gains on the purple cart they collide at time zero. Otherwise time starts with the carts already apart. Positive velocity points right. Cart widths are schematic. Playback runs at half speed.',
  fields: [
    field('left', 'Green mass (kg)', 1, 0.5, 5, 0.1),
    field('right', 'Purple mass (kg)', 1, 0.5, 5, 0.1),
    field('u', 'Green velocity (m/s)', 4, -6, 6, 0.1),
    field('v', 'Purple velocity (m/s)', 0, -6, 6, 0.1),
    field('bounce', 'Restitution', 1, 0, 1, 0.05),
    { ...field('time', 'Timeline (s)', -0.8, -1, 1, 0.02), sceneStep: 0.001 },
  ],
  cases: [
    ['Elastic impact', {}, 'Compare both carts before and after impact.'],
    ['Stick together', { bounce: 0 }, 'Compare total momentum and kinetic energy.'],
  ],
  metric: 'Energy lost (J)',
  predict: 'Can the moving cart stop without losing kinetic energy from the system?',
  conclude: 'Explain the equal and opposite impulses even when the masses differ.',
  view(p) {
    const r = collision(p),
      after = p.time >= 0,
      time = r.approaching ? p.time : (p.time + 1) / 2,
      gap = r.approaching ? 26 : 52,
      scale = (180 - gap) / Math.max(1, Math.abs(p.u), Math.abs(p.v), Math.abs(r.a), Math.abs(r.b))
    return {
      challenge: task(
        'Make the carts stick and lose energy.',
        'Set restitution to zero.',
        'The common velocity preserves total momentum.',
        p.bounce === 0 && r.loss > 0,
      ),
      scene: (
        <div className="math-view">
          <strong>
            {!r.approaching ? 'No impact' : after ? 'After impact' : 'Approaching'} · {fmt(time)} s
          </strong>
          <Scene label="Two carts with velocity arrows and centre of mass" height={200}>
            <rect x="16" y="139" width="408" height="11" rx="4" fill="#63887e" />
            <path d="M20 141H420" stroke="#bedbd4" strokeWidth="2" />
            <path d="M26 148H414" stroke="#224b46" strokeWidth="3" strokeDasharray="1 10" />
            {[p.left, p.right].map((m, i) => {
              const v = after ? (i ? r.b : r.a) : i ? p.v : p.u
              const x = 220 + (i ? gap : -gap) + v * time * scale
              return (
                <g key={i} transform={'translate(' + x + ' 0)'}>
                  <rect
                    x="-26"
                    y={108 - 6 * m}
                    width="52"
                    height={20 + 6 * m}
                    rx="6"
                    fill={i ? violet : green}
                  />
                  <rect x="-23" y={111 - 6 * m} width="46" height="3" rx="1.5" fill="#ffffff55" />
                  {[-15, 15].map((u) => (
                    <g
                      key={u}
                      transform={
                        'translate(' + u + ' 133) rotate(' + (x * 180) / (Math.PI * 6) + ')'
                      }
                    >
                      <circle r="6" fill="#1d3947" />
                      <circle r="3" fill="#cadeda" />
                      <path d="M0 0H5" stroke="#fff" />
                    </g>
                  ))}
                  <text textAnchor="middle" y={120} className="light">
                    {fmt(m)}
                  </text>
                  <path
                    d={'M0 ' + (i ? 62 : 36) + 'h' + v * scale * 0.18}
                    stroke={i ? violet : green}
                    strokeWidth="4"
                  />
                  {v !== 0 && (
                    <path
                      transform={
                        'translate(' +
                        v * scale * 0.18 +
                        ' ' +
                        (i ? 62 : 36) +
                        ') scale(' +
                        Math.sign(v) +
                        ' 1)'
                      }
                      d="M-6 -5L3 0L-6 5Z"
                      fill={i ? violet : green}
                    />
                  )}
                  <text y={i ? 52 : 25} textAnchor="middle">
                    {fmt(v)}
                  </text>
                </g>
              )
            })}
            {[p.u, p.v].map((u, i) => {
              const v = after ? (i ? r.b : r.a) : u
              const origin = 220 + (i ? gap : -gap)
              if (Math.abs(v) < 1e-9) return null
              return (
                <Handle
                  key={i}
                  label={i ? 'Purple cart time' : 'Green cart time'}
                  x={origin + v * time * scale}
                  y={88}
                  move={(x) => {
                    const t = (x - origin) / (v * scale)
                    // Reversing carts can visit the same position twice. Stay on the grabbed branch.
                    return {
                      time: !r.approaching ? 2 * t - 1 : after ? Math.max(0, t) : Math.min(0, t),
                    }
                  }}
                />
              )
            })}
            <path
              d={
                'M' +
                (220 + scale * time * r.center + (gap * (p.right - p.left)) / (p.left + p.right)) +
                ' 148v12'
              }
              stroke="#d26823"
              strokeWidth="5"
            />
            <Handle
              x={40 + 360 * p.bounce}
              y={180}
              label="Restitution"
              move={(x) => ({ bounce: (x - 40) / 360 })}
            />
            <path d="M40 180H400" stroke="#154544" strokeDasharray="3 4" pointerEvents="none" />
          </Scene>
          <small>
            Mass in kg · signed speeds in m/s · orange tick follows the centre of mass. Drag a
            moving cart to scrub its path up to contact or back from the rebound. Drag the bottom
            dial from sticking to elastic.
          </small>
          <Play
            duration={r.approaching ? 4 : 2}
            name="impact"
            param="time"
            value={p.time}
            start={-1}
            end={1}
            step={0.02}
          />
          <Actions
            items={[
              ['Just before', { time: -0.02 }],
              ['After contact', { time: 0 }],
              ['Head-on', { u: 4, v: -4 }],
              ['Catch up', { u: 5, v: 2, time: -1 }],
              ['Moving apart', { u: -2, v: 3, time: -1 }],
              ['Partial rebound', { bounce: 0.5 }],
              ['Swap masses', { left: p.right, right: p.left }],
            ]}
          />
          <div className="readout-band">
            Kinetic energy · {fmt(r.initial)} → {fmt(r.final)} J
          </div>
          <p>
            Impulses · green {fmt(r.impulse)} N·s, purple {fmt(-r.impulse)} N·s
          </p>
        </div>
      ),
      readings: {
        'Momentum (kg·m/s)': fmt(r.momentum),
        'Green final (m/s)': fmt(r.a),
        'Purple final (m/s)': fmt(r.b),
        'Energy lost (J)': fmt(r.loss),
        'Impulse on green (N·s)': fmt(r.impulse),
      },
    }
  },
})
