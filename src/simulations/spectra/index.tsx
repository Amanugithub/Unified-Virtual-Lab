import { Diagram } from '../../framework/Diagram'
import { Atlas } from './Atlas'
import { series } from './model'
import { Handle } from '../../framework/Handle'
import { Plot } from '../../framework/Plot'
import { Formula, Notation } from '../../framework/Math'
import { fmt, type Definition } from '../../framework/contracts'
import { fixed, target, whole } from '../math'
import { transition, energy } from './model'
const down = { from: 3, to: 2 },
  up = { from: 2, to: 3 }
const y = (n: number) => 265 - 39 * n
export default {
  id: 'SIM-CH-04',
  activity: 'ACT-13',
  version: '1',
  source: 'Chemistry 11 §§1.5.3–4 · Example 1.7 · Physics 12 §1.1',
  notes:
    'Bound hydrogen levels n = 1 to 6. Eₙ = −2.18 × 10⁻¹⁸/n² J. Photon wavelength = hc/|ΔE| with h = 6.63 × 10⁻³⁴ J·s and c = 3.0 × 10⁸ m/s. Diagram levels are evenly spaced for legibility. Colours illustrate the 380–750 nm display band. Intensities and orbital geometry are omitted.',
  fields: [whole('from', 'Initial level', 3, 1, 6), whole('to', 'Final level', 2, 1, 6)],
  presets: [
    fixed('3 → 2', down),
    fixed('2 → 3', up),
    { label: 'Reverse', apply: (p) => ({ from: p.to, to: p.from }) },
    fixed('Ultraviolet', { from: 2, to: 1 }),
    fixed('Infrared', { from: 4, to: 3 }),
    fixed('Same level', { from: 2, to: 2 }),
  ],
  view({ from, to }) {
    const { change, photon, wavelength, region, direction } = transition(from, to)
    const line = wavelength === null ? 'No photon' : fmt(wavelength) + ' nm'
    const tip = y(to)
    const outside = region === 'Ultraviolet' || region === 'Infrared'
    const position =
      wavelength === null
        ? 0
        : region === 'Ultraviolet'
          ? 40
          : region === 'Infrared'
            ? 400
            : 77 + (286 * (wavelength - 380)) / 370
    return {
      challenge: {
        goal: 'Absorb a visible photon.',
        hint: 'Choose an upward jump from the second level.',
        why: 'The atom gains exactly the photon energy.',
        met: direction === 'Absorption' && region === 'Visible',
      },
      scene: (
        <div className="math-view">
          <strong>
            {direction} · <Formula tex={String.raw`n=${from}\to ${to}`} />
          </strong>
          <Plot
            label="hydrogen levels and visible band"
            vertical
            steps={100}
            bounds={[77 / 440, 31 / 365, 363 / 440, 322 / 365]}
            keys={[
              ['Initial', '#166b56'],
              ['Final', '#654fb2'],
              ['Transition', '#a04119'],
            ]}
            read={(u, v) => {
              const y = 31 + v * 291
              const n = Math.max(1, Math.min(6, Math.round((265 - y) / 39)))
              return y > 254
                ? 'Visible band · ' + fmt(380 + 370 * u) + ' nm'
                : 'Level ' + n + ' · ' + fmt(energy(n)) + ' J'
            }}
          >
            <Diagram
              className="plane"
              viewBox="0 0 440 365"
              role="img"
              aria-label={
                direction + ' from level ' + from + ' to ' + to + '. ' + region + ' · ' + line
              }
            >
              <defs>
                <linearGradient id="visible-band">
                  {[
                    '#7041bc',
                    '#4252d1',
                    '#32a3e5',
                    '#2bbc77',
                    '#f2dd42',
                    '#ff893a',
                    '#d02d39',
                    '#822836',
                  ].map((color, i) => (
                    <stop key={color} offset={i / 7} stopColor={color} />
                  ))}
                </linearGradient>
              </defs>
              <rect width="440" height="254" rx="16" fill="var(--night-inset, #f0f7f5)" />
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <g key={n} transform={'translate(0 ' + y(n) + ')'}>
                  <foreignObject x="10" y="-11" width="55" height="26">
                    <Formula tex={'n=' + n} />
                  </foreignObject>
                  <path
                    d="M65 0H296"
                    stroke={n === from ? '#166b56' : n === to ? '#654fb2' : '#a8c4be'}
                    strokeWidth={n === from || n === to ? 4 : 2}
                  />
                  <foreignObject x="303" y="-12" width="137" height="27">
                    <Notation text={fmt(energy(n))} /> J
                  </foreignObject>
                </g>
              ))}
              {from !== to && (
                <g stroke="#a04119" strokeWidth="4" fill="none">
                  <path d={'M177 ' + y(from) + 'V' + tip} />
                  <path
                    d={
                      'M168 ' +
                      (tip + Math.sign(to - from) * 11) +
                      'L177 ' +
                      tip +
                      'L186 ' +
                      (tip + Math.sign(to - from) * 11)
                    }
                  />
                </g>
              )}
              <circle cx="177" cy={y(from)} r="7" fill="#146455" stroke="white" strokeWidth="2" />
              <rect y="265" width="440" height="100" rx="16" fill="#183238" />
              <rect x="77" y="290" width="286" height="32" fill="url(#visible-band)" />
              <g fill="white" textAnchor="middle">
                <text x="40" y="311">
                  UV
                </text>
                <text x="400" y="311">
                  IR
                </text>
                <text x="77" y="345">
                  380
                </text>
                <text x="220" y="345">
                  Visible · nm
                </text>
                <text x="363" y="345">
                  750
                </text>
              </g>
              {wavelength !== null && (
                <g transform={'translate(' + position + ' 0)'}>
                  <path d="M-7 276h14l-7 9Z" fill="white" />
                  {!outside && (
                    <path
                      d="M0 286V326"
                      stroke={change < 0 ? 'white' : '#081817'}
                      strokeWidth="4"
                    />
                  )}
                </g>
              )}
              {from !== to && (
                <circle
                  key={from + '-' + to}
                  cx="190"
                  cy={y(to)}
                  r="6"
                  fill="#d96922"
                  stroke="white"
                  strokeWidth="2"
                >
                  {typeof window !== 'undefined' &&
                    !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches && (
                      <animate
                        attributeName="cy"
                        from={y(from)}
                        to={y(to)}
                        dur=".68s"
                        fill="freeze"
                      />
                    )}
                </circle>
              )}
              <Handle
                x={112}
                y={y(from)}
                label="Initial level"
                color="#125c50"
                move={(_, v) => ({ from: (265 - v) / 39 })}
              />
              <Handle
                x={246}
                y={tip}
                label="Final level"
                move={(_, v) => ({ to: (265 - v) / 39 })}
              />
            </Diagram>
          </Plot>
          <small>Drag green to start on a level and orange to choose the destination.</small>
          <p className="quotient">
            {region} · {line}
            {outside ? ' · outside the visible range' : ''}
          </p>
          <p>
            {change === 0
              ? 'The levels coincide. No energy is transferred.'
              : change < 0
                ? 'The atom loses energy and emits a photon.'
                : 'The atom gains energy by absorbing a photon.'}
          </p>
          <Atlas from={from} to={to} />{' '}
        </div>
      ),
      readings: {
        'Atomic ΔE (J)': fmt(change),
        'Photon energy (J)': photon === null ? 'No photon' : fmt(photon),
        Wavelength: line,
        Region: region,
        Series: from === to ? 'None' : (series[Math.min(from, to) - 1] ?? 'Pfund'),
        'Frequency (Hz)': wavelength ? fmt(3e17 / wavelength) : 'No photon',
      },
      extraCells: { Direction: direction },
    }
  },
  guide: {
    title: 'Reverse a hydrogen transition',
    predict: 'Will the photon wavelength change if the arrow reverses?',
    steps: [
      'Select 3 → 2. Record the energy change and spectral line.',
      'Reverse the transition to 2 → 3. Record again.',
    ],
    conclude: 'Which energy changed sign? Why did the spectral line stay at the same wavelength?',
    targets: [target('Emission', down, 'Wavelength'), target('Absorption', up, 'Wavelength')],
  },
} satisfies Definition
