import { useState } from 'react'
import { cases, signal, trace, type Node } from './tree'
const tasks = [
  {
    label: 'Dry soil',
    goal: 'A moisture sensor sends 1 when wet. Turn the pump on only when dry, regardless of B.',
    bits: '1100',
    hint: 'Invert A. You do not need B.',
  },
  {
    label: 'Two switches',
    goal: 'Light a lamp when either switch or both switches are on. Use only NAND gates.',
    bits: '0111',
    only: 'NAND',
    hint: 'A NAND with both inputs tied to A inverts A. Invert each input separately before the final NAND.',
  },
  {
    label: 'Both switches',
    goal: 'Light the lamp only when both switches are on. Use only NOR gates.',
    bits: '0001',
    only: 'NOR',
    hint: 'Use two NOR gates as inverters, then send their outputs to another NOR.',
  },
]
export function Challenge({
  root,
  inspect,
}: {
  root: Node
  inspect: (a: number, b: number) => void
}) {
  const [index, choose] = useState(0)
  const [hint, toggle] = useState(false)
  const task = tasks[index]
  const output = cases.map(([a, b]) => signal(root, a, b)).join('')
  const wrong = cases.findIndex((_, i) => task.bits[i] !== output[i])
  const invalid =
    task.only && trace(root).some(({ node }) => node.children.length && node.op !== task.only)
  return (
    <details className="challenges">
      <summary>Build a circuit from a challenge</summary>
      <div className="load-circuit">
        {tasks.map((item, i) => (
          <button
            key={item.label}
            aria-pressed={index === i}
            onClick={() => {
              choose(i)
              toggle(false)
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p>{task.goal}</p>
      <div className="challenge-pairs">
        {cases.map(([a, b], i) => (
          <button
            key={i}
            onClick={() => inspect(a, b)}
            aria-label={'Trace inputs ' + a + b}
            data-match={task.bits[i] === output[i]}
          >
            <b>
              {a}
              {b} {task.bits[i] === output[i] ? '✓' : '×'}
            </b>{' '}
            Goal {task.bits[i]} · Got {output[i]}
          </button>
        ))}
      </div>
      <p role="status">
        {invalid
          ? 'Use only ' + task.only + ' gates and the inputs.'
          : wrong === -1
            ? 'Solved. All four rows match.'
            : 'Trace ' + cases[wrong].join('') + ' to see why the output differs.'}
      </p>
      <button onClick={() => toggle(!hint)}>{hint ? 'Hide tip' : 'Show tip'}</button>
      {hint && <p>{task.hint}</p>}
    </details>
  )
}
