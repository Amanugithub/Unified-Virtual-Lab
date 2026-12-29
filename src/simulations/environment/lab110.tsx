import * as K from '../workshop/instruments'
import { atmosphere } from './models'
import { Sky } from './sky'
const modes = ['Acid rain', 'Urban smog', 'Ozone layer']
export default K.investigation({
  activity: 'ACT-110',
  source: 'Chemistry 12 §§5.1.1, 5.2.1 · Activity 5.6 and Exercise 5.2',
  notes:
    'Three independent scenarios over arbitrary exposure steps. Rain starts at pH 5.6 and receives idealized acid equivalents from converted sulfur and nitrogen oxides. No further buffering. Smog formation and catalytic ozone loss are separate illustrative indices, not measured concentrations or exposure limits.',
  fields: [
    K.choice('mode', 'Atmospheric process', modes),
    K.whole('time', 'Exposure step', 6, 0, 24),
    { ...K.whole('sulfur', 'Sulfur dioxide (µmol)', 40, 0, 100), visibleWhen: (p) => !p.mode },
    {
      ...K.whole('nitrogen', 'Nitrogen oxides (µmol)', 20, 0, 100),
      visibleWhen: (p) => p.mode !== 2,
    },
    { ...K.whole('litres', 'Rain sample (L)', 10, 1, 50), visibleWhen: (p) => !p.mode },
    { ...K.whole('sun', 'UV intensity index', 80, 0, 100), visibleWhen: (p) => !!p.mode },
    { ...K.whole('voc', 'Volatile organics index', 60, 0, 100), visibleWhen: (p) => p.mode === 1 },
    {
      ...K.whole('catalyst', 'Chlorine catalyst index', 40, 0, 100),
      visibleWhen: (p) => p.mode === 2,
    },
  ],
  cases: [
    ['Rain sample', {}, 'Record rain pH after six steps.'],
    ['Long exposure', { time: 18 }, 'Compare the pH as more pollutants react.'],
  ],
  metric: 'Rain pH',
  predict: 'How does converting more sulfur dioxide affect rain acidity?',
  conclude:
    'Compare the roles of light in smog formation and ozone loss. Where is ozone protective?',
  view(p) {
    const r = atmosphere(p),
      mode = p.mode
    const metric = ['Rain pH', 'Smog index', 'Ozone remaining (%)'][mode]
    const measure = (t: number) => {
      const a = atmosphere(p, t)
      return [a.ph, a.smog, a.ozone][mode]
    }
    const extra: Record<string, string> =
      mode === 0
        ? { 'Acid equivalents (µmol)': K.fmt(r.acid) }
        : mode === 2
          ? { 'Ozone lost (%)': K.fmt(100 - r.ozone) }
          : {}
    return {
      readings: { Scenario: modes[mode], [metric]: K.fmt(measure(p.time)), ...extra },
      challenge: K.task(
        'Preserve at least 80% of stratospheric ozone after 24 steps with strong UV and some catalyst.',
        'Choose Ozone layer. Use UV 80 or higher and reduce the catalyst index to a small positive value.',
        'Less active chlorine slows catalytic loss. The chlorine is regenerated in the cycle.',
        mode === 2 && p.sun >= 80 && p.time === 24 && p.catalyst > 0 && r.ozone >= 80,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Pick name="mode" items={modes} />
          <K.Play name="exposure" param="time" value={p.time} end={24} step={1} duration={12} />
          <K.Scene height={280} label="Air chemistry above the city with adjustable exposure">
            <Sky
              rain={mode ? 0 : Math.min(100, 20 + p.litres * 2)}
              haze={mode === 1 ? r.smog : 0}
              light={mode ? p.sun : 20}
            />
            {mode === 2 && (
              <>
                <path
                  d="M8 72Q220 14 430 72"
                  stroke="#93f2e5"
                  strokeWidth={2 + r.ozone * 0.2}
                  opacity={r.ozone / 100}
                  fill="none"
                />
                {K.range(5).map((i) => (
                  <K.Arrow
                    key={i}
                    x={125 + 44 * i}
                    y={16}
                    u={125 + 44 * i}
                    v={16 + p.sun * 0.012 * (120 - r.ozone)}
                    color="#ffcc78"
                  />
                ))}
              </>
            )}
            <path d="M6 151H434V217H6Z" fill="#27445d" />
            {K.range(13).map((i) => (
              <g
                key={i}
                transform={'translate(' + (9 + i * 33) + ' ' + (145 - ((i * 17) % 48)) + ')'}
              >
                <rect width="29" height="67" fill={i % 2 ? '#213650' : '#48677d'} />
                {K.range(6).map((j) => (
                  <rect
                    key={j}
                    x={5 + (j % 2) * 12}
                    y={6 + Math.floor(j / 2) * 12}
                    width="6"
                    height="6"
                    fill="#ffe3aa"
                  />
                ))}
              </g>
            ))}
            <rect x="7" y="176" width="426" height="42" fill="#13394a" />
            <text className="light" x="220" y="202" textAnchor="middle">
              {metric} · {measure(p.time).toFixed(2)}
            </text>
            <K.Rail name="time" label="Step" value={p.time} min={0} max={24} y={250} />
          </K.Scene>
          <div className="bench-eq">
            <K.Formula
              tex={
                [
                  '\\ce{2SO2 + O2 + 2H2O -> 2H2SO4}',
                  '\\ce{NO2 + h\\nu -> NO + O}',
                  '\\ce{Cl + O3 -> ClO + O2}',
                ][mode]
              }
            />
          </div>
          {mode > 0 && (
            <div className="bench-eq">
              <K.Formula
                tex={mode === 1 ? '\\ce{O + O2 + M -> O3 + M}' : '\\ce{ClO + O -> Cl + O2}'}
              />
            </div>
          )}
          <K.Note>
            {
              [
                'Sulfur and nitrogen oxides can form sulfuric and nitric acids. Compare doubling the rain volume with halving both precursor amounts. Lower pH means more acidic rain.',
                'Sunlight splits nitrogen dioxide. A third body M carries away energy when ozone forms. Volatile organics promote net ozone buildup near the ground. Try switching off the light.',
                'Stratospheric ozone intercepts ultraviolet light. UV can release chlorine from CFCs. A chlorine atom returns after the two reactions and can destroy another ozone molecule.',
              ][mode]
            }
          </K.Note>
          <K.Trend
            includeZero={mode !== 0}
            title={metric}
            axis="Exposure step"
            max={24}
            value={p.time}
            discrete
            set={['Set exposure', 'time']}
            curves={[[modes[mode], measure]]}
          />
        </div>
      ),
    }
  },
})
