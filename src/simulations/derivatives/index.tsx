import { TrialSet } from '../TrialSet'
import { Formula, texNumber } from '../../framework/Math'
import { type Definition, fmt, type Inputs, type EditorProps } from '../../framework/contracts'
import { customFunction } from '../functions/CustomFunction'
import { curves, measure } from './model'
import { Graph } from './Graph'
import { SquareFunction } from 'lucide-react'
import './derivatives.css'

function Editor(props: EditorProps) {
  return (
    <details className="slope-custom" open={!!props.value || undefined}>
      <summary>
        <SquareFunction size={17} /> Enter your own function
      </summary>
      <customFunction.Editor {...props} />
    </details>
  )
}
function view(p: Inputs, source?: string): ReturnType<Definition['view']> {
  const m = measure(p, source)
  const { a, b, h, ya, yb, secant, tangent, normal, issue, corner } = m
  const text = (n: number) => (Number.isFinite(n) ? fmt(n) : 'Undefined')
  const coord = (x: number, y: number) => '(' + text(x) + ', ' + text(y) + ')'
  const num = (n: number) => texNumber(fmt(n))
  const hasTangent = Number.isFinite(tangent)
  const subtract = (name: string, n: number) =>
    name + (n === 0 ? '' : (n < 0 ? '+' : '-') + num(Math.abs(n)))
  const equation = (slope: number) =>
    subtract('y', ya) + '=' + num(slope) + String.raw`\left(${subtract('x', a)}\right)`

  return {
    challenge: {
      goal: 'Find a sharp corner on the absolute value graph.',
      hint: 'Compare the slopes on the two sides of zero.',
      why: 'The one-sided slopes disagree here.',
      met: corner,
    },
    scene: (
      <div className="slope-view">
        <Graph key={source === undefined ? 'preset' + p.curve : 'custom' + source} m={m} />
        <div className="slope-values">
          <div>
            <span>Rise</span>
            <b>{issue ? '—' : fmt(yb - ya)}</b>
          </div>
          <div>
            <span>Run</span>
            <b>{fmt(h)}</b>
          </div>
          <div>
            <span>Slope gap</span>
            <b>{hasTangent && !issue ? fmt(Math.abs(secant - tangent)) : '—'}</b>
          </div>
        </div>
        {!issue && (
          <div className="slope-equation">
            <Formula
              tex={String.raw`m_{AB}=\frac{\Delta y}{\Delta x}=\frac{${num(yb - ya)}}{${num(h)}}\approx ${num(secant)}`}
            />
          </div>
        )}
        <p>
          {corner
            ? 'The left slope is −1 and the right slope is +1. There is no unique tangent at the corner.'
            : !hasTangent
              ? 'No finite tangent slope could be determined at A. Check for a domain boundary, a corner or a jump.'
              : issue
                ? 'Choose two defined points to measure the secant.'
                : tangent === secant
                  ? 'The slopes match at this step. Try a different step and check again.'
                  : 'Halve the step to bring B closer to A. Compare the slopes, then reverse the step.'}
        </p>
        {!issue && (
          <details className="slope-lines">
            <summary>Line equations through A</summary>
            <div>
              <span>Secant</span>
              <Formula tex={equation(secant)} />
            </div>
            {hasTangent && (
              <>
                <div>
                  <span>Tangent</span>
                  <Formula tex={equation(tangent)} />
                </div>
                <div>
                  <span>Normal</span>
                  <Formula
                    tex={
                      normal === 'Vertical'
                        ? 'x=' + num(a)
                        : Number.isFinite(normal)
                          ? equation(normal)
                          : subtract('x', a) + '=' + num(-tangent) + '(' + subtract('y', ya) + ')'
                    }
                  />
                </div>
              </>
            )}
            <small>Coefficients shown to six significant figures.</small>
          </details>
        )}
        <TrialSet
          title="Compare one-sided slopes"
          question="Keep the fixed point. Do smaller positive and negative steps approach the same slope?"
          trials={[-0.1, -0.001, 0.001, 0.1].map((h) => ['Step ' + h, { h }])}
          read={(values) => text(measure({ ...p, ...values }, source).secant)}
        />
      </div>
    ),
    readings: {
      'Fixed point': coord(a, ya),
      'Moving point': coord(b, yb),
      'Secant slope': issue ? 'Undefined' : fmt(secant),
      'Tangent slope': text(tangent),
      'Normal slope':
        normal === 'Vertical'
          ? normal
          : !hasTangent
            ? 'Undefined'
            : Number.isFinite(normal)
              ? fmt(normal)
              : '−1 / (' + fmt(tangent) + ')',
    },
    extraCells: source ? { Function: 'Custom', Rule: source } : { Rule: curves[p.curve][1] },
    recordIssue: issue,
  }
}
const def: Definition = {
  id: 'SIM-M12-06',
  activity: 'ACT-02',
  version: '2',
  source: 'Mathematics 12 · Unit 2 · Activities 2.3, 2.6 and 2.14',
  notes:
    'Both axes are unitless. The secant slope is [f(a + h) − f(a)] / h. For x² the tangent slope is 2a. For |x| the one-sided slopes disagree at zero. A horizontal tangent has a vertical normal. Custom rules use differentiation by the chain rule. Unsupported derivatives, including some compositions at corners, have no displayed slope. Trig uses radians. Sampling may miss narrow features or isolated holes.',
  fields: [
    {
      key: 'curve',
      label: 'Function',
      min: 0,
      max: curves.length - 1,
      step: 1,
      initial: 0,
      options: curves.map(([label]) => label),
    },
    {
      key: 'a',
      label: 'Fixed point a',
      initial: 1,
      min: -10,
      max: 10,
      step: 0.1,
      sceneStep: 0.0001,
    },
    {
      key: 'h',
      label: 'Signed step h',
      initial: 0.5,
      min: -10,
      max: 10,
      sceneStep: 0.0001,
      step: 0.01,
      reject: (n) =>
        Math.abs(n) < 0.0001 ? 'Use a nonzero step with magnitude at least 0.0001.' : undefined,
    },
  ],
  presets: [
    { label: 'From left', apply: () => ({ curve: 0, a: 1, h: -0.1 }) },
    { label: 'From right', apply: () => ({ curve: 0, a: 1, h: 0.1 }) },

    { label: 'Corner', apply: () => ({ curve: 1, a: 0, h: -0.5 }) },
    { label: 'Vertical normal', apply: () => ({ curve: 0, a: 0, h: 1 }) },
  ],
  custom: {
    Editor,
    validate: customFunction.validate,
    replaces: ['curve'],
    showEquations: true,
    view,
  },
  view: (p) => view(p),
  guide: {
    title: 'Approach from both sides',
    predict: 'Will the secant slopes approach the same value from each side of x = 1?',
    steps: [
      'Use From left. Record the secant for x² at a = 1 with h = −0.1.',
      'Use From right and record h = 0.1. Try smaller steps on both sides.',
      'Choose Corner, then Reverse step. Compare the two slopes at zero.',
    ],
    conclude: 'Why does x² have a tangent at zero while |x| does not?',
    targets: [-0.1, 0.1].map((h) => ({
      label: 'x² at 1, h = ' + h,
      accepts: ({ inputs: p }) => p.curve === 0 && p.a === 1 && p.h === h,
      summary: (row) => 'slope ' + row.cells['Secant slope'],
    })),
  },
}
export default def
