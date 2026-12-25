import * as K from '../studio/kit'
import * as M from './physics'

function display(p: K.Inputs) {
  const r = M.ramp(p),
    a = p.angle * M.rad,
    L = Math.min(370, 165 / Math.sin(a)),
    w = L * Math.cos(a),
    h = L * Math.sin(a),
    left = 220 - w / 2,
    t = p.travel / 100

  return {
    scene: (
      <div className="math-view">
        <K.Scene label="Sliding block and energy transfer">
          <defs>
            <linearGradient id="slope" x2="0" y2="1">
              <stop stopColor="#79bead" />
              <stop offset="1" stopColor="#d0ebe3" />
            </linearGradient>
          </defs>
          <ellipse cx="220" cy="208" rx={w / 2 + 9} ry="5" fill="#18473620" />
          <path d={'M' + left + ' ' + (207 - h) + 'v' + h + 'h' + w + 'Z'} fill="url(#slope)" />
          <g transform={'translate(' + left + ' ' + (207 - h) + ') rotate(' + p.angle + ')'}>
            <path d={'M0 0H' + L} stroke={K.green} strokeWidth="4" />
            <path d={'M0 0H' + L * t} stroke={K.orange} strokeWidth="5" opacity={p.mu / 0.35} />
            <g transform={'translate(' + L * t + ' 0)'}>
              <ellipse rx="22" ry="4" fill="#10283b3d" />
              <rect x="-17" y="-29" width="34" height="27" rx="5" fill={K.violet} />
              <path
                d="M-13 -25H13M-12 -21L11 -7M-12 -7L11 -21"
                stroke="#d7ccff"
                strokeWidth="2.3"
                opacity=".65"
              />
            </g>
          </g>
          <K.Handle
            label="Slide block"
            x={left + w * t}
            y={207 - h + h * t}
            move={(x, y) => ({ travel: (100 * ((x - left) * w + (y - 207 + h) * h)) / L ** 2 })}
          />
          <text x="20" y="228">
            Speed · {K.fmt(r.speed)} m/s
          </text>
        </K.Scene>
        <K.Play
          timing="ramp"
          duration={2 * r.descentTime}
          name="Slide"
          param="travel"
          value={p.travel}
          end={100}
          step={1}
        />
        <K.Trend
          title="Energy (J)"
          axis="Travel (%)"
          max={100}
          value={p.travel}
          curves={[
            ['Kinetic', (x) => M.ramp(p, x).kinetic],
            ['Potential', (x) => M.ramp(p, x).potential],
            ['Heat', (x) => M.ramp(p, x).heat],
          ]}
          set={['Move block', 'travel']}
        />
        <K.Explain title="Follow the energy" tex="Q=\mu mg s\cos\theta">
          Multiply friction by distance travelled. Subtract the heat from the lost potential energy
          to find kinetic energy.
        </K.Explain>
      </div>
    ),
    readings: {
      'Heat (J)': K.fmt(r.heat),
      'Kinetic (J)': K.fmt(r.kinetic),
      'Potential (J)': K.fmt(r.potential),
      'Total (J)': K.fmt(r.total),
      'Speed (m/s)': K.fmt(r.speed),
      'Time (s)': K.fmt(r.descentTime * Math.sqrt(t)),
    },
    challenge: K.task(
      'At the foot convert at least 40% of the initial energy to heat.',
      'Try a 30° incline and more friction.',
      'Friction works over the entire slope. The fraction lost falls on steeper slopes.',
      p.travel === 100 && r.heat >= 0.4 * r.total,
    ),
  }
}
const lab = K.investigation({
  activity: 'ACT-61',
  source: 'Physics 11 §4.4 · Energy transfers on a ramp',
  notes:
    'Starts from rest. Constant sliding friction and gravity of 9.81 m/s². Playback shows constant acceleration at half speed. The travel control measures distance.',
  fields: [
    K.field('mass', 'Mass (kg)', 2, 1, 10, 0.5),
    K.field('length', 'Slope length (m)', 5, 2, 10, 0.5),
    K.whole('angle', 'Incline (°)', 30, 20, 60),
    K.field('mu', 'Friction coefficient', 0, 0, 0.35, 0.01),
    { ...K.field('travel', 'Distance travelled (%)', 50, 0, 100, 1), sceneStep: 0.01 },
  ],
  cases: [
    [
      'Smooth slope',
      {},
      'At halfway, compare kinetic and potential energy. Record the heat reading.',
    ],
    [
      'Rough slope',
      { mu: 0.25 },
      'Keep mass and height unchanged. How much less kinetic energy does the block have?',
    ],
  ],
  metric: 'Heat (J)',
  predict: 'What happens to the lost mechanical energy?',
  conclude: 'Compare the sum of kinetic, potential and thermal energy at the same position.',
  view: (p) => display(p),
})
export default lab
