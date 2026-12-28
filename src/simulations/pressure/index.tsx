import { Diagram } from '../../framework/Diagram'
import { TrialSet } from '../TrialSet'
import { Handle } from '../../framework/Handle'
import { Chart } from '../../framework/Chart'
import { fmt, type Definition } from '../../framework/contracts'
import { fixed, target } from '../math'
import { pressure } from './model'
const base = { density: 850, gravity: 9.81, atmosphere: 96000, level: 0.55 }
const reverse = { ...base, level: -0.55 }
export default {
  id: 'SIM-PH12-12',
  activity: 'ACT-17',
  version: '1',
  source: 'Physics 12 §§3.1–3.2 · Example 3.11',
  notes:
    'The left arm is connected to gas. The right is open to atmospheric pressure. Level difference is the open surface height minus the gas-side height. The liquid is static, with uniform density and equal arm cross sections.',
  fields: [
    {
      key: 'level',
      sceneStep: 1e-10,
      label: 'Level difference (m)',
      initial: 0.55,
      min: -1,
      max: 1,
      step: 0.01,
    },
    {
      key: 'density',
      label: 'Liquid density (kg/m³)',
      initial: 850,
      min: 500,
      max: 1500,
      step: 10,
    },
    { key: 'gravity', label: 'Gravity (m/s²)', initial: 9.81, min: 1, max: 15, step: 0.01 },
    {
      key: 'atmosphere',
      label: 'Atmosphere (Pa)',
      initial: 96000,
      min: 60000,
      max: 110000,
      step: 100,
    },
  ],
  presets: [
    fixed('Open arm higher', base),
    fixed('Gas arm higher', reverse),
    fixed('Level surfaces', { ...base, level: 0 }),
  ],
  view(p) {
    const { gauge, absolute } = pressure(p)
    const left = 116 + p.level * 60,
      right = 116 - p.level * 60
    const tube = 'M105 40V180Q105 221 148 221H272Q315 221 315 180V40'
    return {
      challenge: {
        goal: 'Balance the two arms at atmospheric pressure.',
        hint: 'Move the liquid surfaces to the same height.',
        why: 'Equal heights mean zero gauge pressure.',
        met: gauge === 0,
      },
      scene: (
        <div className="math-view">
          <strong>
            {gauge === 0
              ? 'Balanced pressure'
              : gauge > 0
                ? 'Gas above atmospheric pressure'
                : 'Gas below atmospheric pressure'}
          </strong>
          <Diagram
            className="plane"
            role="img"
            aria-label={'U-tube. Open minus gas level ' + p.level + ' metres'}
            viewBox="0 0 420 254"
          >
            <defs>
              <linearGradient id="tube-fluid" x2="0" y2="1">
                <stop stopColor="#59cbbf" />
                <stop offset="1" stopColor="#157d87" />
              </linearGradient>
            </defs>
            <rect width="420" height="254" rx="18" fill="var(--night-inset, #f1f7f6)" />
            <path d={tube} stroke="#557e80" strokeWidth="46" fill="none" />
            <path d={tube} stroke="white" strokeWidth="40" fill="none" />
            <path
              d={`M105 ${left}V180Q105 221 148 221H272Q315 221 315 180V${right}`}
              stroke="url(#tube-fluid)"
              strokeWidth="40"
              fill="none"
            />
            <path
              d="M94 48V178Q94 229 148 232H272Q326 232 326 180V48"
              stroke="#ffffff6b"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
            <g textAnchor="middle" fontWeight="bold">
              <text x="105" y="25">
                Gas
              </text>
              <text x="315" y="25">
                Open air
              </text>
            </g>
            <path d={`M85 ${left}H231M189 ${right}H335`} stroke="#274b49" strokeDasharray="5 3" />
            <path d={`M210 ${left}V${right}`} stroke="#c45624" strokeWidth="3" />
            <rect
              x="161"
              y="101"
              width="98"
              height="30"
              rx="12"
              fill="var(--night-orange-wash, #fff1dd)"
            />
            <text x="210" y="121" textAnchor="middle">
              {fmt(p.level)} m
            </text>
            <Handle x={105} y={left} label="Gas arm" move={(_, v) => ({ level: (v - 116) / 60 })} />
            <Handle
              x={315}
              y={right}
              label="Open arm"
              move={(_, v) => ({ level: (116 - v) / 60 })}
            />
          </Diagram>
          <small>Drag either liquid surface to reverse the pressure difference.</small>
          <Chart
            apply={['Set level', (x) => ({ level: x })]}
            title="Gauge pressure (Pa)"
            xLabel="Level difference (m)"
            x={[-1, 1]}
            y={[-p.density * p.gravity, p.density * p.gravity]}
            lines={[
              {
                points: [
                  [-1, -p.density * p.gravity],
                  [1, p.density * p.gravity],
                ],
              },
            ]}
            marker={[p.level, gauge]}
          />
          <TrialSet
            title="One pressure difference, three liquids"
            question="Hold the gauge pressure at 600 Pa. Which liquid requires the tallest column? Predictions use your gravity setting."
            trials={[800, 1000, 1200].map((density) => [
              density + ' kg/m³',
              { density, level: 600 / (p.gravity * density) },
            ])}
            read={(values) => fmt(values.level) + ' m'}
          />
        </div>
      ),
      readings: { 'Gauge (Pa)': fmt(gauge), 'Absolute (Pa)': String(+absolute.toFixed(6)) },
    }
  },
  guide: {
    title: 'Which side is pushing harder?',
    predict: 'Which surface rises when gas pressure exceeds atmospheric pressure?',
    steps: [
      'Choose Open arm higher. Record the two pressure readings.',
      'Choose Gas arm higher and record again. Try Level surfaces to find zero gauge pressure.',
    ],
    conclude: 'Why can gauge pressure be negative while absolute pressure remains positive?',
    targets: [
      target('Open arm higher', base, 'Gauge (Pa)'),
      target('Gas arm higher', reverse, 'Gauge (Pa)'),
    ],
  },
} satisfies Definition
