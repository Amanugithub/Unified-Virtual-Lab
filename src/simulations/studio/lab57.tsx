import { investigation, choice, whole, Actions, Scene, Chart, fmt, task, Explain } from './kit'
import { population, truth, draw, estimate } from './maths'
export default investigation({
  activity: 'ACT-57',
  source: 'Mathematics 12 §3.4 · sampling techniques',
  notes:
    'A synthetic population of 100 scores is ordered by group. The first six rows form stratum A and the last four form B. Each row is a cluster. Independent seeded samples use no replacement within a draw. The repeated error summary is empirical.',
  fields: [
    choice('method', 'Sampling design', [
      'Simple random',
      'Proportional stratified',
      'Systematic',
      'Whole clusters',
      'Convenience',
    ]),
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
    const { ids, mean, error } = draw(p),
      e = estimate(p),
      group = ids.filter((i) => i >= 60).length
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
            Selected {ids.length} · A {ids.length - group} · B {group}
          </strong>
          <Scene label="Sampled scores in ten clusters with two strata" height={319}>
            {population.map((v, i) => (
              <g
                key={i}
                transform={
                  'translate(' + (45 + (i % 10) * 39) + ' ' + (19 + Math.floor(i / 10) * 31) + ')'
                }
              >
                <rect
                  x="-17"
                  y="-13"
                  width="34"
                  height="26"
                  rx="6"
                  fill={
                    ids.includes(i)
                      ? i < 60
                        ? '#166657'
                        : '#694da4'
                      : i < 60
                        ? '#cfe6df'
                        : '#e6def3'
                  }
                />
                <text y="5" textAnchor="middle" className={ids.includes(i) ? 'light' : ''}>
                  {v}
                </text>
              </g>
            ))}
            <text x="6" y="96">
              A
            </text>
            <text x="6" y="254">
              B
            </text>
          </Scene>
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
