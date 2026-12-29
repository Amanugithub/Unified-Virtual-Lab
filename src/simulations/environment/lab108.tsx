import * as K from '../workshop/instruments'
import { nitrogen } from './models'
import { Sky } from './sky'
export default K.investigation({
  activity: 'ACT-108',
  source: 'Chemistry 12 §§3.3.3, 5.1.2 · Activity 5.3 and Figure 5.7',
  notes:
    'Follow one tagged nitrogen input over 30 days. Illustrative daily fractions move nitrogen through mineralization, nitrification, plant uptake, litter return, runoff, leaching and denitrification. Rain and cover are constant indices. Only nitrate is absorbed or exported here. External inputs and fixation are excluded.',
  fields: [
    K.choice('source', 'Initial nitrogen form', ['Ammonium', 'Organic matter', 'Nitrate']),
    K.whole('dose', 'Nitrogen input (kg N/ha)', 100, 10, 200),
    K.whole('rain', 'Rainfall index', 30, 0, 100),
    K.whole('cover', 'Plant cover (%)', 50, 0, 100),
    K.whole('day', 'Elapsed days', 14, 0, 30),
  ],
  cases: [
    ['Half cover', {}, 'Record the amount of nitrogen reaching water.'],
    ['Full cover', { cover: 100 }, 'Compare water losses at the same rainfall.'],
  ],
  metric: 'Water loss (kg N/ha)',
  predict: 'Does nitrate reach the stream sooner than organic nitrogen?',
  conclude:
    'How do plants and water compete for nitrogen? Trace what happens to nitrogen returned in litter.',
  view(p) {
    const r = nitrogen(p),
      height = 12 + Math.min(44, r.plants * 0.6)
    return {
      readings: {
        'Water loss (kg N/ha)': K.fmt(r.water),
        'Plant N (kg/ha)': K.fmt(r.plants),
        'Stream N (kg/ha)': K.fmt(r.stream),
        'Groundwater N (kg/ha)': K.fmt(r.ground),
        'Atmosphere N (kg/ha)': K.fmt(r.air),
        'Soil N (kg/ha)': K.fmt(r.organic + r.nitrate + r.ammonium),
      },
      challenge: K.task(
        'Keep more nitrogen in plants than is lost to water after 30 days of heavy rain.',
        'Raise rainfall to at least 70 and increase plant cover.',
        'Roots compete for dissolved nitrate and vegetation reduces surface runoff.',
        p.day === 30 && p.rain >= 70 && r.plants > r.water,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Play name="nitrogen cycle" param="day" value={p.day} end={30} step={1} duration={12} />
          <K.Scene
            height={282}
            label="Rain falling on a planted slope above a stream and groundwater"
          >
            <Sky rain={p.rain} />
            <path d="M6 131Q193 119 310 169H434V217H6Z" fill="#794f42" />
            <path d="M6 131Q193 119 310 169" fill="none" stroke="#92c368" strokeWidth="8" />
            {K.range(Math.round(p.cover / 10)).map((i) => (
              <g
                key={i}
                transform={'translate(' + (24 + 25 * i) + ' ' + (129 + 0.21 * i * i) + ')'}
              >
                <path d={'M0 0v-' + height} stroke="#9ae465" strokeWidth="3" />
                <path
                  d="M0 0Q-17 -2 -15 -14Q0 -13 0 0Q0 -15 15 -18Q14 -2 0 0"
                  transform={'translate(0 ' + -height * 0.56 + ')'}
                  fill="#bcf283"
                />
                <path d="M0 4L-6 28M0 4L7 21" stroke="#e6c188" fill="none" />
              </g>
            ))}
            <path d="M6 190H434V216H6ZM290 161H434V194H332Z" fill="#20608c" />
            <K.Arrow x={235} y={131} u={301} v={154} color="#c5efff" />
            <K.Arrow x={176} y={154} u={176} v={190} color="#c5efff" />
            <text className="light" x="115" y="35">
              Day {p.day}
            </text>
            <text className="light" x="20" y="208">
              Leached {r.ground.toFixed(1)}
            </text>
            <text className="light" x="310" y="182">
              Runoff {r.stream.toFixed(1)}
            </text>
            <K.Rail name="cover" label="Cover %" value={p.cover} min={0} max={100} y={250} />
          </K.Scene>
          <K.Actions
            items={[
              ['Bare soil', { cover: 0 }],
              ['Storm', { rain: 90 }],
              ['Replant', { cover: 100 }],
              ['Dry spell', { rain: 0 }],
            ]}
          />
          <K.Note>
            Organic nitrogen becomes ammonium, then nitrate.{' '}
            {p.rain
              ? 'Runoff reaches surface water. Leaching carries nitrate below roots. Excess nutrients in water can encourage algal blooms.'
              : 'Without rain the model stops both water pathways. Plant uptake and denitrification continue.'}{' '}
            Compare the pools in kg N/ha.
          </K.Note>
          <K.Bars
            items={[
              ['Organic', r.organic],
              ['Ammonium', r.ammonium],
              ['Nitrate', r.nitrate],
              ['Plants', r.plants],
              ['Water', r.water],
              ['Air', r.air],
            ]}
            ceiling={p.dose}
          />
          <K.Trend
            title="Nitrogen (kg N/ha)"
            axis="Day"
            max={30}
            discrete
            value={p.day}
            set={['Show day', 'day']}
            curves={[
              ['Plants', (d) => nitrogen(p, d).plants],
              ['Water', (d) => nitrogen(p, d).water],
              ['Nitrate', (d) => nitrogen(p, d).nitrate],
            ]}
          />
        </div>
      ),
    }
  },
})
