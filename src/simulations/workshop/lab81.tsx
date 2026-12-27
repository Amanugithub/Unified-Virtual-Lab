import * as K from './bench'
import * as M from './physics'
export default K.investigation({
  activity: 'ACT-81',
  source: 'Physics 12 Unit 1',
  notes:
    'Ideal point reflectors and constant air, water or vacuum speeds. Gaussian pulse envelopes, fixed spatial width and normal incidence. Resolution uses a one-width criterion. Animation time is normalised.',
  fields: [
    { ...K.field('distance', 'Near target (m)', 10, 2, 30, 0.1), visibleWhen: (p) => !p.blind },
    K.choice('blind', 'Ranging task', ['Visible targets', 'Hidden target']),
    { ...K.whole('sample', 'Target number', 1, 1, 20), visibleWhen: (p) => !!p.blind },
    {
      ...K.field('estimate', 'Estimated distance (m)', 10, 2, 30, 0.1),
      visibleWhen: (p) => !!p.blind,
    },
    K.choice('medium', 'Signal', ['Sound in air', 'Ultrasound in water', 'Radar in vacuum']),
    K.field('spacing', 'Separation (m)', 5, 0.1, 10, 0.1),
    K.field('width', 'Pulse length (m)', 2, 0.2, 4, 0.1),
    K.whole('reflect', 'Near echo (%)', 80, 0, 100),
    K.field('progress', 'Sweep (%)', 25, 0, 100, 0.1),
  ],
  cases: [
    ['Air echo', {}, 'Measure the first return delay.'],
    ['Water echo', { medium: 1 }, 'Compare delays at the same distance.'],
  ],
  metric: 'Signal speed (m/ms)',
  predict: 'How does wave speed change from air to water?',
  conclude: 'Why might two neighbouring targets produce one broad echo?',
  view(p) {
    const distance = p.blind ? M.hiddenRange(p.sample) : p.distance
    const r = M.echo(p, distance),
      path = r.now * r.speed
    return {
      readings: {
        ...(p.blind
          ? {
              'Estimate (m)': K.fmt(p.estimate),
              'Range check': Math.abs(p.estimate - distance) < 0.11 ? 'Within 0.1 m' : 'Try again',
            }
          : {}),
        'Signal speed (m/ms)': K.fmt(r.speed),
        'First delay (ms)': K.fmt(r.time),
        'Second delay (ms)': K.fmt(r.second),
        'Resolution (m)': K.fmt(r.resolution),
        'Cursor (ms)': K.fmt(r.now),
        'Return amplitude': K.fmt(r.signal(r.now)),
      },
      challenge: K.task(
        'Merge two strong radar echoes within one pulse width.',
        'Move the targets closer than half the pulse length.',
        'Their round-trip delay is shorter than the pulse duration.',
        p.medium === 2 && p.spacing < r.resolution && p.reflect > 50,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Actions
            items={
              p.blind
                ? [
                    ['Show targets', { blind: 0, distance }],
                    ['New target', { sample: (p.sample % 20) + 1, progress: 0 }],
                  ]
                : [['Hide targets', { blind: 1, reflect: 80, spacing: 5, width: 2 }]]
            }
          />
          {p.blind ? (
            <>
              <p>
                Target {p.sample} · measure the first echo after transmission. Multiply its delay in
                milliseconds by {K.fmt(r.speed)} m/ms and divide by two. Enter your estimate before
                revealing the target.
              </p>
              <K.Scene label="Estimate the hidden range" height={82}>
                <K.Rail
                  label="Guess m"
                  value={p.estimate}
                  min={2}
                  max={30}
                  y={40}
                  name="estimate"
                />
              </K.Scene>
            </>
          ) : (
            <K.Scene label="Outgoing wave and reflected pulses" height={175}>
              <rect x="15" y="29" width="24" height="100" rx="8" fill="#1f4e60" />
              {[p.distance, p.distance + p.spacing].map((d, i) => {
                const x = 42 + 9.4 * d,
                  y = 50 + i * 69,
                  color = i ? K.violet : K.green
                return (
                  <g key={i}>
                    <path d={'M40 ' + y + 'H' + x} stroke={color} strokeDasharray="4 5" />
                    <rect x={x - 4} y={y - 26} width="8" height="52" rx="4" fill={color} />
                    {path <= 2 * d && (
                      <circle
                        cy={y}
                        cx={42 + 9.4 * (d - Math.abs(d - path))}
                        fill={K.orange}
                        r="7"
                        opacity={path <= d ? 1 : i ? 0.6 : p.reflect / 100}
                      />
                    )}
                    <K.Handle
                      label={i ? 'Far target' : 'Near target'}
                      color={color}
                      x={x}
                      y={y}
                      move={(u): K.Inputs =>
                        i ? { spacing: (u - 42) / 9.4 - p.distance } : { distance: (u - 42) / 9.4 }
                      }
                    />
                  </g>
                )
              })}
              <text x="220" y="161" textAnchor="middle">
                {K.fmt(r.now)} ms · outbound and return paths
              </text>
            </K.Scene>
          )}
          <K.Play
            duration={6}
            name="Pulse"
            param="progress"
            value={p.progress}
            end={100}
            step={0.1}
          />
          <K.Actions
            items={[
              ['First return', { progress: (100 * r.time) / (r.second + p.width / r.speed) }],
              ['Hide near echo', { reflect: 0 }],
            ]}
          />
          <K.Chart
            title="Receiver envelope"
            xLabel="Time (ms)"
            x={[0, r.second + p.width / r.speed]}
            y={[-0.1, 1.8]}
            lines={[
              {
                name: 'Receiver',
                points: K.range(801).map((i) => {
                  const t = (i * (r.second + p.width / r.speed)) / 800
                  return [t, r.signal(t)]
                }),
              },
            ]}
            marker={[r.now, r.signal(r.now)]}
            apply={[
              'Move echo cursor',
              (x) => ({ progress: (100 * x) / (r.second + p.width / r.speed) }),
            ]}
          />
          {p.blind ? (
            <p className="bench-note">
              {Math.abs(p.estimate - distance) < 0.11
                ? 'Within 0.1 m. Try a new target.'
                : 'Check the first return delay and round your estimate to one decimal place.'}
            </p>
          ) : (
            <>
              <p className="bench-note">
                Cursor range · {K.fmt((r.now * r.speed) / 2)} m. Drag the orange point to a return
                peak to measure its range.
              </p>
              <p>
                Drag the two reflectors. The first peak is transmission. Green and purple targets
                are {p.spacing} m apart.{' '}
                {p.spacing < r.resolution
                  ? 'Echoes overlap.'
                  : 'Delays are at least a pulse width apart.'}
              </p>
            </>
          )}
          <K.Explain title="Connect the model" tex={'d=vt/2'}>
            Faster propagation shortens the delay. The pulse travels out and back, so multiplying
            speed by delay gives twice the range.
          </K.Explain>
        </div>
      ),
    }
  },
})
