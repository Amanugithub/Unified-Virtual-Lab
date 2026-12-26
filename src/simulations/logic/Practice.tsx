import { AnswerOrbit } from '../../framework/LabOrbit'
import { useRef, useState } from 'react'
import { BookOpen, X } from 'lucide-react'
import { Formula } from '../../framework/Math'
import { Circuit, SymbolGate } from './Circuit'
import {
  cases,
  examples,
  formula,
  gateNames,
  parseTree,
  signal,
  trace,
  rules,
  type Gate,
} from './tree'

const lessons = [
  {
    title: '5.1',
    figure: 0,
    hint: 'The lower wire carries B directly to D. Find C with OR, then combine C and D with AND.',
    why: 'When B is 0, AND blocks the output. When B is 1, OR is already 1. Q always follows B.',
  },
  {
    title: '5.2',
    figure: 1,
    hint: 'For C, invert B. For D, invert the result of OR. The output circle on AND inverts the final result.',
    why: 'Only 00 makes both C and D high. NAND therefore gives the same final column as OR.',
  },
  {
    title: '5.3',
    gate: 'NAND',
    hint: 'Find the single row with a low output. Which basic gate would give the opposite column?',
    why: 'Only 11 gives 0. Both tables in the supplied Figure 5.33 show this pattern.',
  },
  {
    title: 'Extra',
    gate: 'NOR',
    hint: 'Find the one input pair where the output is high.',
    why: 'Only 00 gives 1. This extra table contrasts NOR with the duplicated NAND example.',
  },
  {
    title: 'Q16',
    figure: 2,
    gate: 'AND',
    hint: 'Trace the two output circles. Each one reverses the previous value.',
    why: 'Two inversions cancel, leaving the AND operation.',
  },
  {
    title: 'Q17',
    figure: 3,
    gate: 'NAND',
    hint: 'Invert A and B separately, then apply OR. When are both inverted inputs 0?',
    why: 'Only 11 gives 0. This is De Morgan’s law, with the same output as NAND.',
  },
] as const
type Attempt = { entries: Record<string, number>; choice?: Gate; checked: boolean; done: boolean }
const blank: Attempt = { entries: {}, checked: false, done: false }
function Exercise({
  index,
  advance,
  attempt,
  save,
}: {
  index: number
  advance: () => void
  attempt: Attempt
  save: (next: Attempt) => void
}) {
  const item = lessons[index]
  const diagram = 'figure' in item ? examples[item.figure] : undefined
  const root = parseTree(diagram?.code ?? ('gate' in item ? item.gate + ' A B' : ''))
  const columns = trace(root)
  const { entries, choice, checked, done } = attempt
  const [hint, show] = useState(false)
  const missing = diagram ? 4 * columns.length - Object.keys(entries).length : 0
  const wrong = diagram
    ? cases.flatMap(([a, b], i) =>
        columns
          .filter((c) => entries[i + c.name] !== signal(c.node, a, b))
          .map((c) => ({ a, b, ...c })),
      )
    : []
  const correct = !wrong.length && (!('gate' in item) || choice === item.gate)
  const first = wrong[0]
  return (
    <>
      <h3>
        {diagram
          ? 'Complete the signal table · Fig. ' + diagram.label
          : index === 2
            ? 'Name the gate · Fig. 5.33'
            : 'Name the gate · Extra comparison'}
      </h3>
      {diagram && (
        <>
          <div
            role="img"
            aria-label={columns
              .map(({ node, name }) => name + ' equals ' + formula(node))
              .join('. ')}
          >
            <Circuit root={root} />
          </div>
          <p>
            Tap each blank to set 0, then tap again for 1. Repeated input letters carry the same
            signal.
          </p>
        </>
      )}
      <table aria-label="Practice table">
        <thead>
          <tr>
            <th>A</th>
            <th>B</th>
            {columns.map((c) => (
              <th key={c.name}>{c.name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {cases.map(([a, b], i) => (
            <tr key={i}>
              <td>{a}</td>
              <td>{b}</td>
              {columns.map((c) => {
                const id = i + c.name,
                  answer = signal(c.node, a, b),
                  bit = entries[id]
                return (
                  <td key={id}>
                    {diagram ? (
                      <button
                        aria-label={c.name + ' for ' + a + b + ', ' + (bit ?? 'blank')}
                        aria-invalid={checked && bit !== answer}
                        data-correct={checked && bit === answer}
                        onClick={() => {
                          save({
                            ...blank,
                            choice,
                            entries: { ...entries, [id]: bit === 0 ? 1 : 0 },
                          })
                        }}
                      >
                        {bit ?? '?'}
                        {checked && (bit === answer ? ' ✓' : ' ×')}
                      </button>
                    ) : (
                      answer
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {'gate' in item && (
        <>
          <p>Which single gate matches the output for all four rows?</p>
          <div className="gate-options">
            {gateNames
              .filter((g) => g !== 'NOT')
              .map((g) => (
                <button
                  key={g}
                  aria-pressed={choice === g}
                  onClick={() => {
                    save({ ...blank, entries, choice: g })
                  }}
                >
                  <SymbolGate op={g} />
                  {g}
                </button>
              ))}
          </div>
        </>
      )}
      <div className="lesson-feedback" role="status">
        {checked && <AnswerOrbit correct={done} />}
        {checked ? (
          done ? (
            <>
              <strong>Correct. </strong>
              {item.why}
              <div>
                <Formula tex={columns.at(-1)!.name + '=' + formula(root, true)} />
              </div>
            </>
          ) : first ? (
            <>
              Check {first.name} at {first.a}
              {first.b}.{' '}
              {first.node.op === 'A' || first.node.op === 'B'
                ? 'Copy the input bit.'
                : rules[first.node.op]}
            </>
          ) : (
            <>Check your gate. {choice && rules[choice]}</>
          )
        ) : missing ? (
          missing + ' cells left.'
        ) : 'gate' in item && !choice ? (
          'Choose a gate.'
        ) : (
          'Ready to check.'
        )}
      </div>
      {hint && !done && <p>{item.hint}</p>}
      <div className="builder-top">
        <button
          onClick={() => {
            save(blank)
            show(false)
          }}
        >
          Retry
        </button>
        {!done && <button onClick={() => show(!hint)}>{hint ? 'Hide hint' : 'Hint'}</button>}
        {done ? (
          <button className="primary" onClick={advance}>
            {index === lessons.length - 1 ? 'Finish practice' : 'Next activity'}
          </button>
        ) : (
          <button
            className="primary"
            disabled={!!missing || ('gate' in item && !choice)}
            onClick={() => save({ ...attempt, checked: true, done: correct })}
          >
            Check answers
          </button>
        )}
      </div>
    </>
  )
}
export function usePractice() {
  const modal = useRef<HTMLDialogElement>(null)
  const [attempts, record] = useState(() => lessons.map(() => blank))
  const [index, setIndex] = useState(0)
  function go(i: number) {
    setIndex(i)
    modal.current?.scrollTo(0, 0)
  }
  return (
    <>
      <button className="practice-start" onClick={() => modal.current?.showModal()}>
        <BookOpen size={16} />
        Textbook practice
      </button>
      <dialog ref={modal} className="logic-practice" aria-label="Textbook practice">
        <div className="builder-top">
          <strong>Physics 12 · 5.6</strong>
          <span>
            {attempts.filter((a) => a.done).length} of {lessons.length} solved
          </span>
          <button aria-label="Close practice" onClick={() => modal.current?.close()}>
            <X size={18} />
          </button>
        </div>
        <div className="lesson-picker">
          {lessons.map((l, i) => (
            <button
              key={l.title}
              aria-label={l.title}
              aria-pressed={index === i}
              onClick={() => go(i)}
            >
              {l.title}
              {attempts[i].done ? ' ✓' : ''}
            </button>
          ))}
        </div>
        <Exercise
          key={index}
          index={index}
          attempt={attempts[index]}
          save={(next) => record(attempts.map((a, i) => (i === index ? next : a)))}
          advance={() => {
            if (index === lessons.length - 1) {
              modal.current?.close()
              go(0)
            } else go(index + 1)
          }}
        />
      </dialog>
    </>
  )
}
