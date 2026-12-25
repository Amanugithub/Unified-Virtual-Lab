import * as K from '../studio/kit'
import * as M from './maths'

function display(p: K.Inputs) {
  const r = M.tank(p),
    s = Math.min(170 / p.height, 160 / p.radius),
    w = s * p.radius,
    b = p.shape ? 0 : w

  return {
    scene: (
      <div className="math-view">
        <K.Scene label="Water cross section with adjustable level">
          <defs>
            <linearGradient id="tank-water" x2=".25" y2="1">
              <stop stopColor="#8edddf" />
              <stop offset=".6" stopColor="#45a9bc" />
              <stop offset="1" stopColor="#277492" />
            </linearGradient>
          </defs>
          <g transform="translate(220 209)">
            <ellipse cy="5" rx={w + 17} ry="5" fill="#0d4f5522" />
            <ellipse cy={-p.height * s} rx={w} ry={w * 0.1} stroke="#57938f" fill="#d6edea" />
            <polygon
              points={[-b, 0, b, 0, s * r.r, -s * r.h, -s * r.r, -s * r.h].join(' ')}
              fill="url(#tank-water)"
            />
            <path
              d={'M' + -w * 0.78 + ' ' + -p.height * s + 'L' + -b * 0.78 + ' 0'}
              stroke="white"
              strokeWidth="5"
              opacity=".47"
            />
            <polyline
              points={[-w, -p.height * s, -b, 0, b, 0, w, -p.height * s].join(' ')}
              stroke={K.green}
              strokeWidth="4"
              fill="none"
            />
            <ellipse
              cy={-s * r.h}
              rx={s * r.r}
              ry={s * r.r * 0.1}
              fill="#9cdeea"
              stroke={K.green}
            />
          </g>
          <K.Handle
            label="Water level"
            x={220}
            y={209 - s * r.h}
            move={(_, y) => ({ depth: (100 * (209 - y)) / (s * p.height) })}
          />
        </K.Scene>
        <K.Play
          timing={p.shape ? 'cone' : 'linear'}
          duration={Math.max(2, Math.min(12, (M.tank(p, 100).time - M.tank(p, 10).time) / 2))}
          name="Fill"
          param="depth"
          value={p.depth}
          start={10}
          end={100}
          step={1}
        />
        <K.Trend
          title="Rise (cm/s)"
          axis="Fill height (%)"
          min={10}
          max={100}
          value={p.depth}
          curves={[
            ['Selected tank', (d) => M.tank(p, d).rise],
            ['Cylinder', () => p.flow / p.radius ** 2],
          ]}
          set={['Set level', 'depth']}
        />
        <K.Explain
          title="Differentiate volume"
          tex={p.shape ? 'V=\\pi R^2 h^3/(3H^2)' : 'V=\\pi R^2h'}
        >
          The derivative of volume with respect to depth is the current surface area. Divide inflow
          by that area.
        </K.Explain>
      </div>
    ),
    readings: {
      'Rise (cm/s)': K.fmt(r.rise),
      'Time (s)': K.fmt(r.time),
      'Volume (cm³)': K.fmt(r.volume),
      'Surface (cm²)': K.fmt(r.area),
    },
    challenge: K.task(
      'Make the cone level rise at least 16 times as fast as in the matching cylinder.',
      'Try a quarter of the full height.',
      'At one quarter of the rim radius the area is one sixteenth as large.',
      !!p.shape && p.depth <= 25,
    ),
  }
}
const lab = K.investigation({
  activity: 'ACT-74',
  source: 'Mathematics 12 §2.2 · Changing dimensions',
  notes:
    'Constant inflow, no leaks. Cone radius scales linearly with depth. The rate at full depth is the limiting rate before overflow. Playback adds equal volumes per second, rescaled to 2–12 seconds.',
  fields: [
    { ...K.field('depth', 'Fill height (%)', 50, 10, 100, 1), sceneStep: 0.01 },
    K.field('radius', 'Rim radius (cm)', 5, 2, 10, 0.5),
    K.whole('height', 'Tank height (cm)', 20, 10, 50),
    K.whole('flow', 'Inflow (π cm³/s)', 25, 1, 50),
    K.choice('shape', 'Vessel', ['Cylinder', 'Cone']),
  ],
  cases: [
    ['Cylinder', {}, 'Record the surface area and rise rate at half height.'],
    [
      'Cone',
      { shape: 1 },
      'Find the new surface radius. Explain how the same flow produces a different rise rate.',
    ],
  ],
  metric: 'Rise (cm/s)',
  predict: 'Which tank fills faster at the same depth?',
  conclude: 'Use the cross-sectional area to explain the changing rate.',
  view: (p) => display(p),
})
export default lab
