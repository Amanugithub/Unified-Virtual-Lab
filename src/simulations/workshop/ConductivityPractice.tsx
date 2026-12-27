import { useState } from 'react'

const groups = [
  'Metallic conductor',
  'Strong electrolyte',
  'Weak electrolyte',
  'Non-electrolyte solute',
  'Water control',
]
const samples: [string, number, string][] = [
  ['Copper wire', 0, 'Mobile electrons carry charge in the solid.'],
  ['Salt solution', 1, 'Dissolved sodium chloride separates into mobile sodium and chloride ions.'],
  [
    'Distilled water',
    4,
    'Water forms very few ions on its own. It conducts very poorly. Dissolved impurities can change the result.',
  ],
  [
    'Acetic acid solution',
    2,
    'Only some acid molecules donate protons to water. The ions carry current.',
  ],
  [
    'Magnesium ribbon',
    0,
    'Electrons move in the metal. A surface oxide can make electrical contact poor.',
  ],
  [
    'Sugar solution',
    3,
    'Sucrose dissolves as neutral molecules. It supplies no extra charge carriers.',
  ],
  [
    'Sulfuric acid solution',
    1,
    'The first proton transfers essentially completely to water. The second step is partial.',
  ],
  ['Iron nail', 0, 'Mobile electrons conduct through the metal. Rust can interfere with contact.'],
]
export function ConductivityPractice() {
  const [index, select] = useState(0)
  const [answers, set] = useState<Record<number, number>>({})
  const [name, group, why] = samples[index]
  const answer = answers[index]
  const score = samples.filter(([, g], i) => answers[i] === g).length
  return (
    <details className="lab-task">
      <summary>Experiment 2.1 · Classify eight samples</summary>
      <p>
        Which materials carry a current? The book compares solids, distilled water and 1 mol/L
        solutions. This classification is qualitative. The meter above uses dilute solutions and
        hydrochloric acid as its strong acid.
      </p>
      <strong>
        {index + 1} of {samples.length} · {name}
      </strong>
      <div className="presets">
        {groups.map((label, i) => (
          <button
            key={label}
            aria-label={'Classify as ' + label}
            aria-pressed={i === answer}
            onClick={() => set({ ...answers, [index]: i })}
          >
            {label}
          </button>
        ))}
      </div>
      <p role="status">
        {answer === undefined
          ? 'Think about which charged particles can move.'
          : answer === group
            ? 'Correct. ' + why
            : 'Try again. ' + why}
      </p>
      <div className="presets">
        <button disabled={!index} onClick={() => select(index - 1)}>
          Previous sample
        </button>
        <button disabled={index === samples.length - 1} onClick={() => select(index + 1)}>
          Next sample
        </button>
        <button
          onClick={() => {
            select(0)
            set({})
          }}
        >
          Restart practice
        </button>
      </div>
      <small>
        {score} of {samples.length} classified correctly
      </small>
    </details>
  )
}
