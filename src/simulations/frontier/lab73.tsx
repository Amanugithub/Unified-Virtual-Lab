import * as K from '../studio/kit'
import * as M from './maths'

import { texNumber } from '../../framework/Math'
import { read, RulePlot } from './RulePlot'
import { parseFunction } from '../functions/expression'
import { PairEditor } from '../functions/PairEditor'
import type { EditorProps } from '../../framework/contracts'
const examples = [
  ['x^2', 'x+1'],
  ['sin(x)', 'x^2'],
  ['exp(x)', '2x'],
]
function Editor(props: EditorProps) {
  return <PairEditor {...props} initial={examples[props.inputs.pair]} />
}

function display(p: K.Inputs, custom?: string[]) {
  const pair = custom ?? examples[p.pair],
    r = M.differentiate(p, pair),
    chain = p.rule === 2
  const [a, b, da, db] = [r.a, r.b, r.da, r.db].map((v) => '(' + texNumber(K.fmt(v)) + ')')
  const substitution = Number.isFinite(r.slope)
    ? [
        da + b + '+' + a + db,
        '\\frac{' + da + b + '-' + a + db + '}{' + b + '^2}',
        da + db,
        da + '+' + db,
        da + '-' + db,
      ][p.rule] +
      '\\approx ' +
      texNumber(K.fmt(r.slope))
    : null

  return {
    scene: (
      <div className="math-view">
        <div className="presets">
          <K.Formula tex={'f(x)=' + r.f.tex} />
          <K.Formula tex={'g(x)=' + r.g.tex} />
          <K.Formula tex={'F(x)=' + ['fg', 'f/g', 'f(g(x))', 'f+g', 'f-g'][p.rule]} />
        </div>
        <RulePlot at={r.at} x={p.x} slope={r.slope} />
        <K.Explain
          title="1 · Evaluate the components"
          tex={chain ? 'u=g(x),\\quad F=f(u)' : 'u=f(x),\\quad v=g(x)'}
        >
          Second function gives {read(r.b)}. First function at {chain ? read(r.b) : p.x} gives{' '}
          {read(r.a)}.
        </K.Explain>
        <K.Explain
          title="2 · Combine derivatives"
          tex={
            "F'=" + ["f'g+fg'", "\\frac{f'g-fg'}{g^2}", "f'(g(x))g'(x)", "f'+g'", "f'-g'"][p.rule]
          }
        >
          First derivative factor {read(r.da)}. Second derivative factor {read(r.db)}. Result{' '}
          {read(r.slope)}.
          {substitution ? (
            <K.Formula tex={substitution} />
          ) : (
            ' Check the domain and denominator before combining derivatives.'
          )}
        </K.Explain>
        <K.Explain title="3 · Check locally" tex="\frac{F(x+h)-F(x-h)}{2h}">
          Reduce the check step. A symmetric estimate alone cannot establish differentiability at a
          corner.
        </K.Explain>
      </div>
    ),
    readings: {
      Slope: read(r.slope),
      Value: read(r.at(p.x)),
      'Symmetric check': read(r.check),
      'Absolute difference': read(Math.abs(r.check - r.slope)),
    },
    challenge: K.task(
      'Find the quotient slope at 2 for the square and shift example.',
      'Divide the square by x plus one.',
      'The quotient rule gives eight ninths.',
      !custom && p.pair === 0 && p.rule === 1 && p.x === 2,
    ),
    extraCells: { Rules: pair.join(' · ') },
  }
}
const lab = K.investigation({
  activity: 'ACT-73',
  source: 'Mathematics 12 §2.1 · Product, quotient and chain rules',
  notes:
    'Analytic rules on real inputs, radians. Symmetric differences are a check only. The parser may leave boundary derivatives unresolved. Graph sampling can miss narrow gaps.',
  fields: [
    K.field('x', 'Evaluation point', 1, -5, 5, 0.1),
    K.choice('rule', 'Combination', ['Product', 'Quotient', 'Composition', 'Sum', 'Difference']),
    K.choice('pair', 'Example', ['Square and shift', 'Sine and square', 'Exponential and line']),
    K.field('h', 'Check step', 0.1, 0.001, 0.5, 0.001),
  ],
  cases: [
    [
      'Product rule',
      {},
      'Evaluate both factors and use the product rule to predict the displayed slope.',
    ],
    [
      'Chain rule',
      { rule: 2 },
      'Apply the shift first. Compare the outer derivative with the one in the product.',
    ],
  ],
  metric: 'Slope',
  predict: 'Which derivative must be evaluated at the inner output?',
  conclude: 'Compare the slope with the numerical check as the step shrinks.',
  view: (p) => display(p),
})
export default {
  ...lab,
  custom: {
    Editor,
    replaces: ['pair'],
    showEquations: true,
    validate(value: string) {
      try {
        const pair = JSON.parse(value)
        if (!Array.isArray(pair) || pair.length !== 2) throw Error('Enter two rules.')
        pair.forEach((s) => parseFunction(s))
      } catch (e) {
        return (e as Error).message
      }
    },
    view: (p: K.Inputs, value: string) => display(p, JSON.parse(value)),
  },
}
