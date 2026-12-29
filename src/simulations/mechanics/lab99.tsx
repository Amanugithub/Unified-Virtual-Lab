import * as K from '../workshop/instruments'
import { column } from './models'
export default K.investigation({
  activity: 'ACT-99',
  source: 'Physics 12 §3.1 · Figure 3.9 and Tables 3.1–3.2',
  notes:
    'Ideal undisturbed layers of fixed density. Brine and fresh water would gradually mix. The 8 cm block has negligible effect on liquid levels. We show the first supported depth from above, including for neutral buoyancy. Gravity is 9.81 m/s².',
  fields: [
    K.whole('oil', 'Oil depth (cm)', 16, 0, 24),
    K.whole('water', 'Water depth (cm)', 16, 16, 24),
    K.whole('brine', 'Brine depth (cm)', 16, 0, 24),
    K.whole('density', 'Block density (kg/m³)', 900, 400, 1500),
    K.whole('probe', 'Probe depth (%)', 50, 0, 100),
  ],
  cases: [
    ['Upper boundary', {}, 'Which two liquids support the block?'],
    ['Lower boundary', { density: 1100 }, 'Find the new depth of its bottom edge.'],
  ],
  metric: 'Block bottom (cm)',
  predict: 'Can a block sink through water and still float above the floor?',
  conclude: 'How do the slopes of the pressure graph reveal the denser layer?',
  view(p) {
    const r = column(p),
      s = 178 / r.total,
      depth = (r.total * p.probe) / 100,
      y = 60 + s * depth
    const status = r.grounded
      ? 'On floor'
      : r.submerged < 99.999
        ? 'At surface'
        : r.layers.some((l) => l.density === p.density && l.h >= 8)
          ? 'Neutral in layer'
          : 'At interface'
    return {
      readings: {
        'Block bottom (cm)': K.fmt(r.bottom),
        'Relative density': K.fmt(p.density / 1000),
        Support: status,
        'Probe depth (cm)': K.fmt(depth),
        'Gauge pressure (kPa)': K.fmt(r.pressure(depth)),
      },
      challenge: K.task(
        'Balance the block halfway across the water and brine boundary.',
        'Try the mean of the two densities and leave at least 4 cm of brine.',
        'Equal displaced volumes give equal weight to each density in the average.',
        !r.grounded && p.brine >= 4 && Math.abs(r.bottom - p.oil - p.water - 4) < 0.001,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Scene
            label="Liquid column with floating block and draggable pressure gauge"
            height={302}
          >
            <path
              d="M30 22V238H236V22"
              fill="none"
              stroke="#658996"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            {r.layers.map((l, i) => {
              const top = 60 + s * r.layers.slice(0, i).reduce((a, b) => a + b.h, 0)
              return (
                <g key={l.name}>
                  <rect x="33" y={top} width="200" height={l.h * s} fill={l.color} opacity=".65" />
                  <path d={'M33 ' + top + 'h200'} stroke={l.color} strokeWidth="2" />
                  <circle cx="260" cy={35 + 25 * i} r="6" fill={l.color} />
                  <K.Text x={344} y={40 + 25 * i}>
                    {l.name} · {l.density}
                  </K.Text>
                </g>
              )
            })}
            <rect
              x="69"
              y={60 + s * (r.bottom - 8)}
              width="56"
              height={8 * s}
              rx="4"
              fill="#183c50"
              stroke="#a5f9d1"
              strokeWidth="2"
            />
            <path d={'M199 ' + y + 'H250V149H272'} stroke={K.violet} strokeWidth="2" fill="none" />
            <K.Handle
              x={199}
              y={y}
              label="Pressure probe"
              move={(_, v) => ({ probe: (100 * (v - 60)) / 178 })}
            />
            <K.Text x={344} y={141}>
              {K.fmt(depth)} cm
            </K.Text>
            <K.Text x={344} y={167}>
              {K.fmt(r.pressure(depth))} kPa
            </K.Text>
            <K.Text x={344} y={218}>
              {status}
            </K.Text>
            <K.Rail name="density" value={p.density} label="kg/m³" min={400} max={1500} y={271} />
          </K.Scene>
          <K.Actions
            items={[
              ['Water only', { oil: 0, brine: 0 }],
              ['Add oil', { oil: 16 }],
              ['Add brine', { brine: 16 }],
              ['Probe floor', { probe: 100 }],
            ]}
          />
          <K.Note>
            Layer labels give density in kg/m³. Drag the probe down through the column. The pressure
            increases continuously even when the density jumps.
          </K.Note>
          <K.Trend
            title="Gauge pressure (kPa)"
            axis="Depth from surface (%)"
            max={100}
            value={p.probe}
            set={['Move probe', 'probe']}
            curves={[
              ['Layered column', (x) => r.pressure((x * r.total) / 100)],
              ['Water alone', (x) => (9.81 * x * r.total) / 10000],
            ]}
          />
        </div>
      ),
    }
  },
})
