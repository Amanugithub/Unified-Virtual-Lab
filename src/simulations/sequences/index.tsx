import { TrialSet } from '../TrialSet'
import { Chart, type Point } from '../../framework/Chart'
import { texNumber, Formula } from '../../framework/Math'
import { fmt, type Definition } from '../../framework/contracts'
import { fixed, target, choice, whole } from '../math'
import { sequence } from './model'
const base = { kind: 0, first: 2, step: 3, n: 6 }
const salary = { kind: 0, first: 5200, step: 320, n: 10 }
const geo = { kind: 1, first: 2, step: 0.5, n: 10 }
const alternating = { ...geo, step: -0.5 }
export default {
  id: 'SIM-M12-01',
  activity: 'ACT-18',
  version: '1',
  source: 'Mathematics 12 Unit 1 · Activities 1.1, 1.3 and 1.8',
  notes:
    'Counting starts at one. The step is a difference for arithmetic terms and a ratio for geometric terms. The salary example uses birr per month. Only geometric infinite sums are assessed. A finite graph alone cannot prove convergence.',
  fields: [
    choice('kind', 'Pattern', ['Arithmetic', 'Geometric']),
    { key: 'first', label: 'First term', initial: 2, min: -100, max: 6000, step: 1 },
    { key: 'step', label: 'Difference or ratio', initial: 3, min: -5, max: 400, step: 0.1 },
    whole('n', 'Number of terms', 6, 1, 20),
  ],
  presets: [
    fixed('Six terms', base),
    fixed('Monthly salary', salary),
    fixed('Halving', geo),
    fixed('Alternating', alternating),
  ],
  view(p) {
    const { terms, term, sum, limit } = sequence(p)
    const points = (key: 'value' | 'sum') => terms.map((t) => [t.index, t[key]] as Point)
    const values = terms.flatMap((t) => [t.value, t.sum])
    const y: Point = [Math.min(0, ...values), Math.max(0, ...values)]
    if (y[0] === y[1]) y[1] = 1
    return {
      challenge: {
        goal: 'Find an alternating geometric series with a positive finite limit.',
        hint: 'Try a positive first term and a negative ratio with magnitude below one.',
        why: 'The partial sums oscillate with decreasing jumps.',
        met: p.kind === 1 && p.step < 0 && limit !== null && limit > 0,
      },
      scene: (
        <div className="math-view">
          <strong>
            {p.kind ? 'Geometric' : 'Arithmetic'} ·{' '}
            <Formula tex={p.kind ? 'r=' + texNumber(fmt(p.step)) : 'd=' + texNumber(fmt(p.step))} />
          </strong>
          <Chart
            marker={[p.n, term]}
            apply={['Stop at term', (x) => ({ n: x })]}
            title="Term and accumulated total"
            xLabel="Index"
            tall
            discrete
            x={[1, 20]}
            y={y}
            lines={[
              { name: 'Term', points: points('value'), dots: true },
              {
                name: 'Partial sum',
                points: points('sum'),
                dots: true,
                color: '#6450ac',
                dash: '5 4',
              },
            ]}
          />
          <p>
            {terms
              .slice(0, 6)
              .map((t) => fmt(t.value))
              .join(', ')}
            {p.n > 6 ? ' …' : ''}
          </p>
          {p.kind === 1 && (
            <p>
              {p.first === 0 ? (
                'Every term is zero.'
              ) : limit === null ? (
                <>
                  <Formula tex="|r|\ge 1" /> · The series diverges.
                </>
              ) : (
                <Formula tex="|r|<1,\quad S_\infty=\frac{a_1}{1-r}" />
              )}
            </p>
          )}
          <TrialSet
            title="Explore convergence boundaries"
            question="Keep the first term and number of terms. What happens to the partial sums when the ratio reaches either boundary?"
            trials={[-1, -0.9, 0.9, 1].map((step) => ['Ratio ' + step, { kind: 1, step }])}
            read={(values) => {
              const r = sequence({ ...p, ...values })
              return fmt(r.sum) + (r.limit === null ? ' · divergent' : ' · limit ' + fmt(r.limit))
            }}
          />
        </div>
      ),
      readings: {
        'Last term': fmt(term),
        'Partial sum': fmt(sum),
        'Infinite sum': !p.kind ? 'Geometric only' : limit === null ? 'Diverges' : fmt(limit),
      },
    }
  },
  guide: {
    title: 'How do the partial sums approach a limit?',
    predict: 'What changes if each successive term switches sign?',
    steps: [
      'Select Halving and record the partial sum and limit.',
      'Select Alternating and record again. Compare both plots.',
      'Change the ratio to 1 and try more terms.',
    ],
    conclude: 'How does the sign of the ratio affect the approach to the limit?',
    targets: [
      target('Halving', geo, 'Partial sum'),
      target('Alternating', alternating, 'Partial sum'),
    ],
  },
} satisfies Definition
