import * as K from '../studio/kit'
import * as M from './maths'
import { read, RulePlot } from './RulePlot'
function display(p: K.Inputs) {
  const r = M.rational(p),
    factor = (v: number) => (v ? '(x' + (v < 0 ? '+' : '-') + Math.abs(v) + ')' : 'x')

  return {
    scene: (
      <div className="math-view">
        <K.Formula
          tex={
            '\\frac{' +
            factor(p.a) +
            factor(p.b) +
            '}{' +
            factor(p.a) +
            factor(p.c) +
            '}\\quad x\\notin\\{' +
            r.excluded.join(',') +
            '\\}'
          }
        />
        <K.Scene label="Move roots of the linear factors" height={154}>
          {['a', 'b', 'c'].map((key, i) => (
            <g key={key}>
              <text x="14" y={31 + i * 49}>
                {['Common', 'Top', 'Bottom'][i]}
              </text>
              <path d={'M110 ' + (26 + i * 49) + 'h300'} stroke="#86aba5" strokeWidth="2" />
              {Array.from({ length: 11 }, (_, j) => (
                <circle key={j} cx={110 + j * 30} cy={26 + i * 49} r="2" fill={K.green} />
              ))}
              <K.Handle
                label={'Root ' + key}
                x={260 + 30 * p[key]}
                y={26 + 49 * i}
                badge={String(p[key])}
                color={[K.green, K.violet, K.orange][i]}
                move={(u) => ({ [key]: (u - 260) / 30 })}
              />
            </g>
          ))}
        </K.Scene>
        <small>
          Drag two roots into alignment. Test the shared input before and after cancelling.
        </small>
        <RulePlot
          at={r.reduced}
          x={p.x}
          holes={r.holes.map((a) => [a, r.reduced(a)])}
          pole={p.b === p.c ? undefined : p.c}
        />
        <K.Actions
          items={[
            ['Test common root', { x: p.a }],
            ['Test denominator root', { x: p.c }],
          ]}
        />
        <K.Explain
          title="1 · Cancel the shared factor"
          tex={'\\frac{' + factor(p.b) + '}{' + factor(p.c) + '}'}
        >
          The cancelled factor must be nonzero. Keep both original exclusions.
        </K.Explain>
        <K.Explain
          title="2 · Inspect the remaining denominator"
          tex={p.b === p.c ? 'y=1' : 'x=' + p.c}
        >
          {p.b === p.c
            ? 'The remaining factors cancel too. Open circles still mark forbidden inputs.'
            : 'A zero remains in the denominator with nonzero numerator, producing a pole.'}
        </K.Explain>
      </div>
    ),
    readings: {
      'Excluded inputs': String(r.excluded.length),
      'Forbidden values': r.excluded.join(', '),
      Original: read(r.original(p.x)),
      Extension: read(r.reduced(p.x)),
      Holes: r.holes.join(', ') || 'None',
      Pole: p.b === p.c ? 'None' : String(p.c),
    },
    challenge: K.task(
      'Merge the two excluded inputs into a single pole.',
      'Set the common root equal to the remaining denominator root only.',
      'One copy of the denominator factor survives cancellation.',
      p.a === p.c && p.b !== p.c,
    ),
  }
}
const lab = K.investigation({
  activity: 'ACT-72',
  source: 'Mathematics 11 §§2.1–2.3 · Cancellation and domain',
  notes:
    'Real inputs, two monic linear factors above and below. The extended rule fills only removable holes. Dashed vertical lines indicate poles.',
  fields: [
    K.whole('a', 'Common root', -2, -5, 5),
    K.whole('b', 'Numerator root', 1, -5, 5),
    K.whole('c', 'Denominator root', 3, -5, 5),
    K.field('x', 'Input', 0, -6, 6, 0.1),
  ],
  cases: [
    ['Single hole', {}, 'Test which original exclusion is a hole. Record the starting exclusions.'],
    [
      'Double cancellation',
      { b: 3 },
      'Check the two open circles. Why are inputs excluded even though the extension is constant?',
    ],
  ],
  metric: 'Excluded inputs',
  predict: 'Does cancellation restore every input?',
  conclude: 'Explain the difference between the original rule and its extension.',
  view: (p) => display(p),
})
export default lab
