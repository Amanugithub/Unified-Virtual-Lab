import { Diagram } from '../../framework/Diagram'
import { ParameterSlider } from '../../framework/ParameterSlider'
import { ControlHelp } from '../../framework/ControlHelp'
import { Handle } from '../../framework/Handle'
import { fmt, type Definition } from '../../framework/contracts'
import { choice, fixed, target } from '../math'
import { useState } from 'react'
import { Actions } from '../investigations/shared'
import '../investigations/explore.css'
import { mix, exchange, solids } from './model'
function Mixing({ p }: { p: import('../../framework/contracts').Inputs }) {
  const [percent, setPercent] = useState(0)
  const s = exchange(p, percent / 100)
  return (
    <div className="explore-kit">
      <strong>Follow the heat exchange</strong>
      <p>
        Slide from separation to equilibrium. This shows the share of heat exchanged, independent of
        elapsed time. The thermometer above shows the final state.
      </p>
      <ControlHelp
        label="Heat exchanged"
        text="Inspect the two temperatures partway through mixing. The percentage tracks energy transferred, independently of elapsed time."
      />{' '}
      <label>
        Heat exchanged · {percent}%
        <ParameterSlider
          min={0}
          max={100}
          value={percent}
          onChange={(e) => setPercent(+e.target.value)}
        />
      </label>
      {[
        ['Water', s.water],
        ['Solid', s.solid],
      ].map(([label, t], i) => (
        <div key={label}>
          {label} · {fmt(+t)} °C
          <div
            style={{
              background: 'var(--night-track, #dfebe8)',
              height: 10,
              borderRadius: 20,
              margin: '6px 0 12px',
            }}
          >
            <div
              style={{
                width: +t / 2 + '%',
                height: 10,
                borderRadius: 20,
                background: i ? '#d56b36' : '#2575af',
              }}
            />
          </div>
        </div>
      ))}
      <small>
        Scale 0–200 °C · Water gains {fmt(s.heat)} J. Solid gains {fmt(-s.heat)} J.
      </small>
      <details>
        <summary>Compare solids at the same starting conditions</summary>
        <p>
          Which sample will change the water temperature most? Select a final temperature to test
          it.
        </p>
        <Actions
          items={solids
            .slice(2)
            .map((name, i) => [
              name + ' · ' + fmt(mix({ ...p, material: i + 2 }).final) + ' °C',
              { material: i + 2 },
            ])}
        />
      </details>
    </div>
  )
}
const base = { sample: 0.05, water: 0.4, hot: 200, cold: 20, material: 0 }
const double = { ...base, water: 0.8 }
const y = (t: number) => 222 - 2 * t
export default {
  id: 'SIM-PH-13',
  activity: 'ACT-10',
  version: '1.1',
  source: 'Physics 11 §§5.3, 5.6 · Example 5.7',
  notes:
    'Insulated mixing with negligible vessel capacity and no phase change. Water has c = 4186 J/(kg·K). The mystery sample is calibrated to the example’s measured 22.4 °C. Named solids use constant values from Table 5.1. Metal A uses 390 J/(kg·K). The thermometer reads equilibrium from 0 to 100 °C.',
  fields: [
    choice('material', 'Sample material', solids),
    { key: 'sample', label: 'Sample mass (kg)', min: 0.01, max: 0.1, initial: 0.05, step: 0.01 },
    { key: 'water', label: 'Water mass (kg)', min: 0.2, max: 1, initial: 0.4, step: 0.01 },
    { key: 'hot', label: 'Sample start (°C)', min: 0, max: 200, initial: 200, step: 1 },
    { key: 'cold', label: 'Water start (°C)', min: 0, max: 60, initial: 20, step: 1 },
  ],
  presets: [
    fixed('Example 5.7', base),
    fixed('Double water', double),
    fixed('Equal temperatures', { ...base, hot: 20 }),
  ],
  view(p) {
    const { heat, capacity, final } = mix(p)
    const level = 183 - p.water * 100
    return {
      challenge: {
        goal: 'Make heat flow from water into the sample.',
        hint: 'Start the water warmer than the solid.',
        why: 'Water loses energy and the sample gains the same amount.',
        met: heat < 0,
      },
      scene: (
        <div className="math-view">
          <strong>Insulated mixture</strong>
          <p>
            Sample {p.hot} °C · Water {p.cold} °C
          </p>
          <Diagram
            className="plane"
            viewBox="0 0 410 278"
            role="img"
            aria-label={'Mixture at ' + fmt(final) + ' °C, starting water at ' + p.cold + ' °C'}
          >
            <defs>
              <linearGradient id="mixture" x2=".1" y2="1">
                <stop stopColor="#9fe6e9" />
                <stop offset="1" stopColor="#459bb5" />
              </linearGradient>
            </defs>
            <rect width="410" height="278" rx="18" fill="var(--night-inset, #eff7f4)" />
            <ellipse cx="143" cy="237" rx="106" ry="9" fill="#d3e7df" />
            <path
              d="M48 62V215Q48 233 65 233H220Q238 233 238 215V62"
              fill="white"
              stroke="#45766d"
              strokeWidth="8"
            />
            <path
              d={`M54 ${level}q44 -7 88 0t90 0V214Q232 227 218 227H68Q54 227 54 214Z`}
              fill="url(#mixture)"
            />
            <rect
              x={143 - 80 * Math.sqrt(p.sample)}
              width={160 * Math.sqrt(p.sample)}
              y={226 - 150 * Math.sqrt(p.sample)}
              height={150 * Math.sqrt(p.sample)}
              rx="5"
              fill="#536974"
            />
            <path
              className="fluid-sheen"
              d={`M56 ${level + 1}q43 -7 87 0t86 0`}
              stroke="white"
              strokeWidth="3"
              fill="none"
            />
            <path d="M66 79V204" stroke="#ffffff94" strokeWidth="7" strokeLinecap="round" />
            <rect x="39" y="50" width="208" height="17" rx="7" fill="#164c45" />
            <text x="143" y="38" textAnchor="middle">
              {fmt(p.water)} kg water
            </text>
            <path d="M290 226V22" stroke="#bdd9d4" strokeWidth="19" strokeLinecap="round" />
            <path d="M290 226V22" stroke="white" strokeWidth="12" strokeLinecap="round" />
            <path
              d={'M290 226V' + y(final)}
              stroke="#c35031"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <circle cx="290" cy="231" r="12" fill="#c35031" />
            {[0, 20, 40, 60, 80, 100].map((t) => (
              <g key={t}>
                <path d={'M304 ' + y(t) + 'h11'} stroke="#34554d" />
                <text x="323" y={y(t) + 5}>
                  {t} °C
                </text>
              </g>
            ))}
            <path
              d={'M264 ' + y(p.cold) + 'h36'}
              stroke="#166594"
              strokeWidth="3"
              strokeDasharray="4 2"
            />
            <text x="205" y="265" textAnchor="middle">
              Dashed mark · initial water temperature
            </text>
            <Handle
              x={88}
              y={level}
              label="Water mass"
              move={(_, v) => ({ water: (183 - v) / 100 })}
            />
          </Diagram>
          <small>Drag the water line to change the mass before mixing.</small>
          <p className="quotient">
            {heat === 0
              ? 'No net heat transfer'
              : heat > 0
                ? 'The sample transfers heat to the water'
                : 'The water transfers heat to the sample'}
          </p>
          <p>
            Divide the heat gained by water by the sample mass and its temperature drop to infer
            specific heat.
          </p>
          <Mixing key={JSON.stringify(p)} p={p} />{' '}
        </div>
      ),
      readings: {
        'Final (°C)': fmt(final),
        'Water heat (J)': fmt(heat),
        'Sample heat (J)': fmt(-heat),
        'Inferred c (J/kg·K)':
          capacity === null ? 'Indeterminate (no temperature change)' : fmt(capacity),
      },
    }
  },
  guide: {
    title: 'How much heat did the water absorb?',
    predict: 'Will twice as much water warm by the same amount?',
    steps: [
      'Select Example 5.7. Record the final temperature and heat transfer.',
      'Select Double water. Record again and compare the inferred specific heat.',
    ],
    conclude:
      'Why does the final temperature change while the sample’s specific heat stays the same?',
    targets: [
      target('0.40 kg water', base, 'Final (°C)'),
      target('0.80 kg water', double, 'Final (°C)'),
    ],
  },
} satisfies Definition
