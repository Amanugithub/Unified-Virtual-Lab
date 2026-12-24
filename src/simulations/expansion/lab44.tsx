import { ControlHelp } from '../../framework/ControlHelp'
import { type Inputs, type EditorProps, type Definition } from '../../framework/contracts'
import { parseFunction, sampleFunction } from '../functions/expression'
import { frame } from '../../framework/viewport'
import { Plane } from '../../framework/Plane'
import { investigation, field, choice, Actions, Scene, Formula, fmt, task } from './tools'
const rules = [
  ['2x+1', 'x^2'],
  ['x+3', 'x-3'],
  ['x^2', 'sqrt(x)'],
  ['1/x', 'x+1'],
  ['x^3', 'x-2'],
]
const modes = [
  'g after f',
  'f after g',
  'Inverse of a line',
  'Sum',
  'Difference',
  'Product',
  'Quotient',
]
function Editor({ value, change, error }: EditorProps) {
  if (!value)
    return (
      <div className="presets">
        <button onClick={() => change(JSON.stringify(rules[0]))}>Write two functions</button>
      </div>
    )
  const texts: string[] = JSON.parse(value)
  return (
    <div className="lab-task">
      {['f(x)', 'g(x)'].map((label, i) => (
        <div key={i}>
          <ControlHelp
            label={label}
            text="Enter a rule in x. The chosen operation determines whether its output is passed to the other rule or combined with it."
          />
          <label>
            {label}{' '}
            <input
              maxLength={100}
              value={texts[i]}
              onChange={(e) =>
                change(JSON.stringify(texts.map((s, j) => (j === i ? e.target.value : s))))
              }
            />
          </label>
        </div>
      ))}
      <p>
        {error ||
          'Use x, parentheses, powers, sqrt, abs and trigonometric functions in radians. Choose the operation under Parameters.'}
      </p>
      <div className="presets">
        <button onClick={() => change('')}>Return to examples</button>
      </div>
    </div>
  )
}
import { combine } from './maths'
const read = (v: number) => (Number.isFinite(v) ? fmt(v) : 'Not defined')
function display(p: Inputs, custom?: string[]): ReturnType<Definition['view']> {
  const pair = custom ?? rules[p.pair]
  const mode = p.mode
  const inverse = mode === 2
  const a = inverse ? p.slope : 1,
    b = p.offset
  const f = parseFunction(inverse ? a + '*x+(' + b + ')' : pair[0])
  const g = parseFunction(inverse && a ? '(x-(' + b + '))/(' + a + ')' : pair[1])
  const result = (x: number) => (inverse ? (a ? g.at(x) : NaN) : combine(f.at, g.at, x, mode))
  const x = p.x,
    out = result(x)
  const curves = inverse ? [f.at, (t: number) => t, result] : [f.at, g.at, result]
  const values = curves
    .map((rule) => rule(x))
    .filter((n) => Number.isFinite(n) && Math.abs(n) <= 100000)
  const steps = inverse
    ? [x, out, Number.isFinite(out) ? f.at(out) : NaN]
    : [x, mode === 1 ? g.at(x) : f.at(x), out]
  return {
    challenge: task(
      'Undo a nonconstant linear rule.',
      'Choose the inverse mode.',
      'The inverse subtracts the intercept and divides by the slope.',
      inverse && !!a,
    ),
    scene: (
      <div className="math-view">
        <Formula tex={'f(x)=' + f.tex} />
        {(!inverse || !!a) && (
          <Formula tex={(inverse ? '\\quad f^{-1}(x)=' : '\\quad g(x)=') + g.tex} />
        )}
        {inverse && (
          <p>
            {a
              ? 'The reflection across y = x exchanges inputs and outputs. This mode uses slope and intercept only.'
              : 'A constant function has no inverse on the real line.'}
          </p>
        )}
        {mode <= 2 && (
          <Scene label="Input, intermediate value and output" height={110}>
            {steps.map((v, i) => (
              <g key={i} transform={'translate(' + (72 + i * 148) + ' 56)'}>
                <rect
                  x="-64"
                  y="-38"
                  width="128"
                  height="76"
                  rx="14"
                  fill={i === 1 ? '#624797' : '#1a6b64'}
                />
                <text y="-9" className="light" textAnchor="middle">
                  {
                    (inverse
                      ? ['Input', 'Inverse', 'Check']
                      : ['Input', mode === 1 ? 'g(x)' : 'f(x)', 'Output'])[i]
                  }
                </text>
                <text className="light" textAnchor="middle" y="20">
                  {read(v)}
                </text>
                {i < 2 && (
                  <path d="M65 0H82L76 -5M82 0L76 5" stroke="#185a55" strokeWidth="2" fill="none" />
                )}
              </g>
            ))}
          </Scene>
        )}
        <Actions
          items={[
            ['Apply f first', { mode: 0 }],
            ['Apply g first', { mode: 1 }],
            ['Reflect a line', { mode: 2 }],
          ]}
        />
        <Plane
          label={modes[mode]}
          xRange={frame([x], 12)}
          yRange={frame(values, 16)}
          independent={!inverse}
          trace={(u) =>
            curves
              .map((rule) => [u, rule(u)] as [number, number])
              .filter(([, v]) => Number.isFinite(v))
          }
          keys={[
            ['f', '#7654ac'],
            [inverse ? 'y = x' : 'g', '#c56828', 'dash'],
            ['Result', '#086e5a'],
          ]}
          inspect={(x) => 'Result ' + read(result(x))}
          apply={['Set input', (x) => ({ x })]}
        >
          {(grid) => (
            <>
              {curves.map((rule, i) =>
                sampleFunction(rule, grid.left, grid.right, grid.bottom, grid.top).map(
                  (line, j) => (
                    <polyline
                      key={i + '-' + j}
                      stroke={['#7654ac', '#c56828', '#086e5a'][i]}
                      points={line.map(grid.point).join(' ')}
                      strokeWidth={i === 2 ? 3 : 1.8}
                      fill="none"
                      strokeDasharray={i === 1 ? '5 4' : undefined}
                    />
                  ),
                ),
              )}
              {Number.isFinite(out) && out <= grid.top && out >= grid.bottom && (
                <circle cx={grid.x(x)} cy={grid.y(out)} r="6" fill="#b64f14" />
              )}
            </>
          )}
        </Plane>
        <p>
          {mode < 2
            ? 'An inner result must belong to the outer domain. Try reversing the order at a negative input.'
            : inverse
              ? 'Check by substituting the inverse output back into the original line.'
              : 'Both rules must be defined. Division also requires a nonzero denominator.'}
        </p>
      </div>
    ),
    readings: {
      Output: read(out),
      'f(x)': read(f.at(x)),
      [inverse ? 'Check' : 'g(x)']: read(inverse ? steps[2] : g.at(x)),
    },
    extraCells: { Rules: inverse ? 'Linear inverse' : pair.join(' · ') },
  }
}
const lab = investigation({
  activity: 'ACT-44',
  source: 'Mathematics 11 §§1.4–1.6 · composition, inverse and operations',
  notes:
    'Real inputs. Undefined values and divisions by zero have no output. Curves use finite samples that may miss narrow holes. Inverse mode uses the editable affine rule alone.',
  fields: [
    field('x', 'Input x', 1, -10, 10, 0.1),
    choice('mode', 'Operation', modes),
    choice('pair', 'Rule pair', [
      'Line and square',
      'Opposite shifts',
      'Square and root',
      'Reciprocal and shift',
      'Cube and shift',
    ]),
    field('slope', 'Inverse · slope', 2, -5, 5, 0.1),
    field('offset', 'Inverse · intercept', 1, -5, 5, 0.1),
  ],
  cases: [
    ['First f then g', {}, 'Square the result of doubling and adding one.'],
    ['First g then f', { mode: 1 }, 'Reverse the order and compare.'],
  ],
  metric: 'Output',
  predict: 'When will exchanging two functions preserve the result?',
  conclude: 'Explain why the square root undoes squaring only with a domain restriction.',
  view: (p) => display(p),
})
const custom: Definition['custom'] = {
  Editor,
  replaces: ['pair'],
  showEquations: true,
  validate(value) {
    try {
      for (const text of JSON.parse(value)) parseFunction(text)
    } catch (e) {
      return (e as Error).message
    }
  },
  view: (p, s) => display(p, JSON.parse(s)),
}
export default { ...lab, custom }
