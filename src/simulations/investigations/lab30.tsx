import { Diagram } from '../../framework/Diagram'
import { blind } from './Assay'
import { fmt } from '../../framework/contracts'
import { Chart } from '../../framework/Chart'
import { Handle } from '../../framework/Handle'
import { choice } from '../math'
import { indicators } from '../ph/model'
import { titrate } from './chemistry'
import { field, investigation, Actions } from './shared'
const normal = investigation({
  activity: 'ACT-30',
  source: 'Chemistry 12 §§1.5.2–1.5.3 · Experiment 1.1',
  notes:
    'Ideal strong hydrochloric acid and sodium hydroxide at 25 °C. Volumes add. Charge balance includes water near neutral pH. Indicator colours are schematic over textbook ranges. The plotted curve is calculated. Only the added volume changes when dispensing.',
  fields: [
    field('added', 'Base added (mL)', 9, 0, 50, 0.01),
    field('acid', 'Acid (mol/L)', 0.1, 0.05, 0.2, 0.01),
    field('volume', 'Acid volume (mL)', 10, 5, 12.5, 0.1),
    field('base', 'Base (mol/L)', 0.1, 0.05, 0.2, 0.01),
    choice('indicator', 'Indicator', ['Phenolphthalein', 'Methyl orange']),
  ],
  cases: [
    ['Before equivalence', {}, 'Record the acid excess. Add small amounts and watch the flask.'],
    ['Equal moles', { added: 10 }, 'Record pH, then add 0.05 mL. Compare both indicators.'],
  ],
  metric: 'pH',
  predict: 'Will the first hint of pink appear exactly at neutral pH?',
  conclude:
    'Use the equivalence volume to infer the acid concentration. Why might the colour endpoint differ?',
  view({ acid, volume, base, added, indicator }) {
    const sample = (v: number) => titrate(acid, volume, base, v)
    const { eq, ph, phase } = sample(added)
    const [, low, high, start, end] = indicators[indicator ? 1 : 5]
    const color = ph < low ? start : ph > high ? end : 'Transition'
    const ink = indicator
      ? ph < low
        ? '#d74342'
        : ph > high
          ? '#f3cf45'
          : '#ed8029'
      : ph < low
        ? '#cde5ee'
        : ph > high
          ? '#dc3189'
          : '#efa5c8'
    const values = [
      ...new Set([
        ...Array.from({ length: 201 }, (_, i) => i / 4),
        ...[-1, -0.1, -0.01, -0.001, -0.0001, 0, 0.0001, 0.001, 0.01, 0.1, 1].map((v) => v + eq),
        added,
      ]),
    ]
      .filter((v) => v >= 0 && v <= 50)
      .sort((a, b) => a - b)
    const h = 32 + added * 2.6
    const depth = 9 + (volume + added) * 0.65
    return {
      challenge: {
        goal: 'Turn phenolphthalein pink using less than 0.1 mL excess base.',
        hint: 'Approach equal moles, then add a single small drop.',
        why: 'A tiny excess of base can cause a large pH change.',
        met: indicator === 0 && color === 'Pink' && added > eq && added - eq < 0.1 - 1e-10,
      },
      scene: (
        <div className="math-view">
          <strong>Drag the burette level or add a drop</strong>
          <Diagram
            className="plane"
            viewBox="0 0 440 222"
            role="img"
            aria-label="Burette and flask showing indicator colour"
          >
            <rect width="440" height="222" rx="20" fill="var(--night-inset, #f1f7f5)" />
            <path d="M78 12V175L90 194 102 175V12" stroke="#355453" fill="white" strokeWidth="3" />
            <rect x="80" y={h} width="20" height={175 - h} fill="#63c3d4" />
            {[0, 10, 20, 30, 40, 50].map((v) => (
              <g key={v}>
                <path d={'M102 ' + (32 + v * 2.6) + 'h13'} stroke="#385458" />
                <text x="120" y={37 + v * 2.6}>
                  {v} mL
                </text>
              </g>
            ))}
            <Handle
              label="Added volume"
              x={90}
              y={h}
              move={(_, y) => ({ added: (y - 32) / 2.6 })}
            />
            <path
              d="M276 56V98L221 184Q213 200 233 200H361Q381 200 373 184L318 98V56"
              fill="white"
              stroke="#456766"
              strokeWidth="3"
            />
            <path
              d={`M225 186L${225 + (depth - 9) * 0.63} ${195 - depth}H${369 - (depth - 9) * 0.63}L369 186Q373 197 360 197H234Q221 197 225 186`}
              fill={ink}
            />
            <text x="297" y="32" textAnchor="middle">
              {color} · pH {fmt(ph)}
            </text>
          </Diagram>
          <Actions
            items={[
              ['Add 1 mL', { added: Math.min(50, added + 1) }],
              ['Add 0.05 mL', { added: Math.min(50, added + 0.05) }],
              ['Step back 0.05 mL', { added: Math.max(0, added - 0.05) }],
              ['Fresh acid sample', { added: 0 }],
            ]}
          />
          <Chart
            title="pH"
            xLabel="Base added (mL)"
            x={[0, 50]}
            y={[0, 14]}
            lines={[{ name: 'Titration curve', points: values.map((x) => [x, sample(x).ph]) }]}
            marker={[added, ph]}
            apply={['Dispense to volume', (added) => ({ added })]}
          />
          <small>
            Indicator transition from pH {low} to {high}.{' '}
            {color === 'Colourless' ? 'Pale blue marks clear liquid.' : ''}
          </small>
        </div>
      ),
      readings: {
        pH: fmt(ph),
        Phase: phase,
        'Indicator colour': color,
        'Equivalence (mL)': fmt(eq),
        'Acid amount (mmol)': fmt(acid * volume),
        'Base amount (mmol)': fmt(base * added),
      },
    }
  },
})
export default { ...normal, custom: blind }
