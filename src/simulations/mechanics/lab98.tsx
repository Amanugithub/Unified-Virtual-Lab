import * as K from '../workshop/instruments'
import { gravity } from './models'
export default K.investigation({
  activity: 'ACT-98',
  source: 'Physics 12 §2.5 · Equations 2.24–2.25',
  notes:
    'Spherical nonrotating bodies. Radius and altitude are in Earth radii. The reference surface field is 9.81 m/s². Preset masses and radii are rounded. Field strength is evaluated outside the sphere. The diagram rescales when planet radius changes.',
  fields: [
    K.field('mass', 'Planet mass (Earth masses)', 1, 0.01, 10, 0.0001),
    K.field('radius', 'Planet radius (Earth radii)', 1, 0.2, 3, 0.001),
    K.field('height', 'Altitude (Earth radii)', 0, 0, 5, 0.01),
    K.whole('body', 'Test mass (kg)', 60, 1, 150),
  ],
  cases: [
    ['Earth surface', {}, 'Record weight and field strength.'],
    ['Twice the distance', { height: 1 }, 'Compare the field at twice the centre distance.'],
  ],
  metric: 'Gravity (m/s²)',
  predict: 'Does doubling the distance halve the field strength?',
  conclude: 'Which change affects weight without changing the local field?',
  view(p) {
    const r = gravity(p),
      scale = Math.min(105 / p.radius, 275 / (p.radius + 5)),
      radius = scale * p.radius,
      x = 120 + scale * (p.radius + p.height)
    return {
      readings: {
        'Gravity (m/s²)': K.fmt(r.g),
        'Weight (N)': K.fmt(r.weight),
        'Relative gravity': K.fmt(r.g / 9.81),
        'Centre distance (Earth radii)': K.fmt(p.radius + p.height),
      },
      challenge: K.task(
        'Build a planet with twice Earth’s radius and Earth-like surface gravity.',
        'At zero altitude, scale mass by the square of the radius.',
        'Four times the mass balances four times the squared distance.',
        p.radius === 2 && p.height === 0 && Math.abs(r.g - 9.81) < 0.01,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Scene height={300} label="Planet and test body with a movable altitude probe">
            <defs>
              <radialGradient id="world-colour" cx=".32" cy=".26" r=".77">
                <stop stopColor="#a1f1cf" />
                <stop offset=".48" stopColor="#329999" />
                <stop offset="1" stopColor="#1a3762" />
              </radialGradient>
            </defs>
            <rect x="4" y="4" width="432" height="232" rx="18" fill="#10293f" />
            {K.range(54).map((i) => (
              <circle
                key={i}
                cx={12 + ((i * 137) % 413)}
                cy={15 + ((i * i * 19) % 209)}
                r={i % 4 === 0 ? 1.5 : 0.8}
                fill="#bfe1ff"
                opacity=".72"
              />
            ))}
            <circle
              cx="120"
              cy="120"
              r={radius + 4}
              stroke="#9af7f2"
              opacity=".4"
              fill="none"
              strokeWidth="3"
            />
            <circle cx="120" cy="120" r={radius} fill="url(#world-colour)" />
            {[-0.45, 0, 0.45].map((a) => (
              <ellipse
                key={a}
                cx="120"
                cy={120 + a * radius}
                rx={radius * Math.sqrt(1 - a * a)}
                ry={radius * 0.15}
                stroke="#cbffeb"
                opacity=".38"
                fill="none"
              />
            ))}
            <path d={`M120 120H${x}`} stroke="#ffe8b7" strokeDasharray="4 4" />
            <circle cx="120" cy="120" r="3" fill="white" />
            <K.Arrow
              x={x}
              y={98}
              u={x - Math.min(70, 20 * Math.log1p(r.g))}
              v={98}
              color="#ffb977"
            />
            <K.Handle
              label="Gravity probe"
              x={x}
              y={120}
              move={(u) => ({ height: (u - 120) / scale - p.radius })}
            />
            <text className="light" x="416" y="34" textAnchor="end">
              {K.fmt(r.g)} m/s²
            </text>
            <text className="light" x="416" y="215" textAnchor="end">
              Weight {K.fmt(r.weight)} N
            </text>
            <K.Rail name="height" label="Altitude" value={p.height} min={0} max={5} y={266} />
          </K.Scene>
          <K.Actions
            items={[
              ['Moon', { mass: 0.0123, radius: 0.273, height: 0 }],
              ['Mars', { mass: 0.107, radius: 0.532, height: 0 }],
              ['Land', { height: 0 }],
            ]}
          />
          <K.Note>
            Drag the probe outward. The distance in the denominator starts at the centre. The arrow
            points toward the planet and uses a compressed scale.
          </K.Note>
          <K.Trend
            title="Gravity (m/s²)"
            axis="Altitude (Earth radii)"
            max={5}
            value={p.height}
            set={['Set altitude', 'height']}
            curves={[
              ['Planet', (h) => gravity(p, h).g],
              ['Earth', (h) => 9.81 / (1 + h) ** 2],
            ]}
          />
        </div>
      ),
    }
  },
})
