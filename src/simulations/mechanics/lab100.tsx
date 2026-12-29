import * as K from '../workshop/instruments'
import { vessel, rad } from './models'
export default K.investigation({
  activity: 'ACT-100',
  source: 'Physics 12 §3.5 · Pressure vessels, pp. 107–111',
  notes:
    'Conceptual model only. Ideal gas at constant volume with ambient pressure 100 kPa. Each temperature selects a point on a fresh heating run from 300 K. The ideal valve caps pressure and the disc opens permanently for the rest of that run. No real equipment ratings or failure dynamics.',
  fields: [
    K.choice('device', 'Pressure protection', ['Sealed', 'Relief valve', 'Rupture disc']),
    K.whole('start', 'Starting gauge pressure (kPa)', 50, 10, 80),
    K.whole('limit', 'Reference threshold (kPa)', 125, 100, 200),
    K.whole('temp', 'Gas temperature (K)', 400, 300, 600),
  ],
  cases: [
    ['Closed vessel', {}, 'Record gauge pressure at 400 K.'],
    ['Valve open', { device: 1, temp: 550 }, 'Compare the pressure to the sealed trace.'],
  ],
  metric: 'Gauge pressure (kPa)',
  predict: 'Will doubling temperature double the gauge reading?',
  conclude: 'How does the pressure after the threshold differ between the valve and the disc?',
  view(p) {
    const r = vessel(p),
      angle = (q: number) => (-210 + (240 * q) / 270) * rad
    const state = !p.device
      ? 'Sealed'
      : !r.activated
        ? 'Closed'
        : p.device === 1
          ? 'Venting'
          : 'Disc open'
    return {
      readings: {
        'Gauge pressure (kPa)': K.fmt(r.gauge),
        'Absolute pressure (kPa)': K.fmt(r.gauge + 100),
        'Gas released (%)': K.fmt(r.lost),
        Outlet: state,
      },
      challenge: K.task(
        'Hold the pressure at 125 kPa while releasing at least 15% of the gas.',
        'Choose the valve and raise the temperature beyond its opening point.',
        'A valve releases gas to keep the pressure from rising further.',
        p.device === 1 && r.gauge === 125 && r.lost >= 15,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Play
            name="heating"
            param="temp"
            start={300}
            end={600}
            value={p.temp}
            step={1}
            duration={10}
          />
          <K.Scene height={270} label="Heated vessel, gas particles and pressure dial">
            <rect
              x="32"
              y="50"
              width="156"
              height="146"
              rx="40"
              fill="#184259"
              stroke="#769ba4"
              strokeWidth="7"
            />
            <rect
              x="36"
              y="54"
              width="148"
              height="138"
              rx="36"
              fill="#ff9050"
              opacity={(p.temp - 300) / 510}
            />
            {K.range(Math.round(42 * (1 - r.lost / 100))).map((i) => (
              <circle
                key={i}
                cx={57 + ((i * 43) % 108) + 7 * Math.sin(p.temp * 0.08 + i)}
                cy={77 + ((i * 31) % 94) + 7 * Math.cos(p.temp * 0.12 + i)}
                r="3.6"
                fill="#afffea"
              />
            ))}
            <path d="M110 52V27H158M188 113H246" stroke="#668e9e" fill="none" strokeWidth="10" />
            <rect
              x="125"
              y={r.activated ? 7 : 17}
              width="14"
              height="20"
              rx="4"
              fill={r.activated ? K.orange : K.green}
            />
            {r.activated && <K.Arrow x={162} y={27} u={207} v={27} color={K.orange} />}
            <g transform="translate(326 111)">
              <circle r="83" stroke="#668e9e" strokeWidth="5" fill="#18394d" />
              {K.range(10).map((i) => (
                <path
                  key={i}
                  d="M62 0H73"
                  stroke="#bddfdc"
                  strokeWidth="3"
                  transform={'rotate(' + (-210 + (240 * i) / 9) + ')'}
                />
              ))}
              <path
                d="M53 0H78"
                stroke="#ffae65"
                strokeWidth="5"
                transform={'rotate(' + angle(p.limit) / rad + ')'}
              />
              <K.Arrow
                x={0}
                y={0}
                u={59 * Math.cos(angle(r.gauge))}
                v={59 * Math.sin(angle(r.gauge))}
                color="#88ffd5"
              />
              <circle r="6" fill="#caffef" />
              <text textAnchor="middle" className="light" y="49">
                {K.fmt(r.gauge)} kPa
              </text>
            </g>
            <K.Text x={110} y={221}>
              {state}
            </K.Text>
            <K.Rail name="temp" label="Heat K" value={p.temp} min={300} max={600} y={245} />
          </K.Scene>
          <K.Pick name="device" items={['Seal', 'Fit valve', 'Fit disc']} />
          <K.Note>
            The orange tick marks the threshold.{' '}
            {p.device
              ? 'The device ' +
                (r.activated ? 'opened' : 'would open') +
                ' at ' +
                K.fmt(r.trigger) +
                ' K.'
              : 'Use absolute pressure when comparing gas pressure with temperature.'}
          </K.Note>
          <K.Trend
            title="Gauge pressure (kPa)"
            axis="Temperature (K)"
            min={300}
            max={600}
            value={p.temp}
            set={['Inspect heating', 'temp']}
            curves={[
              ['Selected vessel', (x) => vessel(p, x).gauge],
              ['Sealed reference', (x) => vessel(p, x).sealed],
              ['Threshold', () => p.limit],
            ]}
          />
        </div>
      ),
    }
  },
})
