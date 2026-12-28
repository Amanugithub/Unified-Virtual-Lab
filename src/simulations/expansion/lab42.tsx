import {
  investigation,
  choice,
  field,
  whole,
  Actions,
  Handle,
  Scene,
  Play,
  fmt,
  task,
  Formula,
} from './tools'
import { Plane } from '../../framework/Plane'
import { wave, rad } from './maths'
export default investigation({
  activity: 'ACT-42',
  source: 'Mathematics extension · circular motion and transformed trigonometric functions',
  notes:
    'Inputs in degrees. The wheel shows the transformed angle before scaling and vertical translation. The graph has a finite viewing range. Tangent branches break at odd multiples of 90 degrees.',
  fields: [
    whole('angle', 'Input angle (degrees)', 0, -360, 360),
    choice('fn', 'Trigonometric rule', ['Sine', 'Cosine', 'Tangent']),
    field('amp', 'Vertical multiplier', 1, -3, 3, 0.1),
    whole('freq', 'Frequency multiplier', 1, 1, 5),
    whole('shift', 'Horizontal shift (degrees)', 0, -180, 180),
    field('lift', 'Vertical shift', 0, -3, 3, 0.1),
  ],
  cases: [
    ['One cycle', {}, 'Record the sine period.'],
    ['Double frequency', { freq: 2 }, 'Compare the number of peaks in 360 degrees.'],
  ],
  metric: 'Period (°)',
  predict: 'What does doubling the frequency do to the period?',
  conclude: 'How do a horizontal shift and a vertical shift change the wheel and the graph?',
  view(p) {
    const w = wave(p),
      x = 130 + w.c * 87,
      y = 110 - w.s * 87
    const read = (x: number) => {
      const v = wave(p, x).value
      return v === null ? 'Not defined' : fmt(Math.abs(v) < 1e-10 ? 0 : v)
    }
    return {
      challenge: task(
        'Make a sine wave with a 120° period.',
        'Use three cycles per turn.',
        'Dividing 360 by the frequency gives 120.',
        p.fn === 0 && p.amp !== 0 && p.freq === 3,
      ),
      scene: (
        <div className="math-view">
          <Formula
            tex={
              'y=' +
              p.amp +
              '\\' +
              ['sin', 'cos', 'tan'][p.fn] +
              '(' +
              p.freq +
              '(x-(' +
              p.shift +
              '))) + (' +
              p.lift +
              ')'
            }
          />
          <Scene label="Unit circle and signed sine and cosine projections" height={222}>
            <circle
              cx="130"
              cy="110"
              r="87"
              fill="var(--surface)"
              stroke="#87a699"
              strokeWidth="2"
            />
            <path d="M20 110H240 M130 7V213" stroke="#758e8c" />
            <path
              d={'M130 110L' + x + ' ' + y}
              stroke="var(--night-muted, #314455)"
              strokeWidth="3"
            />
            <path d={'M130 110H' + x} stroke="#684cad" strokeWidth="5" />
            <path d={'M' + x + ' 110V' + y} stroke="#177463" strokeWidth="5" />
            <Handle
              label="Unit radius"
              x={x}
              y={y}
              move={(a, b) => {
                const angle = Math.atan2(110 - b, a - 130) / rad
                return {
                  angle:
                    p.shift + (angle + 360 * Math.round((w.theta / rad - angle) / 360)) / p.freq,
                }
              }}
            />
            <text x="248" y="71">
              Phase {fmt(w.theta / rad)}°
            </text>
            <text x="248" y="109">
              cos · {fmt(+w.c.toFixed(9))}
            </text>
            <text x="248" y="147">
              sin · {fmt(+w.s.toFixed(9))}
            </text>
          </Scene>
          <Play name="wave" value={p.angle} param="angle" start={-360} end={360} step={3} />
          <Actions
            items={[
              ['Quarter turn', { angle: 90 }],
              ['Reflect vertically', { amp: -p.amp }],
              ['Shift right 90°', { shift: 90 }],
              ['Tangent pole', { angle: 90, fn: 2, freq: 1, shift: 0 }],
            ]}
          />
          <Plane
            independent
            label="Periodic function"
            keys={
              p.fn === 2
                ? [
                    ['Tangent', '#126e5c'],
                    ['Undefined', '#b24f28', 'dash'],
                  ]
                : [[['Sine', 'Cosine'][p.fn], '#126e5c']]
            }
            xLabel="Input (degrees)"
            yLabel="Value"
            xRange={[-370, 370]}
            yRange={
              p.fn === 2
                ? [p.lift - 6, p.lift + 6]
                : [
                    p.lift - Math.max(1, Math.abs(p.amp)) * 1.4,
                    p.lift + Math.max(1, Math.abs(p.amp)) * 1.4,
                  ]
            }
            inspect={(x) => read(x)}
            trace={(x) => {
              const y = wave(p, x).value
              return y === null ? [] : [[x, y]]
            }}
            apply={['Set angle', (angle) => ({ angle })]}
          >
            {(g) => {
              let d = '',
                last = 0,
                pen = false
              for (let i = 0; i <= 1200; i++) {
                const x = g.left + ((g.right - g.left) * i) / 1200,
                  b = wave(p, x),
                  v = b.value
                if (v === null || Math.abs(v) > 1e5) {
                  pen = false
                  continue
                }
                const branch = Math.floor((b.theta + Math.PI / 2) / Math.PI)
                d += (pen && (p.fn !== 2 || last === branch) ? 'L' : 'M') + g.point([x, v])
                last = branch
                pen = true
              }
              const poles: number[] = []
              const base = p.shift + w.period / 2
              if (p.fn === 2 && g.right - g.left < 100 * w.period)
                for (
                  let k = Math.ceil((g.left - base) / w.period);
                  k <= (g.right - base) / w.period;
                  k++
                )
                  poles.push(base + k * w.period)
              return (
                <>
                  {poles.map((z) => (
                    <path
                      key={z}
                      d={'M' + g.x(z) + ' 0V' + g.height}
                      stroke="#b24f28"
                      strokeDasharray="5 5"
                    />
                  ))}
                  <path d={d} fill="none" stroke="#126e5c" strokeWidth="2.5" />
                  {w.value !== null && (
                    <circle cx={g.x(p.angle)} cy={g.y(w.value)} r="6" fill="#be4e16" />
                  )}
                </>
              )
            }}
          </Plane>
        </div>
      ),
      readings: {
        Value: read(p.angle),
        'Period (°)': p.amp || p.fn === 2 ? fmt(w.period) : 'Constant',
        'Phase (rad)': fmt(w.theta),
        Amplitude: p.fn === 2 ? 'No finite amplitude' : fmt(Math.abs(p.amp)),
      },
    }
  },
})
