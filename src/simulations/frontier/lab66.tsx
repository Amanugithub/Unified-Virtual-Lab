import * as K from '../studio/kit'
import * as M from './chemistry'

import type { Definition } from '../../framework/contracts'

function tube(p: K.Inputs): ReturnType<Definition['view']> {
  const r = M.cathode(p)
  const point = (x: number) => [50 + 3.4 * x, 115 - 9 * r.height(x)]
  const [x, y] = point(p.progress)
  return {
    scene: (
      <div className="math-view">
        <K.Actions
          items={[
            ['Back to scattering', { tube: 0 }],
            ['Electric field only', { electric: 500, magnetic: 0 }],
            ['Magnetic field only', { electric: 0, magnetic: 0.05 }],
            ['Cross the fields', { electric: 500, magnetic: 0.05, beam: 10 }],
          ]}
        />
        <K.Scene label="Electron path through crossed fields and onto a screen">
          <rect x="16" y="16" width="408" height="195" rx="26" fill="#173c47" />
          <path d="M50 115H390" stroke="#bfdfd9" strokeDasharray="4 4" />
          <path d="M50 58H186M50 172H186" stroke="#e2ad78" strokeWidth="8" strokeLinecap="round" />
          <path d="M390 32V198" stroke="#afd8ce" strokeWidth="6" />
          <text x="118" y="43" className="light" textAnchor="middle">
            {p.electric > 0 ? '−' : p.electric < 0 ? '+' : 'Off'}
          </text>
          <text x="118" y="197" className="light" textAnchor="middle">
            {p.electric > 0 ? '+' : p.electric < 0 ? '−' : 'Off'}
          </text>
          {Array.from({ length: 8 }, (_, i) => (
            <text
              key={i}
              x={62 + (i % 4) * 34}
              y={87 + 64 * Math.floor(i / 4)}
              className="light"
              opacity={Math.abs(p.magnetic) * 20}
            >
              {p.magnetic > 0 ? '⊙' : '⊗'}
            </text>
          ))}
          <polyline
            points={Array.from({ length: 101 }, (_, i) => point(i).join(',')).join(' ')}
            fill="none"
            stroke="#78e7c4"
            strokeWidth="2.5"
          />
          <circle cx={x} cy={y} r="5" fill="white" />
          <K.Handle
            label="Electron screen spot"
            x={390}
            y={point(100)[1]}
            move={(_, v) => ({ electric: M.fieldForSpot(p, (115 - v) / 9) })}
          />
          <text x="220" y="231" textAnchor="middle">
            40 mm field region · 60 mm drift
          </text>
        </K.Scene>
        <K.Play name="Electron" param="progress" value={p.progress} end={100} step={1} />
        <p>
          Drag the screen spot to tune the electric field. Dots indicate a magnetic field out of the
          screen, crosses into it. Vertical deflection is magnified.
        </p>
        <K.Trend
          title="Screen displacement (mm)"
          axis="Upward electric field (V/m)"
          min={-1000}
          max={1000}
          value={p.electric}
          curves={[['Electron', (electric) => M.cathode({ ...p, electric }).screen]]}
          set={['Set field', 'electric']}
        />
        <K.Explain title="Why does the beam straighten?" tex="F_y=e(vB-E)">
          The electron is negative. An upward electric field deflects it down. A magnetic field out
          of the screen deflects it up. When these effects cancel the electron travels straight.
        </K.Explain>
      </div>
    ),
    readings: {
      'Screen displacement (mm)': K.fmt(r.screen),
      'Balancing field (V/m)': K.fmt(r.balance),
      'Flight time (ns)': K.fmt(100 / p.beam),
    },
    challenge: K.task(
      'Balance two nonzero fields to keep the beam straight.',
      'Try 10 million metres per second and 0.05 mT.',
      'The electric and magnetic forces cancel.',
      p.magnetic !== 0 && Math.abs(r.screen) < 1e-8,
    ),
  }
}
function display(p: K.Inputs): ReturnType<Definition['view']> {
  if (p.tube) return tube(p)
  const r = M.scatter(p),
    screen = ([x, y]: number[]) => [220 + x * 0.27, 118 - y * 0.27],
    at = screen(r.point(p.progress))

  return {
    scene: (
      <div className="math-view">
        <K.Actions items={[['Explore cathode rays', { tube: 1 }]]} />
        <K.Scene label="Alpha beam scattered by a positive nucleus">
          <path d="M12 118H428M220 12V224" stroke="#89aaa4" strokeDasharray="5 6" />
          {[-1, -0.5, 0.5, 1, 0].map((offset) => {
            const ray = M.scatter(p, p.impact + offset * p.spread)
            return (
              <polyline
                key={offset}
                points={Array.from({ length: 151 }, (_, i) =>
                  screen(ray.point((i * 100) / 150)).join(','),
                ).join(' ')}
                fill="none"
                stroke={offset ? K.violet : K.green}
                strokeWidth={offset ? 1.2 : 3}
                opacity={offset ? 0.42 : 1}
              />
            )
          })}
          <circle cx="220" cy="118" r="4" fill={K.orange} />
          <circle cx={at[0]} cy={at[1]} r="6" fill={K.green} />
          <K.Handle
            x={106}
            y={118 - 0.27 * p.impact}
            label="Aim beam"
            move={(_, y) => ({ impact: (118 - y) / 0.27 })}
          />
        </K.Scene>
        <K.Play name="Fire" param="progress" value={p.progress} end={100} step={1} />
        <p>
          Drag the incoming beam. Purple paths sample its width. Rare large deflections point to
          concentrated positive charge.
        </p>
        <K.Trend
          title="Deflection (°)"
          axis="Impact parameter (fm)"
          min={-100}
          max={100}
          value={p.impact}
          curves={[['Turn', (b) => M.scatter(p, b).angle]]}
          set={['Aim here', 'impact']}
        />
      </div>
    ),
    readings: {
      'Target protons': String(r.z),
      'Deflection (°)': K.fmt(r.angle),
      'Closest (fm)': K.fmt(r.closest),
    },
    challenge: K.task(
      'Send an alpha particle straight back.',
      'Aim through the centre.',
      'A head-on approach converts the incident kinetic energy into electrostatic potential energy at the turning point.',
      p.impact === 0,
    ),
  }
}
const lab = K.investigation({
  activity: 'ACT-66',
  source: 'Chemistry 11 §§1.3.1–1.3.2 · Electron and nucleus experiments',
  notes:
    'Single classical alpha particle and a fixed point nucleus. No shielding, recoil, nuclear forces or multiple scattering. Progress follows the orbit parameter rather than time. Cathode mode uses a small-angle beam with constant longitudinal speed and uniform fields. No edge effects. Playback is slowed.',
  fields: [
    K.choice('tube', 'Apparatus', ['Alpha scattering', 'Cathode rays']),
    {
      ...K.field('beam', 'Electron speed (million m/s)', 10, 10, 20, 1),
      visibleWhen: (p) => !!p.tube,
    },
    {
      ...K.field('electric', 'Electric field (V/m)', 500, -1000, 1000, 5),
      visibleWhen: (p) => !!p.tube,
    },
    {
      ...K.field('magnetic', 'Magnetic field (mT)', 0, -0.05, 0.05, 0.005),
      visibleWhen: (p) => !!p.tube,
    },
    { ...K.whole('impact', 'Impact parameter (fm)', 30, -100, 100), visibleWhen: (p) => !p.tube },
    { ...K.field('energy', 'Beam energy (MeV)', 5, 1, 10, 0.5), visibleWhen: (p) => !p.tube },
    {
      ...K.choice('target', 'Target nucleus', ['Gold', 'Aluminium', 'Silver', 'Carbon']),
      visibleWhen: (p) => !p.tube,
    },
    { ...K.field('progress', 'Path progress (%)', 55, 0, 100, 1), sceneStep: 0.01 },
    { ...K.whole('spread', 'Beam half-width (fm)', 20, 2, 50), visibleWhen: (p) => !p.tube },
  ],
  cases: [
    ['Gold foil', {}, 'Record the turning angle of the central ray and the target charge.'],
    [
      'Light target',
      { target: 1 },
      'Compare aluminium at the same offset and energy. Which path bends less?',
    ],
  ],
  metric: 'Target protons',
  predict: 'Which target deflects the same incoming particle more strongly?',
  conclude: 'Explain why large turns in near head-on encounters suggest concentrated charge.',
  view: (p) => display(p),
})
export default lab
