import { useState } from 'react'
import { methods, Surveys } from './Compare'
import { investigation, choice, whole, Actions, Chart, fmt, task, Explain } from './kit'
import { population, truth, draw, estimate, sampleStats } from './maths'
function SampleGrid({ ids, error }: { ids: number[]; error: number }) {
  const [picks, choose] = useState<number[] | null>(null)
  const selection = picks ?? ids
  const manual = picks && sampleStats(picks)
  return (
    <>
      <div className="presets">
        <button aria-pressed={picks !== null} onClick={() => choose(picks ? null : [])}>
          {picks ? 'Show generated sample' : 'Choose my own sample'}
        </button>
        {picks && <button onClick={() => choose([])}>Clear picks</button>}
      </div>
      {picks && (
        <p>
          Tap scores to compare your choices with the generated draw. Only the generated draw feeds
          the chart and notebook.
        </p>
      )}
      <div className="survey-grid" role="group" aria-label="Scores in ten clusters">
        {population.map((score, i) => {
          const selected = selection.includes(i),
            group = i < 60 ? 'A' : 'B'
          return (
            <button
              key={i}
              disabled={!picks}
              aria-pressed={selected}
              data-stratum={group}
              aria-label={
                group +
                ' row ' +
                (Math.floor(i / 10) + 1) +
                ', column ' +
                ((i % 10) + 1) +
                ', score ' +
                score
              }
              onClick={() =>
                choose(selected ? selection.filter((x) => x !== i) : [...selection, i])
              }
            >
              {score}
            </button>
          )
        })}
      </div>
      <small>Group A · rows 1–6. Group B · rows 7–10.</small>
      {picks && (
        <p role="status">
          {manual
            ? 'Your sample · ' +
              picks.length +
              ' scores · A ' +
              (picks.length - manual.groupB) +
              ' · B ' +
              manual.groupB +
              ' · mean ' +
              fmt(manual.mean) +
              ' · error ' +
              fmt(manual.error)
            : 'Select a score to start.'}{' '}
          Generated error {fmt(error)}
        </p>
      )}
    </>
  )
}
export default investigation({
  activity: 'ACT-57',
  source: 'Mathematics 12 §3.4 · sampling techniques',
  notes:
    'A synthetic population of 100 scores is ordered by group. The first six rows form stratum A and the last four form B. Each row is a cluster. Independent seeded samples use no replacement within a draw. The repeated error summary is empirical.',
  fields: [
    choice('method', 'Sampling design', methods),
    whole('groups', 'Sample size in tens', 2, 1, 10),
    whole('seed', 'Starting seed', 42, 1, 99999),
    whole('trials', 'Repeated samples', 100, 10, 500),
  ],
  cases: [
    ['First available', { method: 4 }, 'Inspect the share from group B and the error.'],
    ['Proportional sample', { method: 1 }, 'Compare group representation and repeated error.'],
  ],
  metric: 'Group B count',
  predict: 'Will more repeated samples correct a biased selection rule?',
  conclude: 'Compare the spread of errors for clusters and strata at equal sample sizes.',
  view(p) {
    const { ids, mean, error, groupB: group } = draw(p),
      e = estimate(p)
    const bins = Array.from({ length: 61 }, (_, i): [number, number] => [i - 30, 0])
    for (const v of e.errors) bins[30 + Math.round(v)][1]++
    return {
      challenge: task(
        'Represent both groups proportionally using 30 observations.',
        'Use proportional strata with three tens.',
        'The sample includes 18 from A and 12 from B.',
        p.groups === 3 && p.method === 1,
      ),
      scene: (
        <div className="math-view">
          <strong>
            Generated sample · {ids.length} · A {ids.length - group} · B {group}
          </strong>
          <SampleGrid ids={ids} error={error} />
          <p>
            Dark cells form one sample. Population mean {fmt(truth)}.{' '}
            {
              [
                'Every score has the same inclusion probability.',
                'Take 60% from A and 40% from B.',
                'Begin at a random offset and step through the list at a fixed interval.',
                'Choose whole rows at random.',
                'Take the first available scores in order.',
              ][p.method]
            }
          </p>
          <Actions
            items={[
              ['Draw again', { seed: (p.seed % 99999) + 1 }],
              ['Half the population', { groups: 5 }],
              ['Take a census', { groups: 10 }],
              ['Compare clusters', { method: 3 }],
              ['Compare strata', { method: 1 }],
            ]}
          />
          <Chart
            title="Repeated sample frequency"
            xLabel="Mean error rounded to nearest point"
            discrete
            x={[-30, 30]}
            y={[0, Math.max(...bins.map((b) => b[1])) * 1.15]}
            lines={[{ name: 'Samples', points: bins, bars: true }]}
          />
          <Surveys p={p} />
          <Explain title="Bias versus variability">
            The mean signed error over {p.trials} draws estimates bias. The spread is{' '}
            {fmt(e.spread)} points. A repeated convenience sample can have no spread and still miss
            the population mean.
          </Explain>
        </div>
      ),
      readings: {
        'Sample mean': fmt(mean),
        'Group B count': String(group),
        'Single error': fmt(error),
        'Mean error': fmt(e.bias),
        'Root mean square error': fmt(e.rmse),
      },
    }
  },
})
