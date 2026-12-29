import * as K from '../workshop/instruments'
import { factory, lines } from './models'
import './process.css'
export default K.investigation({
  activity: 'ACT-120',
  source: 'Chemistry 12 §§3.4.1–3.4.3 · Activities 3.13–3.16, pp. 175–182',
  notes:
    'Illustrative mass balances. Fresh glass feed is 70% silica, 20% calcium carbonate and 10% sodium carbonate by mass. Cullet replaces fresh feed. Wet clay contains 20% removable water. Cement feed contains 75% calcium carbonate. Gypsum is added relative to clinker mass. The model excludes fuel emissions, other volatile losses and dust.',
  fields: [
    K.choice(
      'kind',
      'Production line',
      lines.map((l) => l.name),
    ),
    K.whole('feed', 'Initial batch (kg)', 100, 10, 500),
    {
      ...K.choice('stage', 'Process stage', ['Stage 1', 'Stage 2', 'Stage 3', 'Stage 4']),
      initial: 3,
    },
    { ...K.whole('cullet', 'Recycled glass (%)', 25, 0, 100), visibleWhen: (p) => !p.kind },
    { ...K.whole('gypsum', 'Gypsum per clinker (%)', 5, 0, 10), visibleWhen: (p) => p.kind === 2 },
    K.whole('quality', 'Accepted output (%)', 95, 50, 100),
  ],
  cases: [
    ['Mixed glass', {}, 'Record process carbon dioxide and accepted mass.'],
    [
      'Recycled glass',
      { cullet: 100 },
      'Compare the mass balance when cullet replaces all fresh feed.',
    ],
  ],
  metric: 'Accepted output (kg)',
  predict: 'Which line loses water rather than carbonate mass in this model?',
  conclude:
    'Why can recycled glass lower direct process emissions? What other emissions would a full comparison include?',
  view(p) {
    const r = factory(p),
      x = 58 + p.stage * 108
    const ceramic = p.kind === 1
    return {
      readings: {
        'Current stage': r.line.steps[p.stage],
        'Current mass (kg)': K.fmt(r.current),
        'Accepted output (kg)': K.fmt(r.product),
        'Rejected output (kg)': K.fmt(r.reject),
        'Process CO₂ (kg)': K.fmt(ceramic ? 0 : r.loss),
        'Water lost (kg)': K.fmt(ceramic ? r.loss : 0),
        'Gypsum added (kg)': K.fmt(r.gypsum),
      },
      challenge: K.task(
        'Deliver 95 kg of glass from 100 kg of feed with zero carbonate emissions.',
        'Replace the fresh mix with cullet and adjust the accepted percentage.',
        'Remelting cullet skips carbonate decomposition. Energy for melting is still required.',
        p.kind === 0 && p.feed === 100 && r.loss === 0 && r.product === 95 && p.stage === 3,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Play
            name="production line"
            param="stage"
            value={p.stage}
            end={3}
            step={1}
            duration={10}
          />
          <K.Pick name="kind" items={lines.map((l) => l.name)} />
          <K.Scene
            height={279}
            label="Four manufacturing stations with moving batch and changing mass"
          >
            <rect x="6" y="6" width="428" height="212" rx="16" fill="#18354b" />
            <text className="light" textAnchor="middle" x="220" y="33">
              {r.line.feed} · {K.fmt(r.current)} kg
            </text>
            {r.line.steps.map((name, i) => (
              <g key={i} transform={'translate(' + (58 + i * 108) + ' 103)'}>
                <rect
                  x="-44"
                  y="-49"
                  width="88"
                  height="96"
                  rx="12"
                  fill={i === p.stage ? '#337679' : '#294961'}
                  stroke={i === p.stage ? '#89f0ce' : '#587692'}
                  strokeWidth="2"
                />
                <text className="light" textAnchor="middle" y="-23">
                  {name}
                </text>
                {i === 0 ? (
                  <path d="M-27 -10H27L7 20V31H-7V20Z" fill="#92b5c7" />
                ) : i === 3 ? (
                  <path
                    d="M-25 28V-9H25V28ZM-25 7H25M0 -9V28"
                    fill="#5fa997"
                    stroke="#c5eae3"
                    strokeWidth="2"
                  />
                ) : ceramic && i === 1 ? (
                  <path d="M-14 -7H14Q7 2 21 14L13 30H-13L-21 14Q-7 2 -14 -7" fill="#ebad84" />
                ) : (
                  <path
                    d="M-21 31V8Q0 -23 21 8V31Z"
                    fill="#ef8353"
                    stroke="#ffcc89"
                    strokeWidth="3"
                  />
                )}
              </g>
            ))}
            <rect x="19" y="163" width="402" height="25" rx="12" fill="#72909f" />
            {K.range(15).map((i) => (
              <circle key={i} cx={30 + i * 27} cy="175" r="7" fill="#26475a" />
            ))}
            <g className="factory-sample" style={{ transform: 'translate(' + x + 'px, 146px)' }}>
              <rect x="-30" width="60" height="16" rx="4" fill="#e6cc9c" />
              {K.range(7).map((i) => (
                <circle
                  key={i}
                  cx={i * 8 - 24}
                  cy={-2 - (i % 2) * 4}
                  r="6"
                  fill={['#86eddf', '#dc986b', '#becad4'][p.kind]}
                />
              ))}
            </g>
            <text className="light" x="220" textAnchor="middle" y="208">
              Stage {p.stage + 1} of 4 · {r.line.steps[p.stage]}
            </text>
            <K.Rail name="feed" label="Batch kg" value={p.feed} min={10} max={500} y={249} />
          </K.Scene>
          <K.Pick name="stage" items={r.line.steps} />
          <K.Note>
            {r.line.notes[p.stage]} The bars show the final balance for the entire batch.{' '}
            {p.kind === 2
              ? 'Gypsum enters at the last station.'
              : ceramic
                ? 'The mass leaving in drying is water.'
                : 'Cullet is previously made glass. It contributes no new carbonate decomposition here.'}
          </K.Note>
          <K.Bars
            items={[
              ['Accepted (kg)', r.product],
              ['Rejected (kg)', r.reject],
              [ceramic ? 'Water (kg)' : 'CO₂ (kg)', r.loss],
            ]}
            ceiling={p.feed + r.gypsum}
          />
          <div className="bench-eq">
            <K.Formula tex={ceramic ? '\\ce{H2O(l) -> H2O(g)}' : '\\ce{CaCO3 -> CaO + CO2}'} />
          </div>
          <K.Trend
            title="Final mass (kg)"
            axis="Initial feed (kg)"
            min={10}
            max={500}
            value={p.feed}
            set={['Set batch', 'feed']}
            curves={[
              ['Accepted', (v) => factory(p, v).product],
              ['Volatiles', (v) => factory(p, v).loss],
              ['Rejected', (v) => factory(p, v).reject],
            ]}
          />
        </div>
      ),
    }
  },
})
