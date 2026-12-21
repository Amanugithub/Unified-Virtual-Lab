import { TrialSet } from '../TrialSet'
import { VolumeView } from '../../framework/VolumeView'
import { fmt, type Definition } from '../../framework/contracts'
import { choice, fixed, target } from '../math'
import { balance } from './model'
const air = { mass: 2, volume: 0.001, density: 1000, gravity: 9.8, mode: 0 }
const water = { ...air, mode: 1 }
const coin = { ...water, mass: 0.00863, volume: 0.00000083 }
export default {
  id: 'SIM-PH12-17',
  activity: 'ACT-11',
  version: '1.1',
  source: 'Physics 12 §3.3 · Activities 3.9–3.10 and Example 3.14',
  notes:
    'Air buoyancy and string volume are neglected. The spring reads force in N. Its equivalent mass is tension divided by g. For full suspension, density equals liquid density × air mass / apparent mass loss. A light object held fully under water needs a downward force. The upper string goes slack. Free sinking shows a fully submerged snapshot.',
  fields: [
    choice('mode', 'Support', ['In air', 'Full immersion', 'Free release']),
    { key: 'mass', label: 'Mass (kg)', min: 0.001, max: 5, initial: 2, step: 0.001 },
    {
      key: 'volume',
      label: 'Volume (m³)',
      min: 1e-7,
      max: 0.005,
      initial: 0.001,
      step: 0.01,
      log: true,
    },
    {
      key: 'density',
      label: 'Liquid density (kg/m³)',
      min: 500,
      max: 1500,
      initial: 1000,
      step: 10,
    },
    { key: 'gravity', label: 'Gravity (m/s²)', min: 1, max: 15, initial: 9.8, step: 0.1 },
  ],
  presets: [
    fixed('Weigh in air', air),
    fixed('Immerse in water', water),
    fixed('Half submerged', { ...water, mass: 0.5, mode: 2 }),
    fixed('Coin in air', { ...coin, mode: 0 }),
    fixed('Coin in water', coin),
  ],
  view(p) {
    const r = balance(p)
    const surface = 180 - 16 * r.fraction
    const top =
      p.mode === 0
        ? 92
        : p.mode === 1
          ? 200
          : r.fraction < 1
            ? surface - 54 * (1 - r.fraction)
            : 204
    const max = Math.max(1, Math.ceil(r.weight / 5) * 5)
    const pointer = 30 + (190 * (r.tension ?? 0)) / max
    const reading = r.tension === null ? 'Detached' : fmt(r.tension) + ' N'
    return {
      challenge: {
        goal: 'Float freely with about a quarter of the block submerged.',
        hint: 'Try free release with a block density one quarter of the liquid density.',
        why: 'The displaced liquid weighs as much as the block.',
        met: p.mode === 2 && Math.abs(r.fraction - 0.25) < 0.005,
      },
      scene: (
        <div className="math-view">
          <strong>{r.status}</strong>
          <svg
            className="plane"
            viewBox="0 0 430 300"
            role="img"
            aria-label={
              r.status + ', ' + fmt(r.fraction * 100) + '% submerged, spring balance ' + reading
            }
          >
            <rect width="430" height="300" rx="16" fill="#eef7f5" />
            <path
              d="M35 115V260Q35 275 50 275H215Q230 275 230 260V115"
              stroke="#407874"
              fill="white"
              strokeWidth="5"
            />
            <rect x="38" width="189" y={surface} height={271 - surface} rx="6" fill="#a6dcea" />
            {p.mode !== 2 && (
              <>
                <path
                  d={r.tension ? 'M132 64V' + top : 'M132 64Q83 132 132 ' + top}
                  stroke="#374c49"
                  strokeWidth="2"
                  fill="none"
                />
                <rect x="81" y="14" width="102" height="51" rx="12" fill="#194e47" />
                <text x="132" y="45" textAnchor="middle" fill="white">
                  {reading}
                </text>
              </>
            )}
            <rect
              x="95"
              y={top}
              width="74"
              height="54"
              rx="6"
              fill="#d37742"
              stroke="#8c4526"
              strokeWidth="2"
            />
            <rect
              x="95"
              y={top + 54 * (1 - r.fraction)}
              width="74"
              height={54 * r.fraction}
              fill="#206284"
              opacity=".42"
            />
            <path d={'M38 ' + surface + 'H227'} stroke="#236880" strokeWidth="3" />
            <path d="M292 30V220" stroke="#568e82" strokeWidth="4" />
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <g key={n}>
                <path d={'M292 ' + (30 + n * 38) + 'h12'} stroke="#163b34" />
                <text x="312" y={35 + n * 38}>
                  {fmt((n * max) / 5)} N
                </text>
              </g>
            ))}
            {r.tension !== null && <path d={'M292 ' + pointer + 'l-18 -8v16Z'} fill="#ab461c" />}
            <text x="325" y="261" textAnchor="middle">
              Spring balance
            </text>
          </svg>
          <VolumeView kind="tank" fraction={r.fraction} air={p.mode === 0} />
          <p className="quotient">
            Air mass {fmt(p.mass * 1000)} g · Balance equivalent{' '}
            {r.apparent === null ? 'detached' : fmt(r.apparent * 1000) + ' g'}
          </p>
          <p>
            Submerged portion {fmt(100 * r.fraction)}%. Displaced liquid weighs {fmt(r.buoyancy)} N.
          </p>
          <TrialSet
            title="Test the same object in three liquids"
            question="Release the block without support. Try a mass of 1 kg and a volume of 0.001 m³. When does a denser fluid reduce the submerged fraction?"
            trials={[
              ['Light oil · 800', { mode: 2, density: 800 }],
              ['Water · 1000', { mode: 2, density: 1000 }],
              ['Brine · 1200', { mode: 2, density: 1200 }],
            ]}
            read={(values) => {
              const s = balance({ ...p, ...values })
              return s.status + ' · ' + fmt(s.fraction * 100) + '% submerged'
            }}
          />
        </div>
      ),
      readings: {
        'Weight (N)': fmt(r.weight),
        'Buoyant force (N)': fmt(r.buoyancy),
        'Spring balance': reading,
        'Displaced (m³)': fmt(r.displaced),
        'Inferred density (g/cm³)':
          r.inferred === null ? 'Requires taut immersion' : fmt(r.inferred / 1000),
      },
      extraCells: {
        State: r.status,
        'Apparent mass (g)': r.apparent === null ? 'Detached' : fmt(r.apparent * 1000),
      },
    }
  },
  guide: {
    title: 'Where did the missing weight go?',
    predict: 'How much will the spring reading fall under water?',
    steps: [
      'Select Weigh in air. Record the spring reading.',
      'Select Immerse in water. Record again, then try Half submerged.',
    ],
    conclude:
      'Compare the loss of tension with the weight of displaced water. When would a string from above go slack?',
    targets: [target('Air', air, 'Spring balance'), target('Water', water, 'Spring balance')],
  },
} satisfies Definition
