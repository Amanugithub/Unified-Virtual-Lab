import { Chart } from '../../framework/Chart'
import { type Definition, fmt } from '../../framework/contracts'
import { whole, choice, fixed, target } from '../math'
import { events, label, run, summarize } from './model'
const base = { event: 0, count: 100, seed: 42 }
const changed = { ...base, seed: 73 }
const first = target('Repeat seed 42', base, 'Observed')
export default {
  id: 'SIM-M-13',
  activity: 'ACT-08',
  version: '1',
  source: 'Mathematics 11 §§8.5, 8.7',
  notes:
    'Independent fair outcomes modelled by a seeded 32-bit counter with MurmurHash3 finalization and rejection sampling. Two dice are ordered. Repeat starts at the same seed. Matching the theoretical share is not guaranteed.',
  fields: [
    choice(
      'event',
      'Experiment and event',
      events.map((e) => e.label),
    ),
    whole('count', 'Trials', 100, 1, 1000),
    whole('seed', 'Seed', 42, 0, 9999),
  ],
  presets: [
    fixed('Die · seed 42', base),
    fixed('Die · seed 73', changed),
    fixed('Two dice', { ...base, event: 2 }),
    fixed('Coin', { ...base, event: 4 }),
  ],
  batch: run,
  view({ event, count }, _, batch) {
    const outcomes = batch?.outcomes ?? []
    const { counts, hits, favorable, sides, probability, running, observed } = summarize(
      event,
      outcomes,
    )
    return {
      scene: (
        <div className="math-view">
          <strong>{events[event].label}</strong>
          <Chart
            title="Running proportion"
            xLabel="Trials completed"
            x={[0, count]}
            y={[0, 1]}
            tall
            discrete
            lines={[
              {
                name: 'Theoretical',
                points: [
                  [0, probability],
                  [count, probability],
                ],
                dash: '6 4',
                color: '#7354a5',
              },
              { name: 'Observed', points: running.map((n, i) => [i + 1, n]) },
            ]}
            marker={observed === null ? undefined : [count, observed]}
          />
          <p>
            Dashed · theoretical probability. Solid · observed proportion.{' '}
            {batch
              ? 'Run ' + batch.run + ' · ' + hits + ' matches in ' + count + ' trials.'
              : 'Run a batch to see the first sample.'}
          </p>
          <div className="frequency" role="region" aria-label="Outcome frequencies" tabIndex={0}>
            <table aria-label="Outcome counts">
              <thead>
                <tr>
                  <th>Outcome</th>
                  <th>In event?</th>
                  <th>Count</th>
                </tr>
              </thead>
              <tbody>
                {counts.map((c) => (
                  <tr key={c.name}>
                    <td>{c.name}</td>
                    <td>{c.match ? 'Yes' : 'No'}</td>
                    <td>{c.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {batch && (
            <details>
              <summary>Ordered outcomes</summary>
              {outcomes.map((n) => label(n, sides)).join(' · ')}
            </details>
          )}
        </div>
      ),
      readings: {
        Theoretical: favorable + '/' + sides + ' ≈ ' + fmt(probability),
        Observed: observed === null ? 'Undefined (no trials)' : fmt(observed),
        Matches: String(hits),
      },
      extraCells: { 'Outcome counts': counts.map((c) => c.name + ' × ' + c.count).join(', ') },
    }
  },
  analysis(rows) {
    return (
      <details className="sequences">
        <summary>Review recorded sequences</summary>
        {rows.map(
          ({ batch, inputs }, i) =>
            batch && (
              <details key={i}>
                <summary>
                  {i + 1} · {events[inputs.event].label} · Seed {inputs.seed} · Run {batch.run}
                </summary>
                {batch.outcomes.map((n) => label(n, events[inputs.event].sides)).join(' · ')}
              </details>
            ),
        )}
      </details>
    )
  },
  guide: {
    title: 'Can you replay chance?',
    predict: 'Which results will repeat if the seed stays the same?',
    steps: [
      'Choose Die · seed 42. Run 100 trials and inspect the ordered outcomes.',
      'Repeat batch and record the replay. Compare counts and the graph.',
      'Choose Die · seed 73. Run and record the new batch.',
    ],
    conclude:
      'Why can the observed proportions differ while the theoretical probability stays fixed?',
    targets: [
      { ...first, accepts: (r) => first.accepts(r) && (r.batch?.run ?? 0) > 1 },
      target('Seed 73', changed, 'Observed'),
    ],
  },
} satisfies Definition
