import * as K from '../studio/kit'
import * as M from './physics'

function display(p: K.Inputs) {
  const r = M.balance(p),
    a = p.tilt * M.rad,
    h = p.height + 0.35,
    s = 115 / Math.max(Math.hypot(r.half, h, 0.6), Math.abs(r.hit))

  return {
    scene: (
      <div className="math-view">
        <K.Rotate label="Rotate loaded box and tilted base">
          {(project) => {
            const point = (x: number, y: number, z = 0) =>
              project([
                s * (x * Math.cos(a) + y * Math.sin(a)),
                s * (y * Math.cos(a) - x * Math.sin(a)),
                z * s,
              ])
            const face = (y: number) =>
              [-1, 1, 1, -1].map((sign, i) => point(sign * r.half, y, i < 2 ? -0.6 : 0.6))
            const base = face(0),
              top = face(h),
              c = point(r.x, p.height),
              foot = point(r.hit, 0)
            return (
              <>
                {[base, top].map((f, i) => (
                  <polygon
                    key={i}
                    points={f.map((v) => v.slice(0, 2).join(',')).join(' ')}
                    fill={K.green}
                    fillOpacity={i ? 0.08 : 0.55}
                    stroke={K.green}
                  />
                ))}
                {base.map(([x, y], i) => (
                  <line key={i} x1={x} y1={y} x2={top[i][0]} y2={top[i][1]} stroke={K.green} />
                ))}
                <line
                  x1={c[0]}
                  y1={c[1]}
                  x2={foot[0]}
                  y2={foot[1]}
                  stroke={K.orange}
                  strokeWidth="3"
                  strokeDasharray="6 3"
                />
                <K.Ball at={c} color={K.violet} r={10} />
                <K.Ball at={foot} color={K.orange} r={6} />
              </>
            )
          }}
        </K.Rotate>
        <p>
          {r.state} · Purple marks the centre. The orange line follows gravity to the base plane.
        </p>
        <K.Scene label="Load position in box coordinates before tilting" height={172}>
          <rect
            x={220 - 75 * r.half}
            y="14"
            width={150 * r.half}
            height={134}
            fill="#c6e3de"
            rx="6"
            stroke={K.green}
          />
          <path d="M220 14V148" stroke={K.green} strokeDasharray="4 4" />
          <path
            d={'M' + (220 - 75 * r.half) + ' 148h' + 150 * r.half}
            stroke={K.green}
            strokeWidth="5"
          />
          <K.Handle
            label="Move load"
            color={K.violet}
            x={220 + 75 * r.x}
            y={148 - 42 * p.height}
            move={(x, y) => ({ offset: ((x - 220) * 100) / (75 * r.half), height: (148 - y) / 42 })}
          />
          <text x="220" y="167" textAnchor="middle">
            Drag the load · untilted box, schematic scale
          </text>
        </K.Scene>
        <K.Actions
          items={[
            ['Just below tipping', { tilt: Math.min(75, Math.ceil(r.critical) - 1) }],
            ['Raise the load', { height: 3 }],
          ]}
        />
        <K.Trend
          title="Support margin (m)"
          axis="Tilt (°)"
          max={75}
          value={p.tilt}
          curves={[['Edge minus intercept', (tilt) => r.half - M.balance({ ...p, tilt }).hit]]}
          set={['Tilt platform', 'tilt']}
        />
      </div>
    ),
    readings: {
      'Critical tilt (°)': K.fmt(r.critical),
      'Margin (m)': K.fmt(r.half - r.hit),
      State: r.state,
    },
    challenge: K.task(
      'Tip a load at a tilt of 30° or less.',
      'Raise the centre or move it downhill.',
      'Once weight acts beyond the base, the downhill edge becomes a pivot.',
      p.tilt <= 30 && r.hit > r.half + 1e-8,
    ),
  }
}
const lab = K.investigation({
  activity: 'ACT-64',
  source: 'Physics 12 §1.1 · Figure 1.1 · Centre of mass and support',
  notes:
    'Static cross-slope balance with sufficient friction to prevent sliding. The wireframe shows the proposed orientation even after stability is lost.',
  fields: [
    K.field('width', 'Base width (m)', 2, 1, 4, 0.1),
    K.field('height', 'Centre height (m)', 1, 0.3, 3, 0.1),
    K.field('offset', 'Load offset (%)', 0, -80, 80, 5),
    K.whole('tilt', 'Platform tilt (°)', 25, 0, 75),
  ],
  cases: [
    ['Low load', {}, 'Locate the orange point within the base and record the critical angle.'],
    [
      'High load',
      { height: 3 },
      'Rotate the box to see where the weight line lands. Which edge is the pivot?',
    ],
  ],
  metric: 'Critical tilt (°)',
  predict: 'Will moving a load upward make tipping easier?',
  conclude: 'Locate the weight line at the threshold and explain how a wider base helps.',
  view: (p) => display(p),
})
export default lab
