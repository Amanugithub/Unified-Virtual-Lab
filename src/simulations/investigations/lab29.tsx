import { TrialSet } from '../TrialSet'
import { fmt } from '../../framework/contracts'
import { Formula } from '../../framework/Math'
import { Chart } from '../../framework/Chart'
import { choice } from '../math'
import { ionisation } from './chemistry'
import { field, investigation, Actions } from './shared'
export default investigation({
  activity: 'ACT-29',
  source: 'Chemistry 12 §1.2.2 · Tables 1.2–1.3 and the five percent rule',
  notes:
    'One weak monoprotic acid or weak base at 25 °C with a user-selected constant. Ignore water autoionisation and activity effects. The positive quadratic root is compared with the square-root approximation. The rule checks the fraction ionised, not the relative error.',
  fields: [
    choice('base', 'Species', ['Weak acid', 'Weak base']),
    field('c', 'Concentration (mol/L)', 0.1, 0.001, 1, 0.00001),
    { ...field('k', 'Ionisation constant', 0.000018, 1e-7, 0.01, 0.01), log: true },
  ],
  cases: [
    ['Concentrated acid', {}, 'Record the percentage ionised and compare both ion concentrations.'],
    ['Diluted acid', { c: 0.001 }, 'Record again. Then try the base at the same concentration.'],
  ],
  metric: 'Ionised (%)',
  predict: 'Which way does the fraction ionised move as water is added?',
  conclude: 'When would the square-root estimate fail the five percent test?',
  view({ c, k, base }) {
    const r = ionisation(c, k, base)
    return {
      challenge: {
        goal: 'Make a weak base ionise by more than ten percent.',
        hint: 'Try diluting the base and raising its ionisation constant.',
        why: 'The concentration change is too large to ignore.',
        met: base === 1 && r.percent > 10,
      },
      scene: (
        <div className="math-view">
          <Formula
            tex={
              base
                ? String.raw`\ce{B + H2O <=> BH+ + OH-}`
                : String.raw`\ce{HA + H2O <=> H3O+ + A-}`
            }
          />
          <Chart
            tall
            title="Ionised (%)"
            xLabel="Concentration (mol/L)"
            x={[0.001, 1]}
            y={[0, Math.max(7, ionisation(0.001, k, base).percent * 1.05)]}
            lines={[
              {
                name: 'Quadratic model',
                points: Array.from({ length: 201 }, (_, i) => {
                  const x = 0.001 + 0.999 * (i / 200) ** 3
                  return [x, ionisation(x, k, base).percent]
                }),
              },
              {
                name: 'Five percent',
                points: [
                  [0.001, 5],
                  [1, 5],
                ],
                dash: '5 4',
                color: '#8556ab',
              },
            ]}
            marker={[c, r.percent]}
            apply={['Set concentration', (c) => ({ c })]}
          />
          <Actions
            items={[
              [
                c < 0.01 ? 'Concentrate tenfold' : 'Dilute tenfold',
                { c: c < 0.01 ? c * 10 : c / 10 },
              ],
              [base ? 'Try acid' : 'Try base', { base: 1 - base }],
            ]}
          />
          <p>
            {r.percent <= 5
              ? 'Only a small fraction ionises.'
              : 'More than five percent ionises. Keep the concentration change in the denominator.'}
          </p>
          <TrialSet
            title="Compare textbook acids and bases"
            question="Keep concentration fixed. Which substances ionise most? Use Tables 1.2 and 1.3."
            trials={[
              ['Acetic acid', { base: 0, k: 0.000018 }],
              ['Formic acid', { base: 0, k: 0.00017 }],
              ['Nitrous acid', { base: 0, k: 0.00045 }],
              ['Ammonia', { base: 1, k: 0.000018 }],
              ['Methylamine', { base: 1, k: 0.00044 }],
            ]}
            read={(values) => {
              const s = ionisation(c, values.k, values.base)
              return fmt(s.percent) + '% · pH ' + fmt(s.ph)
            }}
          />
        </div>
      ),
      readings: {
        'Ionised (%)': fmt(r.percent),
        pH: fmt(r.ph),
        'Ion (mol/L)': fmt(r.x),
        'Estimate (mol/L)': fmt(r.estimate),
        Approximation: r.percent <= 5 ? 'Within 5% rule' : 'Use quadratic',
      },
    }
  },
})
