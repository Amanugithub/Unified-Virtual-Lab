import * as K from '../studio/kit'
import * as M from './physics'

function display(p: K.Inputs) {
  const r = M.water(p)

  return {
    scene: (
      <div className="math-view">
        <K.Bars
          ceiling={100}
          items={[
            ['Ice (%)', 100 * r.ice],
            ['Liquid (%)', 100 * r.liquid],
            ['Steam (%)', 100 * r.gas],
          ]}
        />
        <K.Scene label="Water sample by mass, from ice to steam" height={110}>
          <rect x="20" y="12" width="400" height="66" rx="12" fill="#fff" stroke="#9ebfbf" />
          {Array.from({ length: 100 }, (_, i) => {
            const u = (i + 0.5) / 100,
              ice = u < r.ice,
              gas = u >= 1 - r.gas
            const x = 30 + (i % 25) * 15.8,
              y = 24 + Math.floor(i / 25) * 14
            return (
              <circle
                key={i}
                cx={x + (ice ? 0 : Math.sin(i * 12 + p.heat / 90) * (gas ? 4 : 1.8))}
                cy={y + (ice ? 0 : Math.cos(i * 7 + p.heat / 65) * (gas ? 4 : 1.8))}
                r={gas ? 3 : 5}
                fill={ice ? K.green : gas ? K.orange : K.violet}
              />
            )
          })}
          <text x="220" y="99" textAnchor="middle">
            Each dot represents 1% of the mass
          </text>
        </K.Scene>
        <K.Play
          key={p.cool}
          name={p.cool ? 'Cool' : 'Heat'}
          param="heat"
          value={p.heat}
          end={3300}
          step={p.cool ? -10 : 10}
          duration={6000 / p.power}
        />
        <K.Actions
          items={[[p.cool ? 'Switch to heating' : 'Switch to cooling', { cool: 1 - p.cool }]]}
        />
        <p>
          {p.cool ? 'Removing' : 'Adding'} energy at {p.power} W. Playback is accelerated.{' '}
          {r.ice > 0 && r.liquid > 0
            ? p.cool
              ? 'Freezing'
              : 'Melting'
            : r.gas > 0 && r.liquid > 0
              ? p.cool
                ? 'Condensing'
                : 'Boiling'
              : 'Temperature changes within a single phase.'}
        </p>
        <K.Actions
          items={[
            ['Begin melting', { heat: 42 * p.mass }],
            ['Begin boiling', { heat: 796 * p.mass }],
            ['Half steam · 1 kg', { mass: 1, heat: 1924 }],
          ]}
        />
        <K.Trend
          title="Temperature (°C)"
          axis="Energy added (kJ)"
          max={3300}
          value={p.heat}
          curves={[['Water', (x) => M.water(p, x).temp]]}
          set={['Set heat', 'heat']}
        />
        <K.Explain title="How long does a phase change take?" tex="\Delta t=mL/P">
          Melting all the ice takes {K.fmt((334000 * p.mass) / p.power)} seconds. Boiling all the
          water takes {K.fmt((2256000 * p.mass) / p.power)} seconds. A larger sample may need more
          than the available 3300 kJ.
        </K.Explain>
        <K.Explain title="Read a plateau" tex="L_f=334,\quad L_v=2256\ \mathrm{kJ/kg}">
          Energy changes the state during a plateau. Double the heater power and check how long the
          same transfer takes.
        </K.Explain>
      </div>
    ),
    readings: {
      'Temperature (°C)': K.fmt(r.temp),
      'Time from start (s)': K.fmt(p.cool ? ((3300 - p.heat) * 1000) / p.power : r.seconds),
      'Liquid (%)': K.fmt(100 * r.liquid),
      'Steam (%)': K.fmt(100 * r.gas),
    },
    challenge: K.task(
      'Boil away between 40% and 50% of the mass.',
      'Heat 1 kg past 796 kJ, then add part of 2256 kJ.',
      'Liquid water and steam coexist at 100 °C under this pressure.',
      r.gas >= 0.4 && r.gas <= 0.5,
    ),
  }
}
const lab = K.investigation({
  activity: 'ACT-63',
  source: 'Physics 11 §§5.5–5.6 · Latent heat and changes of state',
  notes:
    'Pure water at 1 atm, starting as ice at −20 °C. Constant specific heats. No losses. Phase fractions are by mass. Playback is 550 times real speed in either direction. Heating starts at 0 kJ, cooling at 3300 kJ. Dots count mass shares, not molecular trajectories.',
  fields: [
    K.field('heat', 'Net energy (kJ)', 200, 0, 3300, 0.5),
    K.field('mass', 'Water mass (kg)', 1, 1, 3, 0.25),
    K.field('power', 'Transfer power (W)', 500, 100, 2000, 50),
    K.choice('cool', 'Direction', ['Heating', 'Cooling']),
  ],
  cases: [
    ['Melting ice', {}, 'Check that ice and liquid coexist. Record the temperature.'],
    [
      'Heating water',
      { heat: 565 },
      'Check the liquid fraction and explain why the temperature now rises.',
    ],
  ],
  metric: 'Temperature (°C)',
  predict: 'Does energy transfer always raise the temperature?',
  conclude: 'Explain both plateaus using the state fractions.',
  view: (p) => display(p),
})
export default lab
