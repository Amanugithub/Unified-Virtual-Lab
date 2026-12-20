import { VolumeView } from '../../framework/VolumeView'
import { Handle } from '../../framework/Handle'
import { type Definition, fmt } from '../../framework/contracts'
import { Chart, type Point } from '../../framework/Chart'
import { choice, fixed, target } from '../math'
import { gas } from './model'
import './gas.css'
const base = { temperature: 300, volume: 0.024942, mode: 0 }
const trials = [
  fixed('Start volume', base),
  fixed('Half volume', { ...base, volume: 0.012471 }),
  fixed('100 kPa · 300 K', { ...base, mode: 1 }),
  fixed('100 kPa · 600 K', { ...base, mode: 1, temperature: 600 }),
]
function Piston({
  volume,
  temperature,
  isobar,
}: {
  volume: number
  temperature: number
  isobar: boolean
}) {
  const height = volume * 2150
  const y = 260 - height
  return (
    <svg
      className="plane piston"
      viewBox="0 0 430 302"
      role="img"
      aria-label={'Schematic particles in a piston, volume ' + fmt(volume) + ' cubic metres'}
    >
      <defs>
        <linearGradient id="glass">
          <stop stopColor="#4e9a9b" />
          <stop offset=".24" stopColor="#cdf3ec" />
          <stop offset=".65" stopColor="#a9e2df" />
          <stop offset="1" stopColor="#599f9e" />
        </linearGradient>
        <radialGradient id="molecule" cx=".35" cy=".28" r=".8">
          <stop stopColor="#91e6d1" />
          <stop offset=".5" stopColor="#197968" />
          <stop offset="1" stopColor="#0b443c" />
        </radialGradient>
      </defs>
      <rect width="430" height="302" rx="20" fill="#eff7f4" />
      <ellipse cx="198" cy="275" rx="133" ry="15" fill="#ccdeda" />
      <path d="M87 38V260a111 17 0 0 0 222 0V38" fill="white" stroke="#56928f" strokeWidth="3" />
      <ellipse cx="198" cy="38" rx="111" ry="17" fill="#b4d8d6" stroke="#56928f" strokeWidth="3" />
      <path d={`M89 ${y}V260a109 16 0 0 0 218 0V${y}`} fill="url(#glass)" />
      <ellipse cx="198" cy="260" rx="109" ry="16" fill="#418780" opacity=".45" />
      {Array.from({ length: 24 }, (_, i) => {
        const x = 110 + (i % 8) * 25 + Math.sin(i * 7) * 6
        const offset = Math.floor(i / 8)
        return (
          <g key={i} transform={`translate(${x} ${y + 14 + ((height - 9) * (offset + 0.5)) / 3})`}>
            <circle
              r={4 + offset * 0.7}
              fill="url(#molecule)"
              style={{
                animationDuration: Math.sqrt(300 / temperature) * (0.52 + 0.06 * (i % 4)) + 's',
                animationDelay: -i * 0.11 + 's',
              }}
            />
          </g>
        )
      })}
      <path d={`M87 ${y - 12}v12a111 17 0 0 0 222 0v-12`} fill="#274d4c" />
      <ellipse
        cx="198"
        cy={y - 12}
        rx="111"
        ry="17"
        fill="#568781"
        stroke="#234845"
        strokeWidth="2"
      />
      <path d={'M198 0V' + (y - 12)} stroke="#234845" strokeWidth="22" />
      <path d={'M194 0V' + (y - 12)} stroke="#568781" strokeWidth="5" />
      {[0, 20, 40, 60, 80, 100].map((l) => (
        <g key={l} transform={'translate(326 ' + (260 - l * 2.15) + ')'}>
          <path d="M0 0h13" stroke="#1f4743" />
          <text x="20" y="5">
            {l} L
          </text>
        </g>
      ))}
      <path d={'M322 ' + y + 'l-11 -6v12Z'} fill="#b5401b" />
      <Handle
        x={267}
        y={y - 10}
        label={isobar ? 'Temperature' : 'Volume'}
        move={(_, v) => ({
          [isobar ? 'temperature' : 'volume']: isobar
            ? (temperature * (250 - v)) / height
            : (250 - v) / 2150,
        })}
      />
    </svg>
  )
}
export default {
  id: 'SIM-CH-15',
  activity: 'ACT-12',
  version: '1',
  source: 'Chemistry 11 §3.3 · Experiment 3.1 and Eq. 3.17 · Physics 12 §3.1',
  notes:
    'One mole of ideal gas. PV = nRT with R = 8.314 J/(mol·K). The volume setting gives the actual volume in the isothermal trial. At constant pressure it sets the reference volume at 300 K. Changing it selects a different pressure. The piston scale uses litres (1 m³ = 1000 L). Particle positions and speeds are schematic.',
  fields: [
    choice('mode', 'Hold constant', ['Temperature', 'Pressure']),
    {
      key: 'volume',
      label: 'Volume setting (m³)',
      initial: 0.024942,
      min: 0.01,
      max: 0.05,
      step: 0.000001,
    },
    { key: 'temperature', label: 'Temperature (K)', initial: 300, min: 150, max: 600, step: 1 },
  ],
  presets: trials,
  view(p) {
    const { pressure, actual } = gas(p)
    const isobar = p.mode === 1
    const curve = Array.from({ length: 101 }, (_, i): Point => {
      const x = isobar ? 150 + 4.5 * i : 0.01 + 0.0004 * i
      return [x, isobar ? gas({ ...p, temperature: x }).actual : gas({ ...p, volume: x }).pressure]
    })
    const held = isobar ? fmt(pressure) + ' kPa' : fmt(p.temperature) + ' K'
    return {
      challenge: {
        goal: 'Reach 150 kPa within 1 kPa while holding temperature constant.',
        hint: 'At fixed temperature, compressing raises pressure.',
        why: 'For a given temperature the product of pressure and volume stays constant.',
        met: !isobar && Math.abs(pressure - 150) <= 1,
      },
      scene: (
        <div className="math-view">
          <strong>1 mol · {held} held constant</strong>
          <p>
            {isobar
              ? 'Keep the reference volume at 300 K fixed. Vary temperature.'
              : 'Keep temperature fixed. Vary the volume setting.'}
          </p>
          <small>Drag the piston to adjust {isobar ? 'temperature' : 'volume'}.</small>
          <Piston isobar={isobar} volume={actual} temperature={p.temperature} />
          <small>Schematic particles · {fmt(actual * 1000)} L</small>
          <VolumeView kind="gas" litres={actual * 1000} />
          <Chart
            apply={['Set operating point', (x) => ({ [isobar ? 'temperature' : 'volume']: x })]}
            title={isobar ? 'Volume (m³)' : 'Pressure (kPa)'}
            xLabel={isobar ? 'Temperature (K)' : 'Volume (m³)'}
            x={isobar ? [150, 600] : [0.01, 0.05]}
            y={[0, 1.05 * Math.max(...curve.map((pt) => pt[1]))]}
            lines={[{ points: curve }]}
            marker={isobar ? [p.temperature, actual] : [actual, pressure]}
            cursor
          />
        </div>
      ),
      readings: {
        'Pressure (kPa)': fmt(pressure),
        'Volume (m³)': fmt(actual),
        'Held constant': held,
      },
      extraCells: { 'Amount (mol)': '1', 'R (J/mol·K)': '8.314' },
    }
  },
  guide: {
    title: 'Compress or heat?',
    predict: 'What changes when the volume halves? What if absolute temperature doubles instead?',
    steps: [
      'Record Start volume and Half volume at 300 K. Compare the pressures.',
      'Record both 100 kPa presets. Compare the volumes at 300 K and 600 K.',
    ],
    conclude:
      'Which relationship is inverse and which is direct? Identify what stayed fixed in each pair.',
    targets: trials.map((t) =>
      target(t.label, t.apply(), t.apply().mode ? 'Volume (m³)' : 'Pressure (kPa)'),
    ),
  },
} satisfies Definition
