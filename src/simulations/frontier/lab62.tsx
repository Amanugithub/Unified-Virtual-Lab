import * as K from '../studio/kit'
import * as M from './physics'

function display(p: K.Inputs) {
  const r = M.orbit(p),
    s = 70 / (p.release ? Math.hypot(p.radius, p.speed) : p.radius),
    x = 220 + s * r.x,
    y = 118 - s * r.y

  return {
    scene: (
      <div className="math-view">
        <K.Scene label="Circular path, inward acceleration and tangent velocity">
          <circle
            cx="220"
            cy="118"
            r={p.radius * s}
            stroke={K.violet}
            strokeWidth="2"
            fill="#7466d412"
          />
          <path
            d={'M220 118l' + s * p.radius * r.dy + ' ' + s * p.radius * r.dx + 'L' + x + ' ' + y}
            stroke={K.violet}
            strokeDasharray="4 4"
            fill="none"
          />
          {[
            [-p.phase, K.green],
            [-90 - p.phase, K.orange],
          ].map(([angle, color], i) =>
            i && !r.ac ? null : (
              <path
                key={i}
                transform={'translate(' + x + ' ' + y + ') rotate(' + angle + ')'}
                d="M0 0V-45L-5 -36M0 -45L5 -36"
                fill="none"
                stroke={String(color)}
                strokeWidth="3"
              />
            ),
          )}
          <circle cx="220" cy="118" r="3" fill={K.violet} />
          <K.Handle
            label={p.release ? 'Coast along tangent' : 'Turn particle'}
            x={x}
            y={y}
            color={K.violet}
            move={(u, v): K.Inputs =>
              p.release
                ? { release: (1000 * ((u - 220) * r.dx + (118 - v) * r.dy)) / (s * p.speed) }
                : { phase: (Math.atan2(118 - v, u - 220) / M.rad + 360) % 360 }
            }
          />
        </K.Scene>
        <p>
          Drag purple{' '}
          {p.release
            ? 'along the tangent to set the coast time'
            : 'around the circle to change direction'}
          . Green shows velocity. Orange points inward while the particle is constrained.
        </p>
        <K.Actions
          items={[
            ['Return to orbit', { release: 0 }],
            ['Release', { release: 100 }],
          ]}
        />
        {p.release ? (
          <K.Play
            key="release"
            name="Coast"
            param="release"
            value={p.release}
            end={1000}
            step={10}
            duration={2}
          />
        ) : (
          <K.Play
            duration={2 * r.period}
            name="Turn"
            param="phase"
            value={p.phase}
            end={360}
            step={3}
          />
        )}
        <K.Trend
          title="Required force (N)"
          axis="Speed (m/s)"
          min={1}
          max={10}
          value={p.speed}
          curves={[['On circle', (v) => (p.mass * v * v) / p.radius]]}
          set={['Set speed', 'speed']}
        />
      </div>
    ),
    readings: {
      'Acceleration (m/s²)': K.fmt(r.ac),
      'Force (N)': K.fmt(p.mass * r.ac),
      'Orbit period (s)': K.fmt(r.period),
      'Position (m)': K.fmt(r.x) + ', ' + K.fmt(r.y),
    },
    challenge: K.task(
      'Produce 12 m/s² on the circle.',
      'Square speed and divide by radius. Reset release time.',
      'The inward acceleration changes the direction of velocity.',
      Math.abs(r.ac - 12) < 1e-8,
    ),
  }
}
const lab = K.investigation({
  activity: 'ACT-62',
  source: 'Physics 11 §3.5 · Speed, radius and centripetal force',
  notes:
    'Uniform motion until release. No forces after release. Arrows show directions. Playback runs at half speed. The camera fits one second of coast after release.',
  fields: [
    K.field('radius', 'Radius (m)', 2, 1, 5, 0.1),
    K.field('speed', 'Tangential speed (m/s)', 4, 1, 10, 0.5),
    K.field('mass', 'Particle mass (kg)', 1, 0.5, 5, 0.5),
    { ...K.field('phase', 'Turn angle (°)', 30, 0, 360, 1), sceneStep: 0.01 },
    { ...K.field('release', 'After release (ms)', 0, 0, 1000, 10), sceneStep: 0.1 },
  ],
  cases: [
    ['Small orbit', {}, 'Record the force and acceleration at 4 m/s.'],
    [
      'Large orbit',
      { radius: 4 },
      'Compare the acceleration with twice the radius. What happens to the period?',
    ],
  ],
  metric: 'Acceleration (m/s²)',
  predict: 'What happens to acceleration when radius doubles at constant speed?',
  conclude: 'Explain why the released particle leaves along a tangent.',
  view: (p) => display(p),
})
export default lab
