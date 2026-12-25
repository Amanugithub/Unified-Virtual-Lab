import { useContext } from 'react'
import { Edit } from '../../framework/manipulation'
function ScaleThumb({ ph }: { ph: number }) {
  const edit = useContext(Edit)
  return (
    <i
      data-handle="Solution pH"
      style={{ left: (ph / 14) * 100 + '%', touchAction: 'none', cursor: 'ew-resize' }}
      onPointerDown={(e) => {
        if (e.button !== 0 || !e.isPrimary) return
        e.stopPropagation()
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
        e.stopPropagation()
        const rect = e.currentTarget.parentElement!.getBoundingClientRect()
        const value =
          Math.round(1400 * Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))) / 100
        edit({ h: 10 ** -value })
      }}
    />
  )
}
import { fmt } from '../../framework/contracts'
import { TrialSet } from '../TrialSet'
import { Formula } from '../../framework/Math'
import { Plot } from '../../framework/Plot'
import { type Definition } from '../../framework/contracts'
import { solution, waterConstant } from './model'
const colours: Record<string, string> = {
  Red: '#bd3449',
  Blue: '#3277cc',
  Pink: '#ee6da7',
  Yellow: '#f2cb44',
  Violet: '#8245b5',
  Colourless: '#fff',
}
const neutral = (temperature: number) => ({ temperature, h: Math.sqrt(waterConstant(temperature)) })
const def: Definition = {
  id: 'SIM-CH12-02',
  activity: 'ACT-03',
  version: '1.0',
  source: 'Chemistry 12 · §§1.2.1 and 1.5.1 · Activity 1.5',
  notes:
    'Dilute aqueous model using concentration in mol/L. pH = −log₁₀[H₃O⁺] and [OH⁻] = Kw / [H₃O⁺]. Equal concentrations define neutrality. Colour transitions are illustrative and cannot determine exact pH. Only the two tabulated temperatures are supported.',
  fields: [
    {
      key: 'temperature',
      label: 'Temperature (°C)',
      min: 25,
      max: 37,
      step: 12,
      initial: 25,
      options: ['25', '37'],
    },
    { key: 'h', label: 'H₃O⁺ (mol/L)', min: 1e-14, max: 1, step: 0.01, initial: 1e-7, log: true },
  ],
  presets: [
    { label: 'Neutral 25 °C', apply: () => neutral(25) },
    { label: 'Neutral 37 °C', apply: () => neutral(37) },
    { label: 'pH 4 at 25 °C', apply: () => ({ temperature: 25, h: 1e-4 }) },
  ],
  view({ temperature, h }) {
    const { ph, kw, neutralPH, oh, poh, kind, bands } = solution(h, temperature)
    return {
      challenge: {
        goal: 'Make a solution acidic at pH 6.5, within 0.01.',
        hint: 'Use the pH scale and check the neutral point at this temperature.',
        why: 'The solution has more hydronium than hydroxide.',
        met: kind === 'Acidic' && Math.abs(ph - 6.5) <= 0.010000001,
      },
      scene: (
        <div className="chem-view">
          <div className="settings-head">
            <h2>pH {ph.toFixed(3)}</h2>
            <strong>{kind}</strong>
          </div>
          <Plot
            apply={['Set pH', (u) => ({ h: 10 ** (-14 * u) })]}
            label="pH scale"
            keys={[
              ['Drag solution', '#162f33'],
              ['Neutral', '#263531', 'dash'],
            ]}
            bounds={[0, 0, 1, 1]}
            steps={140}
            read={(u) => {
              const value = 14 * u
              const state = solution(10 ** -value, temperature)
              return (
                'pH ' +
                value.toFixed(2) +
                ' · ' +
                state.kind +
                ' · H₃O⁺ ' +
                (10 ** -value).toPrecision(3) +
                ' mol/L'
              )
            }}
          >
            <div className="scale" aria-hidden="true">
              <span className="neutral-mark" style={{ left: (neutralPH / 14) * 100 + '%' }} />
              <ScaleThumb ph={ph} />
            </div>
            <div className="settings-head">
              <small>0</small>
              <small>7</small>
              <small>14</small>
            </div>
          </Plot>
          <p className="neutral-note">
            Neutral at {temperature} °C · <b>pH {neutralPH.toFixed(3)}</b>.{' '}
            {kind === 'Neutral'
              ? 'Hydronium and hydroxide concentrations are equal.'
              : kind === 'Acidic'
                ? 'Hydronium exceeds hydroxide.'
                : 'Hydroxide exceeds hydronium.'}
            {kind !== 'Neutral' &&
              ph.toFixed(3) === neutralPH.toFixed(3) &&
              ' The displayed pH rounds to the neutral value. Classification uses unrounded concentrations.'}
          </p>
          {bands.length ? (
            <>
              <h3>Indicators at 25 °C</h3>
              {bands.map(({ name, low, high, start, end, result }) => (
                <div className="indicator" key={name}>
                  <div>
                    <b>{name}</b>
                    <small>
                      {start} <Formula tex="\to" /> {end} · pH {low.toFixed(1)}–{high.toFixed(1)}
                    </small>
                  </div>
                  <span>
                    <i
                      key={result}
                      style={{
                        background:
                          result === 'Transition'
                            ? 'linear-gradient(90deg,' + colours[start] + ',' + colours[end] + ')'
                            : colours[result],
                      }}
                    />
                    {result}
                  </span>
                </div>
              ))}
              <small>Illustrative colours · A gradient marks the transition interval.</small>
            </>
          ) : (
            <p>
              The textbook indicator intervals apply at 25 °C. Return to 25 °C to compare colours.
            </p>
          )}
          <TrialSet
            title="Find neutrality at both temperatures"
            question="Compare equal hydronium and hydroxide concentrations with a fixed pH of 7. Which sample is neutral?"
            trials={[
              ['Neutral at 25 °C', neutral(25)],
              ['Neutral at 37 °C', neutral(37)],
              ['pH 7 at 37 °C', { temperature: 37, h: 1e-7 }],
            ]}
            read={(values) => {
              const r = solution(values.h, values.temperature)
              return 'pH ' + fmt(r.ph) + ' · ' + r.kind
            }}
          />
        </div>
      ),
      readings: {
        pH: ph.toFixed(3),
        pOH: poh.toFixed(3),
        'OH⁻ (mol/L)': oh.toExponential(4),
        'Kw (mol²/L²)': kw.toExponential(1),
        Classification: kind,
        'Neutral pH': neutralPH.toFixed(3),
      },
      extraCells: {
        Indicators:
          bands.map((b) => b.name + ' · ' + b.result).join(', ') || 'Unavailable at 37 °C',
      },
    }
  },
  guide: {
    title: 'Find the neutral point',
    predict: 'Will equal ion concentrations give pH 7 at both temperatures?',
    steps: [
      'Choose Neutral 25 °C and record the reading.',
      'Choose Neutral 37 °C and record the new neutral pH.',
      'Use pH 4 at 25 °C. Compare methyl orange with bromcresol green.',
    ],
    conclude: 'Why does the neutral point shift? What can you infer from a transition colour?',
    targets: [25, 37].map((t) => ({
      label: 'Neutral ' + t + ' °C',
      accepts: ({ inputs: p }) => p.temperature === t && solution(p.h, t).kind === 'Neutral',
      summary: (row) => 'pH ' + row.cells.pH,
    })),
  },
}
export default def
