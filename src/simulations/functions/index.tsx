import { TrialSet } from '../TrialSet'
import { Handle } from '../../framework/Handle'
import { customFunction } from './CustomFunction'
import { Formula } from '../../framework/Math'
import { type Definition, fmt } from '../../framework/contracts'
import { frame } from '../../framework/viewport'
import { Plane } from '../../framework/Plane'
import { choice, fixed, target, whole } from '../math'
import { probe, graph } from './model'
const names = ['Absolute value', 'Floor', 'Reciprocal', 'Removable hole']
const jump = { family: 1, h: 0, k: 0, x: -1.2 }
const examples = [
  { family: 0, h: 2, k: 1, x: 2 },
  jump,
  { family: 2, h: 2, k: 0, x: 2 },
  { family: 3, h: 1, k: 0, x: 1 },
]
const trials = [1, 3, 2].flatMap((i) =>
  [-1, 1].map((sign) => {
    const p = examples[i]
    return {
      label: names[i] + (sign < 0 ? ' left' : ' right'),
      values: { ...p, x: (i === 1 ? -1 : p.h) + 0.2 * sign },
    }
  }),
)
export default {
  id: 'SIM-M-01',
  activity: 'ACT-05',
  custom: customFunction,
  version: '1',
  source: 'Mathematics 11 §§1.3, 2.3',
  notes:
    'Presets use whole-unit shifts. A custom rule uses x directly. Probe x continuously using the number box. Fit restores the automatic view. A hollow point excludes that value. The removable example simplifies to u + 2 + k only where u ≠ 0.',
  fields: [
    choice('family', 'Family', names),
    whole('h', 'Horizontal shift h', 2, -3, 3),
    whole('k', 'Vertical shift k', 1, -3, 3),
    {
      key: 'x',
      label: 'Probe x',
      initial: 2,
      min: -6,
      max: 6,
      step: 0.1,
      reject: (n) =>
        Math.abs(n * 1e6 - Math.round(n * 1e6)) > 1e-8 || (n !== 0 && Math.abs(n) < 1e-6)
          ? 'Use at most six decimal places.'
          : undefined,
    },
  ],
  presets: [
    ...examples.map((p, i) => fixed(names[i], p)),
    ...trials.map((t) => fixed(t.label, t.values)),
  ],
  view(p) {
    const { x, h, k, family } = p

    const y = probe(p)
    const domain = family < 2 ? 'All real x' : 'x ≠ ' + h
    const rule = ['|u| + k', '⌊u⌋ + k', '1/u + k', '((u + 1)² − 1)/u + k'][family]
    const reading = y === null ? 'Undefined (' + (family === 2 ? 'pole' : 'hole') + ')' : fmt(y)
    return {
      challenge: {
        goal: 'Place a removable hole at a negative input and probe it.',
        hint: 'Align the sample line with the horizontal shift.',
        why: 'The simplified line still excludes the original input.',
        met: family === 3 && h < 0 && y === null,
      },
      scene: (
        <div className="math-view">
          <strong>
            <Formula
              tex={
                'f(x)=' +
                [
                  String.raw`|u|+k`,
                  String.raw`\lfloor u\rfloor+k`,
                  String.raw`\frac1u+k`,
                  String.raw`\frac{(u+1)^2-1}{u}+k`,
                ][family]
              }
            />
          </strong>
          <p>
            <Formula tex={'u=x-(' + h + '),\\quad k=' + k} />
          </p>
          <Plane
            xRange={[-7, 7]}
            yRange={frame([-6, 6, ...(y !== null && Math.abs(y) < 100 ? [y] : [])])}
            vertical={false}
            trace={(n) => [[n, probe({ ...p, x: n }) ?? NaN]]}
            keys={[
              ['Function', '#125c50'],
              ['Probe', '#b84914', 'dash'],
              ...(family === 2
                ? [['Asymptotes', '#6a55af', 'dash'] as [string, string, string]]
                : []),
            ]}
            inspect={(u) => {
              const value = probe({ ...p, x: u })
              return 'x = ' + u + ' · f(x) = ' + (value === null ? 'Undefined' : fmt(value))
            }}
            label={names[family] + ', x = ' + x + ', f(x) = ' + reading}
          >
            {(grid) => {
              const { segments, open, closed } = graph(p, grid.left, grid.right)
              return (
                <>
                  {family === 2 && (
                    <path
                      stroke="#6a55af"
                      strokeDasharray="6 4"
                      d={`M${grid.x(h)} 0V${grid.height} M0 ${grid.y(k)}H${grid.width}`}
                    />
                  )}
                  {segments.map((s, i) => (
                    <polyline
                      key={i}
                      points={s.map(grid.point).join(' ')}
                      stroke="#125c50"
                      strokeWidth="2.6"
                      fill="none"
                    />
                  ))}
                  {[open, closed].map((list, i) =>
                    list.map(([a, b]) => (
                      <circle
                        key={a}
                        cx={grid.x(a)}
                        cy={grid.y(b)}
                        r="4"
                        stroke="#125c50"
                        strokeWidth="2"
                        fill={i ? '#125c50' : 'white'}
                      />
                    )),
                  )}
                  <path
                    stroke="#b84914"
                    strokeDasharray="3 4"
                    d={'M' + grid.x(x) + ' 0V' + grid.height}
                  />
                  {y !== null && y >= grid.bottom && y <= grid.top && (
                    <circle
                      cx={grid.x(x)}
                      cy={grid.y(y)}
                      r="6"
                      fill="#cb5116"
                      stroke="white"
                      strokeWidth="1.5"
                    />
                  )}
                  <Handle
                    x={grid.x(h)}
                    y={grid.y(k)}
                    label="Shift"
                    color="#6150b7"
                    move={(u, v) => ({
                      h: (u - grid.x(0)) / grid.scale,
                      k: (grid.y(0) - v) / grid.scale,
                    })}
                  />
                  <Handle
                    x={grid.x(x)}
                    y={grid.y(grid.bottom) - 16}
                    label="Probe"
                    move={(u) => ({ x: (u - grid.x(0)) / grid.scale })}
                  />
                </>
              )
            }}
          </Plane>
          <small>Drag purple to shift the function or orange to sample it.</small>
          <p>
            {
              [
                <>
                  The vertex is at <Formula tex={'(' + h + ',' + k + ')'} />.
                </>,
                'Solid left ends belong to each step. Hollow right ends are excluded.',
                <>
                  Dashed asymptotes at <Formula tex={'x=' + h} /> and <Formula tex={'y=' + k} />.
                </>,
                <>
                  Open circle at <Formula tex={'(' + h + ',' + (2 + k) + ')'} />.
                </>,
              ][family]
            }{' '}
            {y !== null && Math.abs(y) >= 100
              ? 'Large probe values may fall outside the fitted view.'
              : ''}
          </p>
          <TrialSet
            title="Probe either side of the shift"
            question="Compare the function at the horizontal shift and one tenth to either side. Look for a jump, a hole or a pole."
            trials={[-0.1, 0, 0.1].map((d) => ['Probe ' + fmt(p.h + d), { x: p.h + d }])}
            read={(values) => {
              const r = probe({ ...p, ...values })
              return r === null ? 'Undefined' : fmt(r)
            }}
          />
        </div>
      ),
      readings: { x: String(x), 'f(x)': reading, Domain: domain },
      extraCells: { Rule: rule },
    }
  },
  guide: {
    title: 'What happens at a break?',
    predict: 'Which graphs approach one finite value from both sides?',
    steps: [
      'Record Floor left and Floor right around −1. Test −1 itself.',
      'Record Removable hole left and right. Select Removable hole to check x = 1.',
      'Record Reciprocal left and right. Move closer to 2 from each side.',
    ],
    conclude: 'How do the nearby values distinguish a jump, a missing point and a pole?',
    targets: trials.map((t) => target(t.label, t.values, 'f(x)')),
  },
} satisfies Definition
