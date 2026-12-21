import { useContext, useState } from 'react'
import { Edit } from '../framework/manipulation'
import type { Inputs } from '../framework/contracts'
import './investigations/explore.css'

type Trial = [label: string, changes: Inputs]
export function TrialSet({
  title,
  question,
  trials,
  read,
}: {
  title: string
  question: string
  trials: Trial[]
  read: (changes: Inputs) => string
}) {
  const edit = useContext(Edit)
  const [shown, show] = useState(false)
  return (
    <details className="explore-kit trial-set">
      <summary>{title}</summary>
      <p>{question}</p>
      <small>Choose a trial to apply it to the lab. Record the result before switching.</small>
      <div className="presets">
        <button aria-expanded={shown} onClick={() => show(!shown)}>
          {shown ? 'Hide predictions' : 'Show model predictions'}
        </button>
      </div>
      {trials.map(([label, changes]) => (
        <div className="kit-row" key={label}>
          <button onClick={() => edit(changes)}>{label}</button>
          {shown && <span>{read(changes)}</span>}
        </div>
      ))}
    </details>
  )
}
