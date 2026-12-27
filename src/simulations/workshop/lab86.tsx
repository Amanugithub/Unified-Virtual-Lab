import * as K from './bench'
import * as M from './chemistry'
export default K.investigation({
  activity: 'ACT-86',
  source: 'Chemistry 11 §3.4',
  notes:
    'Antoine saturation pressure fits for pure water and ethanol over 10–78 °C. Equilibrium threshold only. No heating rate, latent heat or superheating. Bubbles are schematic. The independent sealed vessel starts evacuated with excess liquid, an ideal vapour and an illustrative relaxation time of 10 seconds per litre.',
  fields: [
    K.field('volume', 'Sealed volume (L)', 1, 0.5, 3, 0.1),
    K.whole('elapsed', 'Sealed time (s)', 10, 0, 180),
    K.field('temp', 'Liquid (°C)', 50, 10, 78, 0.1),
    K.choice('kind', 'Liquid', ['Water', 'Ethanol']),
    K.field('external', 'Chamber (kPa)', 40, 5, 45, 0.1),
    K.field('phase', 'Bubble progress (%)', 50, 0, 100, 0.1),
  ],
  cases: [
    ['High pressure', {}, 'Compare saturation pressure with 40 kPa.'],
    ['Low pressure', { external: 10 }, 'Look for bubbles at the unchanged temperature.'],
  ],
  metric: 'Boiling point (°C)',
  predict: 'Lower the pressure above the same liquid. What happens to its boiling point?',
  conclude: 'Why does boiling at reduced pressure not require the usual boiling temperature?',
  view(p) {
    const z = M.headspace(p),
      r = M.vapor(p),
      y = 16 + p.external * 1.2
    return {
      readings: {
        'Sealed pressure (kPa)': K.fmt(z.pressure),
        'Vapor (mmol)': K.fmt(z.moles * 1000),
        'Boiling point (°C)': K.fmt(r.boiling),
        'Vapor pressure (kPa)': K.fmt(r.pressure),
        'External (kPa)': K.fmt(p.external),
        Regime: r.boils ? 'Boiling possible' : 'Below boiling',
      },
      challenge: K.task(
        'Make ethanol boil below 40 °C.',
        'Use the lower part of the chamber pressure range.',
        'The liquid boils once its saturation pressure matches or exceeds chamber pressure.',
        p.kind === 1 && p.temp < 40 && r.boils,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Scene label="Pressure piston above a pure liquid" height={218}>
            <rect
              x="45"
              y="12"
              width="218"
              height="185"
              rx="13"
              fill="white"
              stroke="#547b87"
              strokeWidth="4"
            />
            <rect x="48" y="100" width="212" height="94" rx="9" fill="#87caca" />
            {K.range(Math.round(4 + Math.min(35, r.pressure))).map((i) => (
              <circle
                key={i}
                cx={55 + ((i * 53) % 192)}
                cy={y + 19 + (((i * 31) % 100) / 100) * (78 - y)}
                r="2.5"
                fill={K.violet}
              />
            ))}
            {r.boils &&
              K.range(13).map((i) => (
                <circle
                  key={i}
                  cx={61 + ((i * 71) % 184)}
                  cy={183 - ((i * 23 + p.phase) % 83)}
                  r={3 + (i % 5)}
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                />
              ))}
            <rect x="47" y={y} width="214" height="13" rx="4" fill="#314f63" />
            <K.Handle
              label="Pressure piston"
              x={154}
              y={y + 6}
              move={(_, v) => ({ external: (v - 22) / 1.2 })}
            />
            <text x="282" y="64">
              {p.external} kPa
            </text>
            <text x="282" y="134">
              {p.temp} °C
            </text>
            <text x="282" y="162">
              {r.boils ? 'Boiling' : 'Liquid'}
            </text>
          </K.Scene>
          <K.Actions
            items={[
              ['Reach boiling', { temp: Math.ceil(r.boiling * 10) / 10 }],
              ['Reduce pressure', { external: 10 }],
            ]}
          />
          {r.boils && (
            <K.Play
              duration={4}
              name="Bubbles"
              param="phase"
              value={p.phase}
              end={100}
              step={0.1}
            />
          )}
          <K.Trend
            title="Pressure (kPa)"
            axis="Temperature (°C)"
            min={10}
            max={78}
            value={p.temp}
            set={['Heat liquid', 'temp']}
            curves={[
              ['Saturation', (x) => M.vapor(p, x).pressure],
              ['External', () => p.external],
            ]}
          />
          <strong>Separate experiment · sealed flask</strong>
          <p>
            Start with an evacuated space above excess liquid at the same temperature. Chamber
            pressure does not apply here. Double the volume and compare the final amount of vapour.
          </p>
          <K.Meter
            items={[
              ['Evaporation', 1],
              ['Condensation', z.relative],
            ]}
          />
          <p>
            Rates relative to evaporation. At equilibrium both processes continue at the same rate.
          </p>
          <K.Play
            inline
            name="Equilibration"
            param="elapsed"
            value={p.elapsed}
            end={180}
            step={1}
          />
          <K.Trend
            title="Sealed pressure (kPa)"
            axis="Time (s)"
            max={180}
            value={p.elapsed}
            set={['Inspect flask', 'elapsed']}
            curves={[
              ['Vapour', (t) => M.headspace(p, t).pressure],
              ['Saturation', () => r.pressure],
            ]}
          />
          <K.Explain title="Connect the model" tex={'\\log_{10}P_{mmHg}=A-B/(C+T)'}>
            Boiling starts when vapour pressure reaches external pressure. Surface evaporation also
            occurs below the boiling point.
          </K.Explain>
        </div>
      ),
    }
  },
})
