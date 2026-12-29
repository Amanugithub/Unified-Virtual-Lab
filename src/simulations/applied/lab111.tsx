import * as K from '../workshop/instruments'
import { bands, paint, lamps, household } from './models'
export default K.investigation({
  activity: 'ACT-111',
  source: 'Physics 11 §6.7 · Activities 6.13–6.14 and 6.20',
  notes:
    'Two independent benches. Each lamp provides an illustrative 800 lumens at fixed wattage. Billing uses a fictional flat price over 30 days. The four-band resistor is a separate component identification exercise.',
  fields: [
    K.choice(
      'lamp',
      'Lamp type',
      lamps.map((l) => l[0]),
    ),
    K.whole('hours', 'Daily hours', 5, 0, 24),
    K.whole('count', 'Lamp count', 4, 1, 12),
    K.field('price', 'Price (birr/kWh)', 2, 0, 10, 0.1),
    K.choice('first', 'First band', bands.slice(1)),
    K.choice('second', 'Second band', bands),
    K.choice('power', 'Multiplier band', bands.slice(0, 6)),
    K.choice('ring', 'Tolerance band', ['Gold ±5%', 'Silver ±10%']),
  ],
  cases: [
    ['Four LEDs', {}, 'Record monthly energy and luminous efficacy.'],
    ['Filament lamps', { lamp: 2 }, 'Keep the light output and hours fixed.'],
  ],
  metric: 'Monthly energy (kWh)',
  predict: 'How much energy can you save at the same light output?',
  conclude:
    'What determines running cost? Which bands on a resistor give its two significant digits?',
  view(p) {
    const r = household(p)
    return {
      readings: {
        'Monthly energy (kWh)': K.fmt(r.energy),
        'Cost (birr)': K.fmt(r.cost),
        'Efficacy (lm/W)': K.fmt(r.efficacy),
        'Light output (lm)': String(800 * p.count),
        'Resistance (Ω)': String(r.ohms),
        'Tolerance range (Ω)': r.low.toFixed(1) + ' – ' + r.high.toFixed(1),
      },
      challenge: K.task(
        'Decode a 4700 Ω resistor with 5% tolerance.',
        'Select yellow, violet, red and gold in that order.',
        'The first two bands give 47 and red multiplies by 100.',
        r.ohms === 4700 && !p.ring,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Scene label="Lamp bank with adjustable usage and four-band resistor" height={301}>
            <rect x="6" y="6" width="428" height="119" rx="15" fill="#193347" />
            {K.range(p.count).map((i) => (
              <g
                key={i}
                transform={
                  'translate(' + (30 + 40 * (i % 6)) + ' ' + (33 + 55 * Math.floor(i / 6)) + ')'
                }
              >
                <circle r="20" fill="#ffd98a" opacity={p.hours ? 0.18 : 0} />
                <circle r="12" fill={p.hours ? '#ffe5a5' : '#6e8795'} />
                <path d="M-6 11H6M-5 16H5" stroke="#bfcfdd" strokeWidth="4" />
              </g>
            ))}
            <text x="331" y="45" textAnchor="middle" className="light">
              {r.watts * p.count} W
            </text>
            <text x="331" y="78" textAnchor="middle" className="light">
              {K.fmt(r.energy)} kWh
            </text>
            <K.Rail name="hours" label="Hours" value={p.hours} min={0} max={24} y={151} />
            <path d="M30 219H410" stroke="#8399a7" strokeWidth="8" />
            <rect x="96" y="192" width="248" height="54" rx="20" fill="#e6c599" stroke="#ad8551" />
            {[
              paint[p.first + 1],
              paint[p.second],
              paint[p.power],
              p.ring ? '#c5cbd2' : '#bf8e16',
            ].map((color, i) => (
              <rect
                key={i}
                x={[128, 171, 214, 296][i]}
                y="192"
                width="16"
                height="54"
                fill={color}
              />
            ))}
            <K.Text x={220} y={278}>
              {10 * (p.first + 1) + p.second} × {10 ** p.power} = {r.ohms} Ω · ±{p.ring ? 10 : 5}%
            </K.Text>
          </K.Scene>
          <K.Pick name="lamp" items={lamps.map((l) => l[0])} />
          <K.Note>
            Compare the three lamps at 800 lumens each. The resistor below them is a separate
            exercise. Change its bands in Parameters, or try these examples.
          </K.Note>
          <K.Actions
            items={[
              ['Red · red · brown', { first: 1, second: 2, power: 1 }],
              ['Brown · black · orange', { first: 0, second: 0, power: 3 }],
              ['Swap tolerance', { ring: 1 - p.ring }],
            ]}
          />
          <K.Trend
            title="30-day cost (birr)"
            axis="Hours per day"
            max={24}
            discrete
            value={p.hours}
            set={['Set usage', 'hours']}
            curves={[p.lamp, ...[0, 1, 2].filter((i) => i !== p.lamp)].map((lamp) => [
              lamps[lamp][0],
              (h) => household({ ...p, lamp }, h).cost,
            ])}
          />
        </div>
      ),
    }
  },
})
