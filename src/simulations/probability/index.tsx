import { Chart } from '../../framework/Chart'
import {
  type Definition,
  type EditorProps,
  type Inputs,
  type Batch,
  fmt,
} from '../../framework/contracts'
import { whole, choice, fixed, target } from '../math'
import { events, label, run, summarize } from './model'
const base = { event: 0, count: 100, seed: 42 }
const changed = { ...base, seed: 73 }
const first = target('Repeat seed 42', base, 'Observed')
function EventEditor({ value, change, inputs }: EditorProps) {
  const event = events[inputs.event]
  const initial = Array.from({ length: event.sides }, (_, i) => Number(event.win(i + 1))).join('')
  if (!value)
    return (
      <div className="presets">
        <button onClick={() => change(initial)}>Choose winning outcomes</button>
      </div>
    )
  return (
    <div className="event-editor">
      <strong>Choose every outcome that counts as a match.</strong>
      <p>
        Toggle outcomes to rescore the same sample. For two dice the first number identifies the
        first die.
      </p>
      <div className="outcomes">
        {Array.from(value, (v, i) => (
          <button
            key={i}
            aria-pressed={v === '1'}
            onClick={() => change(value.slice(0, i) + (v === '1' ? '0' : '1') + value.slice(i + 1))}
          >
            {label(i + 1, event.sides)}
          </button>
        ))}
      </div>
      <div className="presets">
        <button onClick={() => change('0'.repeat(event.sides))}>None</button>
        <button onClick={() => change(Array.from(value, (v) => (v === '0' ? '1' : '0')).join(''))}>
          Complement
        </button>
        <button onClick={() => change('')}>Return to event list</button>
      </div>
    </div>
  )
}
function display({ event, count }: Inputs, batch?: Batch, selection?: string) {
  const outcomes = batch?.outcomes ?? []
  const { counts, hits, favorable, sides, probability, running, observed } = summarize(
    event,
    outcomes,
    selection,
  )
  return {
    challenge: {
      goal: 'Make an event with exactly one chance in three.',
      hint: 'Choose winning outcomes on one die or two ordered dice.',
      why: 'A third of the equally likely outcomes count as matches.',
      met: favorable * 3 === sides,
    },
    scene: (
      <div className="math-view">
        <strong>
          {selection
            ? 'Your event · ' + favorable + ' of ' + sides + ' outcomes'
            : events[event].label}
        </strong>
        <Chart
          apply={['Set trial count', (x) => ({ count: x })]}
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
    extraCells: {
      'Selected outcomes':
        counts
          .filter((c) => c.match)
          .map((c) => c.name)
          .join(' · ') || 'None',
      'Outcome counts': counts.map((c) => c.name + ' × ' + c.count).join(', '),
    },
  }
}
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
  view: (p, _, batch) => display(p, batch),
  custom: {
    Editor: EventEditor,
    replaces: ['event'],
    showEquations: true,
    view: (p, value, batch) => display(p, batch, value),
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
                  {i + 1} · {rows[i].custom ? 'Custom event' : events[inputs.event].label} · Seed{' '}
                  {inputs.seed} · Run {batch.run}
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
