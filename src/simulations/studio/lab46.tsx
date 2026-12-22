import {
  investigation,
  field,
  choice,
  Scene,
  Actions,
  Handle,
  Play,
  Trend,
  fmt,
  task,
  Explain,
  green,
  violet,
} from './kit'
import { rotor, rad } from './physics'
export default investigation({
  activity: 'ACT-46',
  source: 'Physics 12 §2.3 · rotational dynamics',
  notes:
    'Rigid body about its centre with an extra point mass at the force handle. Rod spans a diameter. Force follows the handle at a fixed angle to the radius. Frictionless bearing. Positive rotation is anticlockwise.',
  fields: [
    choice('shape', 'Body', ['Disc', 'Hoop', 'Thin rod']),
    field('mass', 'Body mass (kg)', 2, 0.5, 10, 0.1),
    field('radius', 'Body radius (m)', 1, 0.2, 2, 0.05),
    field('arm', 'Handle distance (m)', 1, 0, 2, 0.05),
    field('load', 'Added point mass (kg)', 0, 0, 5, 0.1),
    field('force', 'Force (N)', 2, 0, 10, 0.1),
    field('angle', 'Force angle (°)', 90, -180, 180, 1),
    field('start', 'Initial angular velocity (rad/s)', 0, -10, 10, 0.1),
    field('time', 'Time (s)', 0, 0, 5, 0.05),
  ],
  cases: [
    ['Solid disc', {}, 'Run the disc from rest. Record its acceleration.'],
    ['Thin hoop', { shape: 1 }, 'Compare the same torque with more mass at the rim.'],
  ],
  metric: 'Acceleration (rad/s²)',
  predict: 'Does equal torque produce equal angular acceleration?',
  conclude: 'Use inertia to explain the effect of moving mass away from the axis.',
  view(p) {
    const r = rotor(p),
      s = 88 / Math.max(p.arm, p.radius),
      a = p.arm * s,
      R = p.radius * s,
      L = 22 + 4 * p.force
    return {
      challenge: task(
        'Spin clockwise from rest with a perpendicular force.',
        'Use a negative right angle.',
        'Only the tangential component produces torque.',
        p.angle === -90 && r.torque < 0 && !p.start,
      ),
      scene: (
        <div className="math-view">
          <strong>Drag the gold handle along the rotating arm</strong>
          <Scene label="Rotating body, radial handle and force vector" height={310}>
            <g transform={'translate(220 155) rotate(' + -r.theta / rad + ')'}>
              {p.shape === 2 ? (
                <rect x={-R} y="-6" width={2 * R} height="12" fill={green} />
              ) : (
                <circle
                  r={R}
                  fill={p.shape ? 'none' : '#bbdfd8'}
                  stroke={green}
                  strokeWidth={p.shape ? 10 : 3}
                />
              )}
              {[0, 90, 180, 270].map((d) => (
                <circle
                  key={d}
                  transform={'rotate(' + d + ')'}
                  cx={R}
                  r={p.shape === 2 && d % 180 ? 0 : 4}
                  fill={violet}
                />
              ))}
              <path d={'M0 0H' + a} stroke="#33505b" strokeWidth="5" />
              <circle r="6" fill="#203949" />
              <circle cx={a} r={6 + p.load * 2} fill={violet} />
              {p.force > 0 && (
                <g transform={'translate(' + a + ' 0) rotate(' + -p.angle + ')'}>
                  <path
                    d={'M0 0H' + L + 'm-9 -5l9 5 -9 5'}
                    stroke="#be4c20"
                    strokeWidth="3"
                    fill="none"
                  />
                </g>
              )}
            </g>
            <Handle
              label="Radius"
              x={220 + a * Math.cos(r.theta)}
              y={155 - a * Math.sin(r.theta)}
              move={(x, y) => ({ arm: Math.hypot(x - 220, y - 155) / s })}
            />
          </Scene>
          <small>
            Red arrow · applied force. The purple mass sits at the gold handle. Turned{' '}
            {fmt(r.theta / (2 * Math.PI))} revolutions. A negative velocity is clockwise.
          </small>
          <Play name="rotation" param="time" value={p.time} end={5} step={0.05} />
          <Actions
            items={[
              ['Radial push', { angle: 0 }],
              ['Reverse torque', { angle: -p.angle }],
              ['Load the rim', { load: 2, arm: p.radius }],
              ['Move inward', { arm: p.radius / 2 }],
            ]}
          />
          <Trend
            title="Angular velocity (rad/s)"
            axis="Time (s)"
            max={5}
            value={p.time}
            curves={[
              ['Rotor', (t) => rotor(p, t).omega],
              ['Without load', (t) => rotor({ ...p, load: 0 }, t).omega],
            ]}
            set={['Seek time', 'time']}
          />
          <Explain title="Where does the work go?" tex="W=\tau\Delta\theta=\Delta K">
            Turned {fmt(r.theta)} rad. Work {fmt(r.torque * r.theta)} J. The added mass contributes{' '}
            {fmt(p.load * p.arm ** 2)} kg·m². The handle can extend beyond the rim on a massless
            support.
          </Explain>
        </div>
      ),
      readings: {
        'Inertia (kg·m²)': fmt(r.I),
        'Torque (N·m)': fmt(r.torque),
        'Acceleration (rad/s²)': fmt(r.alpha),
        'Angular velocity (rad/s)': fmt(r.omega),
        'Energy (J)': fmt(r.energy),
      },
    }
  },
})
