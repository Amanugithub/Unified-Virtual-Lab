import { ControlHelp } from '../../framework/ControlHelp'
import { Chart } from '../../framework/Chart'
import {
  type Definition,
  type EditorProps,
  type Inputs,
  type Batch,
  fmt,
} from '../../framework/contracts'
import { whole, choice, fixed, target } from '../math'
import { Formula } from '../../framework/Math'
import { useEffect, useState } from 'react'
import './chance.css'
import { events, label, run, summarize, sets, rules, size } from './model'
const base = { event: 0, count: 100, seed: 42 }
const changed = { ...base, seed: 73 }
const first = target('Repeat seed 42', base, 'Observed')
function EventEditor({ value, change, inputs }: EditorProps) {
  const event = events[inputs.event]
  const initial = Array.from({ length: event.sides }, (_, i) => Number(event.win(i + 1))).join('')
  const [second, choose] = useState(false)
  const { a, b, rule, result } = sets(value || initial)
  const mask = second ? b : a
  const save = (left: string, right: string, r: number) => change([left, right, r].join(':'))
  const update = (next: string) => save(second ? a : next, second ? next : b, rule)
  if (!value)
    return (
      <div className="presets">
        <button
          onClick={() => {
            choose(false)
            save(initial, '0'.repeat(event.sides), 0)
          }}
        >
          Choose winning outcomes
        </button>
      </div>
    )
  return (
    <div className="event-editor chance">
      <strong>Build events on the same sample space</strong>
      <p>Choose A or B, then tap the outcomes it includes. Stripes mark shared outcomes.</p>
      <div className="presets">
        {['A', 'B'].map((n, i) => (
          <button key={n} aria-pressed={!!i === second} onClick={() => choose(!!i)}>
            Edit {n} · {size(i ? b : a)}
          </button>
        ))}
      </div>
      <div
        className="outcomes"
        style={{
          gridTemplateColumns:
            'repeat(' +
            (event.sides === 36 ? 6 : event.sides === 25 ? 5 : event.sides === 6 ? 3 : 4) +
            ',minmax(0,1fr))',
        }}
      >
        {Array.from(mask, (v, i) => (
          <button
            key={i}
            data-set={a[i] + b[i]}
            aria-pressed={v === '1'}
            onClick={() => update(mask.slice(0, i) + (v === '1' ? '0' : '1') + mask.slice(i + 1))}
          >
            {label(i + 1, event.sides)}
          </button>
        ))}
      </div>
      <div className="presets">
        <button onClick={() => update('0'.repeat(event.sides))}>None</button>
        <button onClick={() => update('1'.repeat(event.sides))}>All</button>
        <button onClick={() => update(Array.from(mask, (c) => (c === '1' ? '0' : '1')).join(''))}>
          Complement
        </button>
        <button onClick={() => change('')}>Return to event list</button>
      </div>
      <strong>
        Count as a match · {size(result)} of {event.sides}
      </strong>
      <div className="presets">
        {rules.map((name, i) => (
          <button key={name} aria-pressed={rule === i} onClick={() => save(a, b, i)}>
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}
function Sample({
  sides,
  outcomes,
  mask,
}: {
  sides: number
  outcomes: readonly number[]
  mask: string
}) {
  const [index, seek] = useState(outcomes.length - 1)
  const [playing, play] = useState(false)
  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      if (index + 1 >= outcomes.length) play(false)
      else seek(index + 1)
    }, 400)
    return () => clearTimeout(timer)
  }, [playing, index, outcomes.length])
  const n = outcomes[index]
  const hit = mask[n - 1] === '1'
  return (
    <div className="trial-strip">
      <strong>
        Trial {index + 1} of {outcomes.length} · {hit ? 'Match' : 'Miss'}
      </strong>
      <div key={index} className="trial-face">
        {sides === 6 || sides === 36
          ? (sides === 6 ? [n] : [Math.ceil(n / 6), ((n - 1) % 6) + 1]).map((v, i) => (
              <span key={i}>{String.fromCodePoint(9855 + v)}</span>
            ))
          : label(n, sides)}
      </div>
      <ControlHelp
        label="Inspect trial"
        text="Replay an outcome from the current run without generating a new sample."
      />{' '}
      <input
        type="range"
        min={1}
        max={outcomes.length}
        aria-label="Inspect trial"
        value={index + 1}
        onChange={(e) => {
          play(false)
          seek(+e.target.value - 1)
        }}
      />
      <div className="presets">
        <button
          disabled={outcomes.length < 2}
          onClick={() => {
            if (index === outcomes.length - 1 && !playing) seek(0)
            play(!playing)
          }}
        >
          {playing ? 'Pause outcomes' : 'Play outcomes'}
        </button>
        <button
          disabled={!index}
          onClick={() => {
            play(false)
            seek(index - 1)
          }}
        >
          Previous outcome
        </button>
        <button
          disabled={index === outcomes.length - 1}
          onClick={() => {
            play(false)
            seek(index + 1)
          }}
        >
          Next outcome
        </button>
      </div>
    </div>
  )
}
function display({ event, count }: Inputs, batch?: Batch, selection?: string) {
  const pair = selection ? sets(selection) : null
  const outcomes = batch?.outcomes ?? []
  const { counts, hits, favorable, sides, probability, running, observed } = summarize(
    event,
    outcomes,
    pair?.result,
  )
  const mask = counts.map((c) => Number(c.match)).join('')
  const relation = pair ? size(pair.both) : 0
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
        <div className="chance">
          {(sides === 20 || sides === 25) && (
            <p>
              Three blue balls (B1–B3), two red (R1–R2).{' '}
              {sides === 20 ? 'Keep the first ball out.' : 'Return it before drawing again.'} Reset
              the bag for every trial.
            </p>
          )}
          {sides === 52 && (
            <p>
              Draw one card from a shuffled deck. Jacks, queens and kings are face cards. Return the
              card after each trial.
            </p>
          )}
          {sides === 36 && <p>Each row fixes the first die. Each column fixes the second.</p>}
          <div
            className="chance-grid"
            style={{
              gridTemplateColumns:
                'repeat(' +
                (sides === 36 ? 6 : sides === 25 ? 5 : sides === 6 ? 3 : sides === 2 ? 2 : 4) +
                ',minmax(0,1fr))',
            }}
          >
            {counts.map((c) => (
              <span key={c.name} data-hit={c.match}>
                {c.name}
                <small>{batch ? c.count + '×' : c.match ? '✓' : '–'}</small>
              </span>
            ))}
          </div>
          <p>
            {favorable === 0
              ? 'Impossible'
              : favorable === sides
                ? 'Certain'
                : favorable === 1
                  ? 'Simple'
                  : 'Compound'}{' '}
            event · Green outcomes count as matches.
          </p>
          {pair && (
            <>
              <svg
                className="event-venn"
                viewBox="0 0 320 136"
                role="img"
                aria-label="Outcome counts in each region of A and B"
              >
                <circle cx="121" cy="68" r="56" fill="#ade5d7" fillOpacity=".72" stroke="#176b5c" />
                <circle cx="199" cy="68" r="56" fill="#c6b8ff" fillOpacity=".60" stroke="#6953b2" />
                <g textAnchor="middle" fontWeight="600" fontSize="15" fill="#163e41">
                  <text x="109" y="40">
                    A
                  </text>
                  <text x="211" y="40">
                    B
                  </text>
                  <text x="104" y="75">
                    {size(pair.a) - relation}
                  </text>
                  <text x="160" y="75">
                    {relation}
                  </text>
                  <text x="216" y="75">
                    {size(pair.b) - relation}
                  </text>
                  <text x="287" y="111">
                    {sides - size(pair.a) - size(pair.b) + relation}
                  </text>
                </g>
              </svg>
              <small>
                Counts show A only, both, B only and neither. The centre counts once in the union.
              </small>
              <Formula
                tex={String.raw`P(A\cup B)=\frac{${size(pair.a)}+${size(pair.b)}-${relation}}{${sides}}=\frac{${size(pair.a) + size(pair.b) - relation}}{${sides}}`}
              />
              <p>
                {relation ? 'Overlapping' : 'Mutually exclusive'} ·{' '}
                {relation * sides === size(pair.a) * size(pair.b) ? 'Independent' : 'Dependent'} ·
                Score {rules[pair.rule]}
              </p>
              {size(pair.b) > 0 ? (
                <Formula tex={String.raw`P(A\mid B)=\frac{${relation}}{${size(pair.b)}}`} />
              ) : (
                <p>Choose at least one outcome in B to condition on B.</p>
              )}
            </>
          )}
          {batch ? (
            <Sample key={batch.run + '-' + count} mask={mask} sides={sides} outcomes={outcomes} />
          ) : (
            <small>
              Run a batch or start with one trial. Adding trials extends the same sequence.
            </small>
          )}
        </div>
        <Chart
          draggable={false}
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
        <details>
          <summary>Outcome counts</summary>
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
        </details>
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
      ...(pair
        ? {
            Experiment: events[event].label,
            'Event A':
              counts
                .filter((_, i) => pair.a[i] === '1')
                .map((c) => c.name)
                .join(' · ') || 'None',
            'Event B':
              counts
                .filter((_, i) => pair.b[i] === '1')
                .map((c) => c.name)
                .join(' · ') || 'None',
            Rule: rules[pair.rule],
          }
        : {}),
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
  version: '2',
  source: 'Mathematics 11 §§8.5–8.7',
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
    fixed('Three tosses', { ...base, event: 7 }),
    fixed('Cards', { ...base, event: 8 }),
    fixed('Without replacement', { ...base, event: 9 }),
    fixed('With replacement', { ...base, event: 10 }),
  ],
  batch: run,
  extendTrials: true,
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
