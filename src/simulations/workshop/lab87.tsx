import * as K from './bench'
import * as M from './chemistry'
export default K.investigation({
  activity: 'ACT-87',
  source: 'Chemistry 12 §3.4.9 · Experiments 3.6–3.7',
  notes:
    'Teaching model for one litre. Each divalent ion removes two soap anions. Ideal detergent resists precipitation. The aggregation threshold and removal rate are illustrative, with only micelle-assisted cleaning included.',
  fields: [
    K.field('dose', 'Surfactant (mmol)', 10, 0, 30, 0.1),
    K.choice('kind', 'Cleaner', ['Soap', 'Detergent']),
    K.field('hardness', 'Divalent ions (mmol)', 3, 0, 10, 0.1),
    K.field('cmc', 'Aggregation threshold (mmol/L)', 2, 1, 5, 0.1),
    K.field('oil', 'Initial oil (g)', 2, 1, 5, 0.1),
    K.field('time', 'Mixing time (s)', 30, 0, 120, 0.1),
  ],
  cases: [
    ['Hard water soap', {}, 'Observe the sediment and count the lost soap equivalents.'],
    [
      'Hard water detergent',
      { kind: 1 },
      'Compare the mass of oil dispersed after equal mixing time.',
    ],
  ],
  metric: 'Free surfactant (mmol)',
  predict: 'In hard water, how does replacing soap with detergent change the soluble amount?',
  conclude: 'How does softening the water affect the comparison?',
  view(p) {
    const r = M.wash(p),
      radius = 46 * Math.sqrt(1 - r.fraction),
      n = Math.min(22, Math.floor(r.free * 3))
    return {
      readings: {
        'Free surfactant (mmol)': K.fmt(r.free),
        'Soap lost (mmol)': K.fmt(r.precipitate),
        'Above threshold (mmol)': K.fmt(r.excess),
        'Oil dispersed (g)': K.fmt(r.removed),
        'Dispersed (%)': K.fmt(r.fraction * 100),
      },
      challenge: K.task(
        'Disperse over 90% with soap in water containing at least 4 mmol of divalent ions.',
        'Replace the lost soap and allow more time for mixing.',
        'Only surfactant above the threshold drives this model’s removal.',
        !p.kind && p.hardness >= 4 && r.fraction > 0.9,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Scene label="Oil surrounded by surfactant tails with heads in water" height={263}>
            <rect x="15" y="10" width="410" height="193" rx="20" fill="#c9ebe9" />
            <circle cx="135" cy="99" r={radius} fill="#d8903e" />
            {K.range(n).map((i) => (
              <g key={i} transform={'translate(135 99) rotate(' + (360 * i) / n + ')'}>
                <path
                  d={'M' + radius + ' 0l6 -3 6 5 6 -5 6 3'}
                  stroke="#a75a22"
                  fill="none"
                  strokeWidth="3"
                />
                <circle cx={radius + 24} r="5" fill={K.green} />
              </g>
            ))}
            {K.range(Math.round(12 * r.fraction)).map((i) => (
              <g
                key={i}
                transform={
                  'translate(' +
                  (259 + (i % 4) * 40) +
                  ' ' +
                  (44 + 42 * Math.floor(i / 4) + 4 * Math.sin(p.time / 7 + i)) +
                  ')'
                }
              >
                <circle r="10" fill="#e39d4d" />
                <circle r="14" fill="none" stroke={K.green} strokeWidth="4" strokeDasharray="4 3" />
              </g>
            ))}
            {K.range(Math.ceil(r.precipitate * 3)).map((i) => (
              <circle
                key={i}
                cx={31 + ((i * 59) % 370)}
                cy={193 - (i % 3) * 4}
                r="4"
                fill="#967f69"
              />
            ))}
            <K.Rail label="Dose" name="dose" min={0} max={30} value={p.dose} y={234} />
          </K.Scene>
          <p>
            Green heads face water. Tails touch the oil. Brown sediment represents soap lost to hard
            water.
          </p>
          <small>Playback runs at 10× speed.</small>
          <K.Play duration={12} name="Mixing" param="time" value={p.time} end={120} step={0.1} />
          <K.Actions
            items={[
              ['Soften water', { hardness: 0 }],
              ['Add calcium', { hardness: 6 }],
            ]}
          />
          <K.Trend
            title="Oil dispersed (%)"
            axis="Dose (mmol)"
            max={30}
            value={p.dose}
            set={['Add cleaner', 'dose']}
            curves={[
              ['Selected cleaner', (x) => 100 * M.wash(p, x).fraction],
              ['Soft water', (x) => 100 * M.wash({ ...p, hardness: 0 }, x).fraction],
            ]}
          />
          <K.Explain
            title="Where does soap come from?"
            tex="\mathrm{Fat}+3NaOH\to\mathrm{Glycerol}+3RCOONa"
          >
            Hydrolysis breaks three ester bonds per triglyceride molecule. Concentrated salt reduces
            soap solubility and separates it from aqueous glycerol. Compare this with insoluble
            calcium soap forming in hard water.
          </K.Explain>
          <K.Explain
            title="Connect the model"
            tex={'2RCOO^-+Ca^{2+}\\rightarrow (RCOO)_2Ca\\downarrow'}
          >
            Divalent ions bind pairs of soap anions. More dissolved surfactant remains available to
            form aggregates with the ideal detergent.
          </K.Explain>
        </div>
      ),
    }
  },
})
