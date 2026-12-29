import * as K from '../workshop/instruments'
import { fountain } from './models'
import './process.css'
export default K.investigation({
  activity: 'ACT-118',
  source: 'Chemistry 12 §3.3.1 · Experiment 3.2, Figures 3.6a–b',
  notes:
    'Virtual demonstration. Model time is normalized. The rigid chamber starts at 100 kPa. Water contact removes ammonia exponentially from the gas phase. Water inflow lags the ideal isothermal volume response. A vent equalizes pressure instantly. Pink indicates a basic solution qualitatively. Solubility limits, heat and actual pH are omitted.',
  fields: [
    K.whole('ammonia', 'Initial ammonia (%)', 80, 0, 95),
    K.whole('lift', 'Liquid head (kPa)', 5, 0, 30),
    K.choice('vent', 'Air vent', ['Closed', 'Open']),
    K.field('time', 'Elapsed model time', 6, 0, 18, 0.1),
  ],
  cases: [
    ['Sealed chamber', {}, 'Record liquid volume and gas pressure.'],
    ['Open vent', { vent: 1 }, 'Compare the pressure and liquid level.'],
  ],
  metric: 'Chamber filled (%)',
  predict: 'Can ammonia dissolve without making the fountain rise?',
  conclude: 'Why can the pressure rise again even as more ammonia leaves the gas phase?',
  view(p) {
    const r = fountain(p),
      y = 195 - r.fill * 1.72,
      jet = Math.min(30, r.drive * 1.6)
    return {
      readings: {
        'Chamber filled (%)': K.fmt(r.fill),
        'Gas pressure (kPa)': K.fmt(r.pressure),
        'Driving pressure (kPa)': K.fmt(r.drive),
        'Initial gas dissolved (%)': K.fmt(r.dissolved),
        Solution: r.dissolved ? 'Basic' : 'No ammonia absorbed',
      },
      challenge: K.task(
        'Fill over 75% of the chamber while maintaining at least 10 kPa of liquid head.',
        'Use an ammonia-rich mixture, close the vent and let the response approach its limit.',
        'Removing more gas leaves room for more incoming water, even with a pressure penalty.',
        p.lift >= 10 && r.fill > 75,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Play name="fountain" param="time" value={p.time} end={18} step={0.1} duration={12} />
          <K.Scene label="Water rises into the chamber as ammonia dissolves" height={331}>
            <defs>
              <clipPath id="fountain-chamber">
                <rect x="49" y="23" width="167" height="172" rx="25" />
              </clipPath>
            </defs>
            <g clipPath="url(#fountain-chamber)">
              <rect x="49" y="23" width="167" height="172" fill="#244962" />
              {K.range(Math.round(36 * (p.vent ? 1 : 1 - r.dissolved / 100))).map((i) => (
                <circle
                  key={i}
                  cx={61 + ((i * 47) % 143)}
                  cy={29 + ((i * 23) % 150) * (1 - r.fill / 100)}
                  r="2.4"
                  fill="#b1f5e7"
                />
              ))}
              <rect x="49" y={y} width="167" height={195 - y} fill="#e68abc" />
              {jet > 0 &&
                y > 73 &&
                [-1, 1].map((d) => (
                  <path
                    key={d}
                    d={
                      'M133 73Q' +
                      (133 + d * 14) +
                      ' ' +
                      (73 - jet * 1.55) +
                      ' ' +
                      (133 + d * 53) +
                      ' ' +
                      Math.min(195, y + 12)
                    }
                    fill="none"
                    stroke="#ffd2e8"
                    strokeWidth="4"
                    className="industrial-flow"
                  />
                ))}
            </g>
            <rect
              x="49"
              y="23"
              width="167"
              height="172"
              rx="25"
              stroke="#83a6b4"
              fill="none"
              strokeWidth="5"
            />
            <path d="M216 63H245" stroke="#7095a9" strokeWidth="8" />
            <circle cx="242" cy="63" r="7" fill={p.vent ? '#30be99' : '#d46f51'} />
            <path d="M23 218V256H241V218" stroke="#7095a9" strokeWidth="5" fill="none" />
            <rect x="26" y="226" width="212" height="27" fill="#6cbbe1" />
            <path d="M133 246V73" stroke="#cce8ef" strokeWidth="13" />
            <path
              d="M133 246V73"
              stroke="#3387be"
              strokeWidth="6"
              className={jet ? 'industrial-flow' : ''}
            />
            <K.Text x={335} y={45}>
              {p.vent ? 'Vent open' : 'Sealed'}
            </K.Text>
            <K.Text x={335} y={84}>
              {r.pressure.toFixed(2)} kPa
            </K.Text>
            <K.Text x={335} y={123}>
              {r.fill.toFixed(1)}% full
            </K.Text>
            <K.Text x={335} y={169}>
              {p.vent ? 'Equalized' : r.drive > 0.1 ? 'Water flowing' : 'Near balance'}
            </K.Text>
            <K.Text x={335} y={241}>
              Outside 100 kPa
            </K.Text>
            <K.Rail name="ammonia" label="NH₃ %" value={p.ammonia} min={0} max={95} y={297} />
          </K.Scene>
          <K.Actions
            items={[
              [p.vent ? 'Close vent' : 'Open air vent', { vent: 1 - p.vent }],
              ['Air only', { ammonia: 0 }],
              ['Rich mixture', { ammonia: 95 }],
            ]}
          />
          <div className="bench-eq">
            <K.Formula tex="\ce{NH3 + H2O <=> NH4+ + OH-}" />
          </div>
          <K.Note>
            Water absorbs ammonia.{' '}
            {p.vent
              ? 'Air replaces the dissolved gas, preventing a sustained pressure difference.'
              : 'The outside pressure pushes water in when it exceeds the gas pressure plus the liquid head. Pink represents an alkaline indicator response.'}{' '}
            Each change replays the trial from its initial state.
          </K.Note>
          <K.Trend
            title="Pressure (kPa)"
            axis="Model time"
            max={18}
            value={p.time}
            set={['Inspect time', 'time']}
            curves={[
              ['Gas', (x) => fountain(p, x).pressure],
              ['Driving pressure', (x) => fountain(p, x).drive],
              ['Outside', () => 100],
            ]}
          />
        </div>
      ),
    }
  },
})
