import * as K from '../workshop/instruments'
import { rotation } from './models'
export default K.investigation({
  activity: 'ACT-97',
  source: 'Physics 12 §2.2 · Equations 2.10–2.18',
  notes:
    'A marker moves on a rigid horizontal disc at constant angular acceleration. Counterclockwise is positive. Arc displacement is signed and includes whole turns. Velocity arrow length is compressed for large speeds.',
  fields: [
    K.field('radius', 'Marker radius (m)', 2, 0.2, 3, 0.1),
    K.field('speed', 'Initial rate (rad/s)', 1, -4, 4, 0.1),
    K.field('accel', 'Angular acceleration (rad/s²)', 0.5, -2, 2, 0.1),
    K.field('time', 'Elapsed time (s)', 2, 0, 6, 0.01),
  ],
  cases: [
    ['Outer marker', {}, 'Record the angular and tangential speeds.'],
    ['Inner marker', { radius: 1 }, 'Move the point halfway inward. Compare the two speeds.'],
  ],
  predict: 'Which speed depends on radius?',
  metric: 'Tangential velocity (m/s)',
  conclude: 'Why do the markers complete equal turns but travel unequal distances?',
  view(p) {
    const r = rotation(p),
      c = Math.cos(r.angle),
      s = Math.sin(r.angle),
      x = 147 + 29 * p.radius * c,
      y = 112 - 29 * p.radius * s,
      len = 40 * Math.tanh(r.velocity / 4)
    return {
      readings: {
        'Angle (rad)': K.fmt(r.angle),
        'Rate (rad/s)': K.fmt(r.omega),
        'Arc displacement (m)': K.fmt(r.arc),
        'Tangential velocity (m/s)': K.fmt(r.velocity),
        'Tangential acceleration (m/s²)': K.fmt(r.tangent),
        'Inward acceleration (m/s²)': K.fmt(r.inward),
      },
      challenge: K.task(
        'Start clockwise and reach a positive angular rate before 3 s.',
        'Set a negative initial rate and positive acceleration.',
        'The rate passes through zero as the rotation reverses.',
        p.speed < 0 && r.omega > 0 && p.time < 3,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Play name="rotation" param="time" value={p.time} end={6} step={0.01} duration={12} />
          <K.Scene height={284} label="Disc with movable point and orange tangential velocity">
            <circle cx="147" cy="112" r="94" fill="#143f50" stroke="#659b9f" strokeWidth="6" />
            {[1, 2, 3].map((i) => (
              <circle
                key={i}
                cx="147"
                cy="112"
                r={29 * i}
                stroke="#8ad2c6"
                fill="none"
                opacity=".45"
                strokeDasharray="3 4"
              />
            ))}
            <g transform={`translate(147 112) rotate(${(-r.angle * 180) / Math.PI})`}>
              {K.range(12).map((i) => (
                <path
                  key={i}
                  d="M75 0H91"
                  stroke="#92c8cf"
                  strokeWidth="3"
                  transform={'rotate(' + i * 30 + ')'}
                />
              ))}
              <path d="M0 0H90" stroke="#82f3ce" strokeWidth="4" />
              <circle r="7" fill="#fff" />
            </g>
            <K.Arrow x={x} y={y} u={x - s * len} v={y - c * len} color="#f48542" />
            <K.Handle
              x={x}
              y={y}
              label="Disc marker"
              move={(u, v) => ({ radius: Math.hypot(u - 147, v - 112) / 29 })}
            />
            <K.Text x={334} y={80}>
              {K.fmt(r.angle / (2 * Math.PI))} turns
            </K.Text>
            <K.Text x={334} y={108}>
              {r.omega === 0 ? 'Stopped' : r.omega > 0 ? 'Anticlockwise' : 'Clockwise'}
            </K.Text>
            <K.Text x={334} y={136}>
              {K.fmt(r.velocity)} m/s
            </K.Text>
            <K.Rail name="radius" label="Radius m" value={p.radius} min={0.2} max={3} y={252} />
          </K.Scene>
          <K.Actions
            items={[
              ['Watch reversal', { speed: 2, accel: -1, time: 0 }],
              ['Constant rate', { accel: 0 }],
              ['Reverse drive', { speed: -p.speed, accel: -p.accel }],
            ]}
          />
          <K.Note>
            Drag the marker away from the centre. Its orange velocity arrow is tangent to the
            circle. The inward acceleration changes direction as the disc turns.
          </K.Note>
          <K.Trend
            title="Tangential velocity (m/s)"
            axis="Time (s)"
            max={6}
            value={p.time}
            set={['Inspect time', 'time']}
            curves={[
              ['Marker', (t) => rotation(p, t).velocity],
              ['Rim at 3 m', (t) => 3 * rotation(p, t).omega],
            ]}
          />
        </div>
      ),
    }
  },
})
