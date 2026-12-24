import type { Definition } from '../../framework/contracts'
import {
  investigation,
  choice,
  field,
  whole,
  Scene,
  Actions,
  Play,
  Trend,
  fmt,
  task,
  Explain,
} from './kit'
import { Bottle } from './Bench'
import { lake, bottle } from './chemistry'
export default investigation({
  activity: 'ACT-52',
  source: 'Chemistry 12 §5.2.2 · dissolved oxygen, biological oxygen demand and eutrophication',
  notes:
    'Illustrative daily oxygen budget in a mixed pond. Nutrients and algae use index units. Oxygen and remaining oxygen demand are in mg/L. The model assumes a 9 mg/L equilibrium with air and one initial pollution pulse. It is not a water safety test.',
  fields: [
    choice('study', 'Investigation', ['Open pond', 'Sealed bottle']),
    { ...whole('percent', 'Bottle sample (%)', 100, 5, 100), visibleWhen: (p) => !!p.study },
    { ...whole('incubation', 'Incubation day', 0, 0, 5), visibleWhen: (p) => !!p.study },
    field('oxygen', 'Initial oxygen (mg/L)', 9, 0, 12, 0.5),
    { ...field('nutrients', 'Nutrient pulse', 2, 0, 20, 1), visibleWhen: (p) => !p.study },
    field('waste', 'Initial oxygen demand (mg/L)', 2, 0, 20, 1),
    {
      ...field('air', 'Daily reaeration fraction', 0.15, 0, 0.6, 0.05),
      visibleWhen: (p) => !p.study,
    },
    { ...whole('day', 'Day', 5, 0, 30), visibleWhen: (p) => !p.study },
  ],
  cases: [
    ['Light runoff', {}, 'Read the oxygen level on day five.'],
    ['High runoff', { nutrients: 18, waste: 10 }, 'Compare the minimum over the month.'],
  ],
  metric: 'Oxygen (mg/L)',
  predict: 'Will the lowest oxygen level coincide with the largest algal bloom?',
  conclude: 'Link nutrient enrichment to decomposition. Compare source reduction with aeration.',
  view(p): ReturnType<Definition['view']> {
    if (p.study) {
      const b = bottle(p)
      return {
        scene: <Bottle p={p} />,
        challenge: task(
          'Measure a 16 mg/L demand pulse without exhausting the bottle.',
          'Dilute the sample, then finish five days.',
          'Dilution leaves enough oxygen to measure the full loss.',
          p.waste === 16 && p.percent < 100 && b.bod !== null,
        ),
        readings: {
          'Initial oxygen (mg/L)': fmt(b.start),
          'Oxygen (mg/L)': fmt(b.remaining),
          'Loss (mg/L)': fmt(b.used),
          'BOD₅ (mg/L)': b.bod !== null ? fmt(b.bod) : !b.remaining ? 'Exhausted' : 'Pending',
        },
      }
    }
    const rows = lake(p),
      r = rows[p.day],
      low = rows.reduce((a, b) => (a.oxygen <= b.oxygen ? a : b))
    return {
      challenge: task(
        'Keep oxygen above 4 mg/L all month with a 10 mg/L waste pulse.',
        'Limit nutrients and increase air exchange.',
        'Oxygen resupply offsets decomposition in this model.',
        p.waste >= 10 && low.oxygen > 4,
      ),
      scene: (
        <div className="math-view">
          <strong>
            Day {p.day} · oxygen minimum on day {low.day}
          </strong>
          <Scene label="Pond with algae and dissolved oxygen markers" height={200}>
            <rect
              y="40"
              width="440"
              height="160"
              fill="#288cad"
              opacity={0.15 + (0.6 * r.oxygen) / 14}
            />
            {Array.from({ length: Math.round(9 * r.algae) }, (_, i) => (
              <ellipse
                key={i}
                cx={10 + ((i * 61) % 420)}
                cy={42 + ((i * 17) % 45)}
                rx="9"
                ry="4"
                fill="#568736"
              />
            ))}
            {Array.from({ length: Math.round(4 * r.oxygen) }, (_, i) => (
              <circle
                key={i}
                cx={15 + ((i * 71) % 410)}
                cy={90 + ((i * 43 + p.day * 7) % 96)}
                r="4"
                fill="none"
                stroke="white"
                strokeWidth="2"
              />
            ))}
            <text x="20" y="26">
              Green · algae
            </text>
            <text x="236" y="26">
              Bubbles · oxygen
            </text>
            <path d="M0 180Q110 205 240 180T440 176V200H0Z" fill="#806344" />
          </Scene>
          <Play name="month" param="day" value={p.day} end={30} step={1} />
          <Actions
            items={[
              ['Fertiliser pulse', { nutrients: 20 }],
              ['Seal a sample', { study: 1, incubation: 0 }],
              ['Organic waste', { waste: 16 }],
              ['Aerate', { air: 0.5 }],
              ['Find minimum', { day: low.day }],
            ]}
          />
          <Trend
            title="Oxygen budget (mg/L)"
            axis="Day"
            max={30}
            discrete
            value={p.day}
            curves={[
              ['Dissolved oxygen', (x) => rows[x].oxygen],
              ['Remaining demand', (x) => rows[x].demand],
            ]}
            set={['Inspect day', 'day']}
          />
          <Trend
            title="Pond indices"
            axis="Day"
            max={30}
            discrete
            value={p.day}
            curves={[
              ['Algae', (x) => rows[x].algae],
              ['Nutrients', (x) => rows[x].nutrients],
            ]}
            set={['Inspect bloom', 'day']}
          />
          <Explain title="Compare with a closed bottle">
            In a simplified dark bottle without air exchange or new growth, five days of 22% daily
            decay consume up to {fmt(p.waste * (1 - 0.78 ** 5))} mg/L of oxygen. A pond also gains
            oxygen through gas exchange and photosynthesis. Its five-day change is not a standard
            BOD test.
          </Explain>
        </div>
      ),
      readings: {
        'Oxygen (mg/L)': fmt(r.oxygen),
        'Minimum (mg/L)': fmt(low.oxygen),
        'Day of minimum': String(low.day),
        'Algae index': fmt(r.algae),
        'Demand (mg/L)': fmt(r.demand),
      },
    }
  },
})
