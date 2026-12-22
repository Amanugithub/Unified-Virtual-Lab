import {
  investigation,
  choice,
  whole,
  Scene,
  Actions,
  Trend,
  Play,
  fmt,
  task,
  Explain,
  Formula,
} from './kit'
import { corrosion } from './chemistry'
export default investigation({
  activity: 'ACT-54',
  source: 'Chemistry 12 Unit 2 · metallic corrosion and prevention',
  notes:
    'Qualitative comparison of iron in neutral aerated water. One daily exposure unit in fresh water and three in salt water. Zinc consumes exposure units first. Exposed iron coupled to copper has an illustrative factor of two. These indices do not predict service life or mass loss.',
  fields: [
    choice('coat', 'Surface', ['Bare iron', 'Paint', 'Zinc', 'Copper']),
    choice('scratch', 'Coating', ['Intact', 'Scratched']),
    { ...choice('water', 'Moisture', ['Dry', 'Wet']), initial: 1 },
    { ...choice('air', 'Oxygen', ['Excluded', 'Present']), initial: 1 },
    choice('salt', 'Electrolyte', ['Fresh', 'Saline']),
    whole('zinc', 'Zinc capacity (units)', 30, 1, 90),
    whole('days', 'Exposure (days)', 10, 0, 30),
  ],
  cases: [
    ['Damaged paint', { coat: 1, scratch: 1 }, 'Inspect the scratch after ten days.'],
    ['Damaged zinc', { coat: 2, scratch: 1 }, 'Identify which metal oxidizes.'],
  ],
  metric: 'Iron attack index',
  predict: 'Will a scratch defeat every protective coating?',
  conclude: 'Explain the difference between a physical barrier and a sacrificial metal.',
  view(p) {
    const r = corrosion(p),
      status = !p.water
        ? 'Dry surface'
        : !p.air
          ? 'Oxygen excluded'
          : !r.exposed
            ? 'Intact barrier'
            : r.remaining
              ? 'Zinc supplies electrons'
              : p.coat === 2 && !r.attack
                ? 'Zinc just depleted'
                : 'Iron oxidizes'
    return {
      challenge: task(
        'Protect a scratch for 20 days in salt water with both air and moisture present.',
        'Use enough zinc for three exposure units per day.',
        'Zinc oxidizes preferentially while the coating can supply electrons.',
        !!p.scratch && !!p.salt && p.days >= 20 && r.contact && p.coat === 2 && !r.attack,
      ),
      scene: (
        <div className="math-view">
          <strong>{status}</strong>
          <Scene
            label="Cross-section of coated iron with electrolyte and oxidation sites"
            height={216}
          >
            {p.water > 0 && (
              <path d="M20 126Q125 -20 245 58T420 126Z" fill="#90c6dc" opacity=".65" />
            )}
            <rect x="20" y="126" width="400" height="72" rx="7" fill="#536878" />
            {!!p.coat && (
              <path
                d={p.scratch ? 'M20 119H188M252 119H420' : 'M20 119H420'}
                stroke={['', '#368063', '#959db1', '#c17943'][p.coat]}
                strokeWidth={p.coat === 2 ? (14 * r.remaining) / p.zinc : 14}
              />
            )}
            {Array.from({ length: Math.min(55, r.attack) }, (_, i) => (
              <circle
                key={i}
                cx={220 + (((i * 19) % 51) - 25) * (p.coat ? 1 : 7)}
                cy={124 + ((i * 7) % 28)}
                r={4 + (i % 5)}
                fill={i % 2 ? '#a4491d' : '#d7833c'}
              />
            ))}
            <text x="220" y="180" textAnchor="middle" className="light">
              Fe · iron
            </text>
            <text x="220" y="82" textAnchor="middle">
              {p.water ? (p.salt ? 'Salt water' : 'Fresh water') : 'Dry'}
            </text>
          </Scene>
          <Play name="exposure" param="days" value={p.days} end={30} step={1} />
          <Actions
            items={[
              ['Cut scratch', { scratch: 1 }],
              ['Seal with paint', { coat: 1, scratch: 0 }],
              ['Exclude oxygen', { air: 0 }],
              ['Salt spray', { water: 1, air: 1, salt: 1 }],
              ['Galvanize', { coat: 2 }],
            ]}
          />
          {p.coat === 2 && (
            <p>
              Remaining zinc capacity · {r.remaining} units. Under continuous wet, aerated exposure
              at a scratch, this layer covers {fmt(p.zinc / (1 + 2 * p.salt))} days of model demand.
            </p>
          )}
          <Trend
            title="Cumulative exposure units"
            axis="Days"
            max={30}
            discrete
            value={p.days}
            curves={[
              ['Iron attack', (t) => corrosion(p, t).attack],
              ['Zinc used', (t) => corrosion(p, t).consumed],
              ['Bare iron', (t) => corrosion({ ...p, coat: 0 }, t).attack],
            ]}
            set={['Inspect day', 'days']}
          />
          {r.contact && (
            <>
              <Formula
                tex={r.remaining ? '\\ce{Zn -> Zn^2+ + 2e^-}' : '\\ce{Fe -> Fe^2+ + 2e^-}'}
              />
              <Formula tex="\ce{O2 + 2H2O + 4e^- -> 4OH^-}" />
            </>
          )}
          <Explain title="Why copper can make a scratch worse">
            In a wet galvanic pair iron supplies electrons to the more noble copper surface. An
            intact layer isolates the metal. Each edit repeats the entire exposure under the new
            conditions.
          </Explain>
        </div>
      ),
      readings: {
        'Iron attack index': fmt(r.attack),
        'Zinc remaining': p.coat === 2 ? fmt(r.remaining) : '—',
        Condition: status,
      },
    }
  },
})
