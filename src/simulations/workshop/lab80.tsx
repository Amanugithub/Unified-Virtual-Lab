import * as K from './bench'
import * as M from './physics'
export default K.investigation({
  activity: 'ACT-80',
  source: 'Physics 11 §5.4',
  notes:
    'Free expansion from 20 °C. Isotropic materials with constant coefficients. Area and volume are first-order approximations. After contact the model reports missing clearance, not deformation.',
  fields: [
    K.whole('temp', 'Temperature (°C)', 70, -20, 120),
    K.whole('length', 'Rail length (m)', 10, 1, 25),
    K.choice('material', 'Material', ['Steel', 'Aluminium', 'Glass', 'Copper']),
    K.field('clearance', 'Joint at 20 °C (mm)', 10, 0, 40, 0.1),
  ],
  cases: [
    ['Steel rail', {}, 'Check how much of the joint remains open.'],
    ['Aluminium rail', { material: 1 }, 'Check whether the same joint can accommodate aluminium.'],
  ],
  metric: 'Change (mm)',
  predict: 'How does changing from steel to aluminium affect extension?',
  conclude: 'Why is a negative clearance a warning rather than a physical overlap?',
  view(p) {
    const r = M.rail(p),
      stop = 168 + 5 * p.clearance,
      end = Math.min(stop, 168 + 5 * r.change)
    return {
      readings: {
        'Change (mm)': K.fmt(r.change),
        'Clearance (mm)': K.fmt(r.gap),
        'Contact (°C)': K.fmt(r.close),
        'Area change (%)': K.fmt(r.area),
        'Volume change (%)': K.fmt(r.volume),
      },
      challenge: K.task(
        'Close the joint exactly above room temperature.',
        'Use steel and adjust the stop to match the extension.',
        'The free end has just reached the stop.',
        p.temp > 20 && Math.abs(r.gap) < 0.001,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Scene label="Magnified gap between free rail end and stop" height={205}>
            {K.range(9).map((i) => (
              <rect key={i} x={15 + 47 * i} y="47" width="29" height="100" rx="5" fill="#ddc8a6" />
            ))}
            {[62, 110].map((y) => (
              <g key={y}>
                <rect
                  x="12"
                  y={y}
                  width={end - 12}
                  height="18"
                  fill={r.gap < 0 ? K.orange : K.green}
                />
                <rect x={stop} y={y} width={425 - stop} height="18" fill="#52657a" />
              </g>
            ))}
            <path d="M168 16V155" stroke={K.violet} strokeDasharray="4 4" />
            <text x="16" y="28">
              20°C reference
            </text>
            <K.Handle
              label="Joint stop"
              x={stop}
              y={94}
              move={(x) => ({ clearance: (x - 168) / 5 })}
            />
            <K.Rail label="Temp °C" name="temp" value={p.temp} min={-20} max={120} y={177} />
          </K.Scene>
          <p className="bench-note">
            {r.gap < 0 ? 'Contact! Extra space needed' : 'Remaining space'} ·{' '}
            {K.fmt(Math.abs(r.gap))} mm. Drag the stop. End motion is magnified.
          </p>
          <K.Play name="Heating" param="temp" value={p.temp} start={-20} end={120} step={1} />
          <K.Formula tex="\Delta A/A_0\approx2\alpha\Delta T,\quad \Delta V/V_0\approx3\alpha\Delta T" />
          <p>
            Linear coefficient · {K.fmt(r.alpha * 1e6)} millionths per kelvin. The shapes below
            magnify strain 80 times. The dashed outlines show the original dimensions.
          </p>
          <K.Scene label="Plate and sphere expansion" height={156}>
            {[1 + 80 * r.alpha * (p.temp - 20)].map((k) => (
              <g key="shape">
                <rect
                  x={119 - 50 * k}
                  y={65 - 50 * k}
                  width={100 * k}
                  height={100 * k}
                  fill="#8ad6c4"
                />
                <circle r={50 * k} cx={316} cy={65} fill="#b6a9e7" />
                <ellipse rx={50 * k} ry={16 * k} cx="316" cy="65" fill="none" stroke={K.violet} />
                <g fill="none" stroke="#26484d" strokeDasharray="4 3">
                  <rect x="69" y="15" width="100" height="100" />
                  <circle cx="316" cy="65" r="50" />
                </g>
              </g>
            ))}
            <text x="119" y="143" textAnchor="middle">
              Area {K.fmt(r.area)}%
            </text>
            <text x="316" y="143" textAnchor="middle">
              Volume {K.fmt(r.volume)}%
            </text>
          </K.Scene>
          <K.Trend
            title="Clearance (mm)"
            axis="Temperature (°C)"
            min={-20}
            max={120}
            value={p.temp}
            set={['Set temperature', 'temp']}
            curves={[
              ['Selected rail', (x) => M.rail(p, x).gap],
              ['Steel', (x) => M.rail({ ...p, material: 0 }, x).gap],
            ]}
          />
          <K.Explain title="Connect the model" tex={'\\Delta L=\\alpha L_0\\Delta T'}>
            At equal length and temperature rise the ratio of extensions equals the ratio of the
            linear coefficients.
          </K.Explain>
        </div>
      ),
    }
  },
})
