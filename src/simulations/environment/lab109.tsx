import * as K from '../workshop/instruments'
import { climate, absorptionOf } from './models'
import './sky.css'
function Beam({
  x,
  y,
  end,
  flux,
  solar = false,
}: {
  x: number
  y: number
  end: number
  flux: number
  solar?: boolean
}) {
  const dir = Math.sign(end - y),
    color = solar ? '#ffe091' : '#ff9979'
  if (flux < 0.01) return null
  return (
    <g>
      <path
        className="infrared-beam"
        d={'M' + x + ' ' + y + 'V' + (end - dir * 8)}
        fill="none"
        stroke={color}
        strokeWidth={2 + flux / 58}
        strokeDasharray="11 5"
      />
      <path
        d={'M' + (x - 8) + ' ' + (end - dir * 12) + 'l8 ' + dir * 12 + 'l8 ' + -dir * 12 + 'Z'}
        fill={color}
      />
    </g>
  )
}
export default K.investigation({
  activity: 'ACT-109',
  source: 'Chemistry 12 §5.3 · Activities 5.11–5.12 and Table 5.2',
  notes:
    'One infrared-absorbing layer transmits incoming sunlight and emits equally up and down. The surface is a blackbody in the infrared. Every point is a separate global radiative equilibrium. Clouds, convection, feedbacks, geography and time delays are omitted. In gas mode you assign illustrative infrared optical depths. The model omits spectral variation and cannot infer actual concentrations or climate forecasts.',
  fields: [
    K.choice('mixture', 'Atmosphere model', ['Set absorption', 'Mix gases']),
    {
      ...K.whole('absorption', 'Infrared absorption (%)', 78, 0, 100),
      visibleWhen: (p) => !p.mixture,
    },
    { ...K.field('carbon', 'CO₂ optical depth', 0.4, 0, 2, 0.01), visibleWhen: (p) => !!p.mixture },
    {
      ...K.field('methane', 'Methane optical depth', 0.1, 0, 2, 0.01),
      visibleWhen: (p) => !!p.mixture,
    },
    {
      ...K.field('vapour', 'Water vapour optical depth', 1, 0, 2, 0.01),
      visibleWhen: (p) => !!p.mixture,
    },
    K.whole('albedo', 'Reflected sunlight (%)', 30, 0, 80),
    K.whole('solar', 'Solar irradiance (W/m²)', 1360, 800, 1800),
  ],
  cases: [
    ['Reference sky', {}, 'Compare the energy leaving for space with the sunlight absorbed.'],
    [
      'Transparent sky',
      { absorption: 0 },
      'Measure the temperature change when infrared passes straight through.',
    ],
  ],
  metric: 'Surface temperature (K)',
  predict: 'If more infrared is absorbed, must less energy escape to space at the new equilibrium?',
  conclude:
    'How can the surface get warmer while the total energy leaving the planet stays the same?',
  view(p) {
    const r = climate(p),
      absorption = absorptionOf(p)
    const control = p.mixture ? 'carbon' : 'absorption',
      max = p.mixture ? 2 : 100
    const at = (x: number) => ({ ...p, [control]: x })
    return {
      readings: {
        'Surface temperature (K)': K.fmt(r.kelvin),
        'Surface temperature (°C)': K.fmt(r.celsius),
        'Effective absorption (%)': K.fmt(absorption),
        'Layer warming (K)': K.fmt(r.warming),
        'Absorbed sunlight (W/m²)': K.fmt(r.absorbed),
        'Outgoing infrared (W/m²)': K.fmt(r.window + r.back),
        'Return flux (W/m²)': K.fmt(r.back),
      },
      challenge: K.task(
        'Restore the reference temperature within 1 K at 90% absorption using reflectivity alone.',
        'Choose Set absorption and keep irradiance at 1360 W/m². Increase reflected sunlight above 30%.',
        'More reflection offsets the additional downward infrared flux.',
        !p.mixture && absorption === 90 && p.solar === 1360 && Math.abs(r.kelvin - 288) < 1,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Play
            name={p.mixture ? 'carbon dioxide sweep' : 'absorption sweep'}
            param={control}
            value={p[control]}
            end={max}
            step={p.mixture ? 0.01 : 1}
            duration={14}
          />
          <K.Scene
            height={314}
            label="Incoming sunlight, reflected light and infrared flows in watts per square metre"
          >
            <rect x="5" y="5" width="430" height="244" rx="16" fill="#102540" />
            {K.range(34).map((i) => (
              <circle
                key={i}
                cx={15 + ((71 * i) % 410)}
                cy={14 + ((i * i * 11) % 74)}
                r="1"
                fill="#96bddd"
              />
            ))}
            <circle cx="47" cy="46" r="21" fill="#ffe397" />
            <rect
              x="14"
              y="96"
              width="412"
              height="30"
              rx="15"
              fill="#5abacb"
              opacity={0.18 + absorption * 0.005}
            />
            <path d="M6 209Q215 181 434 209V248H6Z" fill="#296aa1" />
            <path
              d="M6 209L97 199L163 196L138 216L69 219L48 243H6ZM300 198L434 209V248H366L338 224L287 216Z"
              fill="#498d71"
            />
            <Beam x={47} y={70} end={205} flux={p.solar / 4} solar />
            <Beam x={119} y={200} end={47} flux={r.reflected} solar />
            <Beam x={207} y={193} end={47} flux={r.window} />
            <Beam x={296} y={193} end={126} flux={r.back * 2} />
            <Beam x={296} y={94} end={47} flux={r.back} />
            <Beam x={381} y={126} end={202} flux={r.back} />
            {[
              ['Reflected', r.reflected],
              ['Direct IR', r.window],
              ['Layer IR', r.back],
            ].map(([title, n], i) => (
              <g key={title}>
                <text className="light" x={119 + 88 * i} y="23" textAnchor="middle">
                  {title}
                </text>
                <text className="light" x={119 + 88 * i} y="40" textAnchor="middle">
                  {Number(n).toFixed(1)}
                </text>
              </g>
            ))}
            <text className="light" x="332" y="116" textAnchor="middle">
              Absorption {Number(absorption.toFixed(1))}%
            </text>
            <text className="light" x="217" y="230" textAnchor="middle">
              {r.celsius.toFixed(1)} °C · Surface
            </text>
            <K.Rail
              name={control}
              label={p.mixture ? 'CO₂ depth' : 'IR %'}
              value={p[control]}
              min={0}
              max={max}
              y={280}
            />
          </K.Scene>
          <K.Actions
            items={[
              [p.mixture ? 'Set absorption' : 'Mix gases', { mixture: 1 - p.mixture }],
              ['No absorption', { absorption: 0, mixture: 0 }],
              ['Stronger layer', { absorption: 90, mixture: 0 }],
              ['Bright surface', { albedo: 60 }],
              ['Dark surface', { albedo: 12 }],
            ]}
          />
          <K.Note>
            Yellow arrows trace sunlight. Orange arrows trace infrared energy in W/m². The layer
            returns {r.back.toFixed(1)} W/m² toward the surface. At balance, direct and layer
            emissions to space add up to {r.absorbed.toFixed(1)} W/m².
          </K.Note>
          {!!p.mixture && (
            <>
              <div className="bench-eq">
                <K.Formula tex="\epsilon=1-e^{-(\tau_{\rm CO_2}+\tau_{\rm CH_4}+\tau_{\rm H_2O})}" />
              </div>
              <K.Note>
                Optical depth measures how strongly a gas blocks radiation. Set all three depths to
                zero, then add equal increments of carbon dioxide. Watch how each step intercepts a
                smaller share of the original infrared flux.
              </K.Note>
            </>
          )}
          <K.Bars
            items={[
              ['Sunlight absorbed', r.absorbed],
              ['Returned by layer', r.back],
              ['Surface emission', r.surface],
            ]}
          />
          <K.Trend
            includeZero={false}
            title="Surface temperature (K)"
            axis={p.mixture ? 'CO₂ optical depth' : 'Infrared absorption (%)'}
            max={max}
            value={p[control]}
            set={['Set atmosphere', control]}
            curves={[
              ['Current reflectivity', (x) => climate(at(x)).kelvin],
              ['30% reflection', (x) => climate({ ...at(x), albedo: 30 }).kelvin],
            ]}
          />
        </div>
      ),
    }
  },
})
