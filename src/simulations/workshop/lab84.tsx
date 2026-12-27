import { ConductivityPractice } from './ConductivityPractice'
import * as K from './bench'
import * as M from './chemistry'
export default K.investigation({
  activity: 'ACT-84',
  source: 'Chemistry 12 Experiment 2.1',
  notes:
    'Dilute limiting conductivities at 25 °C. Ideal parallel electrodes. No electrode reactions, water background, polarisation or activity corrections. Weak acid dissociation uses Ka of 0.000018.',
  fields: [
    K.field('c', 'Concentration (mol/L)', 0.01, 0.001, 0.05, 0.001),
    K.choice('kind', 'Solution', [
      'Sodium chloride',
      'Hydrochloric acid',
      'Acetic acid',
      'Sucrose',
    ]),
    K.field('gap', 'Spacing (cm)', 2, 0.5, 4, 0.1),
    K.whole('area', 'Plate area (cm²)', 2, 1, 5),
    K.field('volts', 'Voltage (V)', 2, -3, 3, 0.1),
    K.field('phase', 'Drift (%)', 30, 0, 100, 0.1),
  ],
  cases: [
    ['Salt solution', {}, 'Note the current and conductance.'],
    ['Weak electrolyte', { kind: 2 }, 'Compare the ionised fraction and current.'],
  ],
  metric: 'Current (mA)',
  predict:
    'What happens to the current when sodium chloride is replaced by equal-molar acetic acid?',
  conclude: 'Can a larger electrode gap change the intrinsic conductivity?',
  view(p) {
    const r = M.conduct(p),
      w = p.gap * 76
    return {
      readings: {
        'Current (mA)': K.fmt(r.current),
        'Conductivity (mS/cm)': K.fmt(r.k),
        'Conductance (mS)': K.fmt(r.conductance),
        'Ionised (%)': K.fmt(r.alpha * 100),
      },
      challenge: K.task(
        'Reverse the ionic drift in a weak electrolyte at 0.005 mol/L or less.',
        'Use dilute acetic acid and reverse the voltage.',
        'Dilution increases the fraction ionised even as total conductivity falls.',
        p.kind === 2 && p.c <= 0.005 && p.volts < 0,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Scene label="Conductivity cell with adjustable plate spacing">
            <rect x="32" y="67" width="376" height="137" rx="19" fill="#bce3e7" />
            <path
              d={'M60 52V19H376V42H' + (60 + w) + 'V52'}
              fill="none"
              stroke="#496b73"
              strokeWidth="3"
            />
            {[60, 60 + w].map((x, i) => (
              <g key={i}>
                <rect x={x - 6} y="52" width="12" height={64 + 15 * p.area} fill="#3f5467" rx="4" />
                <text x={x - 14} y="55" textAnchor="middle">
                  {!p.volts ? '0' : i === (p.volts > 0 ? 0 : 1) ? '+' : '−'}
                </text>
              </g>
            ))}
            {K.range(8).map((i) => {
              const sign = i % 2 ? 1 : -1,
                free = i < Math.ceil(r.alpha * 4) * 2
              return (
                <text
                  key={i}
                  textAnchor="middle"
                  x={
                    72 +
                    (w - 24) * ((i * 0.37 + 5 + (free ? (sign * p.volts * p.phase) / 200 : 0)) % 1)
                  }
                  y={88 + 15 * i}
                  style={{
                    fontSize: 13,
                    fontWeight: 750,
                    fill: free ? (sign === 1 ? '#60429b' : '#115851') : '#36555d',
                  }}
                >
                  {free ? (sign === 1 ? '+' : '−') : '○'}
                </text>
              )
            })}
            <circle
              cx="376"
              cy="31"
              r="20"
              fill={r.current ? '#ffd391' : '#e3ecf2'}
              stroke={K.green}
            />
            <text x="376" y="36" textAnchor="middle">
              mA
            </text>
            <rect x="135" y="4" rx="6" width="128" height="28" fill="#244651" />
            <text x="199" y="23" className="light" textAnchor="middle">
              {p.volts} V
            </text>
            <text x="220" y="225" textAnchor="middle">
              {K.fmt(r.current)} mA · {p.gap} cm
            </text>
            <K.Handle
              label="Right plate"
              x={60 + w}
              y={73}
              move={(x) => ({ gap: (x - 60) / 76 })}
            />
          </K.Scene>
          <p>
            Drag the right plate. The signs indicate mobile ions and rings represent neutral
            molecules. Symbols show species, not counts.
          </p>
          <K.Play
            duration={6}
            name="Ion motion"
            param="phase"
            value={p.phase}
            end={100}
            step={0.1}
          />
          <K.Actions
            items={[
              ['Swap polarity', { volts: -p.volts }],
              ['Try sugar', { kind: 3 }],
            ]}
          />
          <p>
            {p.volts === 0
              ? 'No applied voltage. There is no net drift.'
              : (p.volts > 0
                  ? 'Left anode (+) · Right cathode (−)'
                  : 'Left cathode (−) · Right anode (+)') +
                (r.alpha
                  ? '. Positive ions drift toward the cathode. Negative ions drift toward the anode.'
                  : '. Sucrose adds no mobile ions.')}
          </p>
          <ConductivityPractice />
          <K.Trend
            title="Conductivity (mS/cm)"
            axis="Concentration (mol/L)"
            min={0.001}
            max={0.05}
            value={p.c}
            set={['Set concentration', 'c']}
            curves={[
              ['Selected solution', (x) => M.conduct(p, x).k],
              ['NaCl', (x) => M.conduct({ ...p, kind: 0 }, x).k],
            ]}
          />
          <K.Explain title="Connect the model" tex={'I=V\\kappa A/d'}>
            Only a fraction of acetic acid molecules produces mobile ions. Conductivity is a
            property of the solution. Conductance also depends on plate geometry.
          </K.Explain>
        </div>
      ),
    }
  },
})
