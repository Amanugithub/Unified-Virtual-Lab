import { TrialSet } from '../TrialSet'
import { Chart } from '../../framework/Chart'
import { fmt, type Definition } from '../../framework/contracts'
import { fixed, target, whole } from '../math'
import { decay, run } from './model'
const base = { initial: 800, half: 10, seconds: 30, seed: 42 }
const changed = { ...base, seed: 73 }
export default {
  id: 'SIM-PH-22',
  activity: 'ACT-20',
  version: '1',
  source: 'Physics 11 §7.2 · Activity 7.6 and Figure 7.10',
  notes:
    'Synthetic populations. Each surviving nucleus independently has probability 2^(−1/T) of surviving the next second for half-life T in seconds. The mean follows exponential decay. Activity is the positive expected loss rate in decays per second (Bq). Repeat uses the same seed.',
  fields: [
    whole('initial', 'Initial nuclei', 800, 1, 2000),
    whole('half', 'Half-life (s)', 10, 1, 60),
    whole('seconds', 'Elapsed seconds', 30, 1, 120),
    whole('seed', 'Seed', 42, 0, 9999),
  ],
  presets: [
    fixed('Seed 42', base),
    fixed('Seed 73', changed),
    fixed('One half-life', { ...base, seconds: 10 }),
  ],
  batch: run,
  view(p, _, batch) {
    const { expected, activity } = decay(p, p.seconds)
    const samples = batch?.outcomes ?? []
    return {
      challenge: {
        goal: 'Run a sample after exactly two half-lives.',
        hint: 'Set the elapsed time to twice the half-life and run a batch.',
        why: 'One quarter of the initial population survives on average.',
        met: !!batch && p.seconds === 2 * p.half,
      },
      scene: (
        <div className="math-view">
          <strong>{fmt(p.seconds / p.half)} half-lives elapsed</strong>
          <Chart
            marker={[p.seconds, expected]}
            apply={['Set elapsed time', (x) => ({ seconds: x })]}
            title="Surviving nuclei"
            xLabel="Time (s)"
            x={[0, Math.min(120, Math.max(p.seconds, 4 * p.half))]}
            y={[0, p.initial]}
            discrete
            tall
            lines={[
              {
                name: 'Expected',
                points: Array.from(
                  { length: Math.min(120, Math.max(p.seconds, 4 * p.half)) + 1 },
                  (_, t) => [t, decay(p, t).expected],
                ),
                dash: '6 4',
                color: '#624daa',
              },
              { name: 'Sample', points: samples.map((n, t) => [t, n]) },
            ]}
          />
          <p>
            {batch
              ? 'Repeat the batch to replay this population. Change the seed to sample another.'
              : 'Run a batch to overlay one population on the expected curve.'}
          </p>
          <TrialSet
            title="Follow successive half-lives"
            question="Compare the expected population with a seeded batch at each time. Expected counts may be fractional."
            trials={[1, 2, 3, 4]
              .filter((n) => n * p.half <= 120)
              .map((n) => [n * p.half + ' seconds', { seconds: n * p.half }])}
            read={(values) => fmt(decay(p, values.seconds).expected) + ' expected'}
          />
        </div>
      ),
      readings: {
        'Expected survivors': fmt(expected),
        'Sample survivors': String(samples.at(-1) ?? 'Run a batch'),
        'Expected activity (Bq)': fmt(activity),
      },
      extraCells: { 'Survivors by second': samples.join(', ') },
    }
  },
  guide: {
    title: 'How predictable is a half-life?',
    predict: 'After three half-lives, will every population have exactly 100 survivors?',
    steps: [
      'Select Seed 42, run the batch and record. Repeat the batch to check the curve.',
      'Select Seed 73, run the batch and record. Compare both results with the expected value.',
    ],
    conclude: 'Why can the count change while the expected curve stays the same?',
    targets: [
      target('Seed 42', base, 'Sample survivors'),
      target('Seed 73', changed, 'Sample survivors'),
    ],
  },
} satisfies Definition
