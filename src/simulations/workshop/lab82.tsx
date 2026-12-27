import * as K from './bench'
import * as M from './chemistry'
export default K.investigation({
  activity: 'ACT-82',
  source: 'Chemistry 11 §2.4',
  notes:
    'Illustrative lattice with delocalised electrons. Wire resistance uses approximate room-temperature coefficients. Motion is schematic and shear does not change the wire dimensions.',
  fields: [
    K.whole('temp', 'Wire (°C)', 20, 0, 100),
    K.choice('kind', 'Metal', ['Copper', 'Aluminium', 'Iron']),
    K.whole('length', 'Length (m)', 10, 1, 50),
    K.field('area', 'Cross section (mm²)', 1, 0.1, 3, 0.1),
    K.whole('volts', 'Potential (mV)', 20, -50, 50),
    K.whole('shear', 'Layer slip (%)', 0, -100, 100),
    K.field('phase', 'Motion (%)', 30, 0, 100, 0.1),
  ],
  cases: [
    ['Cool copper', {}, 'Read the resistance and current.'],
    ['Hot copper', { temp: 100 }, 'Compare the current after heating.'],
  ],
  metric: 'Resistance (Ω)',
  predict: 'Heat the copper wire at constant voltage. How does resistance change?',
  conclude: 'What changes when the potential is reversed?',
  view(p) {
    const r = M.metal(p),
      t = p.phase / 100
    return {
      readings: {
        'Resistance (Ω)': K.fmt(r.resistance),
        'Current (mA)': K.fmt(r.current),
        'Resistivity (nΩ m)': K.fmt(10 * r.rho),
        'Slip (%)': K.fmt(p.shear),
      },
      challenge: K.task(
        'Reverse drift while slipping the top layer at least 75%.',
        'Choose a negative potential and drag the top layer.',
        'Mobile charge is shared across the displaced layers.',
        p.volts < 0 && Math.abs(p.shear) >= 75,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Scene label="Positive ion lattice and delocalised electrons" height={210}>
            <rect x="12" y="12" width="416" height="184" fill="#153d4c" rx="20" />
            {K.range(32).map((i) => {
              const a = (1 + p.temp / 30) * Math.sin(35 * t + i)
              return (
                <K.Ball
                  key={i}
                  at={[
                    54 + 47 * (i % 8) + (i < 16 ? p.shear * 0.22 : 0) + a,
                    39 + 43 * Math.floor(i / 8) + a / 2,
                    0,
                  ]}
                  color="#559e9a"
                  label="+"
                  r={15}
                />
              )
            })}
            {K.range(40).map((i) => (
              <circle
                key={i}
                cx={24 + ((i * 83 + 3920 - t * p.volts * 5) % 392)}
                cy={60 + (i % 3) * 43 + 6 * Math.sin(i + 24 * t)}
                r="3.2"
                fill="#f7dbb3"
              />
            ))}
            <K.Handle
              label="Slide lattice"
              x={220 + p.shear * 0.22}
              y={38}
              move={(x) => ({ shear: (x - 220) / 0.22 })}
            />
          </K.Scene>
          <K.Play
            duration={5}
            name="Electron drift"
            param="phase"
            value={p.phase}
            end={100}
            step={0.1}
          />
          <p>
            Drag the upper layer. Pale electrons drift{' '}
            {p.volts > 0 ? 'left' : p.volts < 0 ? 'right' : 'neither way'} against conventional
            current. The cores vibrate about fixed sites.
          </p>
          <K.Actions
            items={[
              ['Reverse leads', { volts: -p.volts }],
              ['No field', { volts: 0 }],
            ]}
          />
          <K.Trend
            title="Resistance (Ω)"
            axis="Temperature (°C)"
            max={100}
            value={p.temp}
            set={['Heat wire', 'temp']}
            curves={[['Wire', (x) => M.metal(p, x).resistance]]}
          />
          <K.Explain title="Connect the model" tex={'R=\\rho L/A,\\quad I=V/R'}>
            Greater vibration increases scattering. Mobile electrons also bind the positive cores
            when a plane slips.
          </K.Explain>
        </div>
      ),
    }
  },
})
