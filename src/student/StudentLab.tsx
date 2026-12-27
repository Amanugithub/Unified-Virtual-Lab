import { AnswerOrbit } from '../framework/LabOrbit'
import { useState } from 'react'
import { Link } from 'react-router'
import { Medal } from './Medal'
import { useSummary } from './useSummary'
import { catalogue, subjects, type Subject } from '../simulations/catalogue'
import { BookOpenCheck, NotebookPen } from 'lucide-react'
import type { Definition, Session } from '../framework/contracts'
import { problem, useStudent } from './store'
type Question = { question: string; options: string[] }
type Result = { passed: boolean; feedback: string }
function CheckProgress({ lab, quiz }: { lab: string; quiz: boolean }) {
  const { data } = useSummary()
  const score = data?.mastery.find((m) => m.lab === lab)?.score
  const subject = catalogue.find((l) => l.id === lab)?.pairs[0][0] as Subject
  if (!score) return null
  return (
    <Link to={'/discoveries?subject=' + subject} className="check-progress">
      <Medal id={score === 2 ? subject : 'answer'} earned />
      <span>
        {score === 2
          ? 'Lab mastered · ' + subjects[subject]
          : '1 of 2 checks passed · Try the ' + (quiz ? 'challenge' : 'quiz') + ' next'}
      </span>
    </Link>
  )
}
export function StudentLab({
  def,
  state,
  invalid,
}: {
  def: Definition
  state: Session
  invalid: boolean
}) {
  const store = useStudent()
  const [quiz, setQuiz] = useState<Question>()
  const [selection, select] = useState<number>()
  const [result, show] = useState<Result | string>('')
  const [pending, wait] = useState(false)
  if (!store) return null
  const base = 'learning/' + def.id + '/'
  async function attempt(choice?: number) {
    if (!store) return
    show('')
    select(choice)
    wait(true)
    try {
      const { inputs, custom, time, events, batch } = state
      const data =
        choice === undefined
          ? { kind: 'challenge', trial: { inputs, custom, time, events, batch } }
          : { kind: 'quiz', choice }
      const solution = await store.call<Result>(base + 'attempts', 'POST', {
        ...data,
        id: crypto.randomUUID(),
      })
      show(solution)
    } catch (e) {
      show(problem(e))
    } finally {
      wait(false)
    }
  }
  return (
    <>
      <p className="retention" role="status">
        {store.status} · My labs
      </p>
      <details className="student-box">
        <summary>
          <BookOpenCheck size={18} />
          Check my understanding
        </summary>
        <p>
          Earn one check for the quiz and one for solving this lab’s challenge. Only the latest
          results count toward mastery.
        </p>
        <div className="presets">
          <button
            disabled={pending}
            onClick={async () => {
              try {
                select(undefined)
                show('')
                setQuiz(await store.call<Question>(base + 'quiz'))
              } catch (e) {
                show(problem(e))
              }
            }}
          >
            Start quiz
          </button>
          <button disabled={pending || invalid} onClick={() => void attempt()}>
            Check current challenge
          </button>
        </div>
        {quiz && (
          <>
            <strong>{quiz.question}</strong>
            <div className="presets answer-list">
              {quiz.options.map((s, i) => (
                <button
                  data-letter={String.fromCharCode(65 + i)}
                  aria-pressed={selection === i}
                  disabled={pending}
                  key={s}
                  onClick={() => void attempt(i)}
                >
                  {s}
                </button>
              ))}
            </div>
          </>
        )}
        <p role="status" className="orbit-note">
          {typeof result === 'string' ? (
            result
          ) : (
            <>
              <AnswerOrbit correct={result.passed} />
              <span>
                {result.passed ? 'Correct. ' : 'Try again. '}
                {result.feedback}
              </span>
            </>
          )}
        </p>
        {typeof result !== 'string' && result.passed && (
          <CheckProgress lab={def.id} quiz={selection !== undefined} />
        )}
      </details>
    </>
  )
}
export function SaveEntry({ id, pair }: { id: string; pair: number[] }) {
  const store = useStudent()
  const [message, show] = useState('')
  if (!store) return null
  return (
    <details className="student-box">
      <summary>
        <NotebookPen size={18} />
        Save to my notebook
      </summary>
      <form
        className="student-form"
        onSubmit={(e) => {
          e.preventDefault()
          const session = store.labs.get(id)
          if (!session) return
          const data = new FormData(e.currentTarget)
          const title = String(data.get('title')).trim()
          if (!title) {
            show('Give this experiment a title so you can find it later.')
            return
          }
          store.saveNote(id, {
            title,
            notes: String(data.get('notes')),
            hypothesis: String(data.get('hypothesis')),
            session,
            pair: session.rows.length >= 2 ? pair : [],
          })
          e.currentTarget.reset()
          show('Added to your notebook · ' + store.status)
          void store.flush().then(() => show('Added to your notebook · ' + store.status))
        }}
      >
        <label>
          Experiment title
          <input
            name="title"
            required
            maxLength={120}
            defaultValue={catalogue.find((l) => l.id === id)?.title}
          />
        </label>
        <label>
          Hypothesis
          <textarea name="hypothesis" maxLength={3000} />
        </label>
        <label>
          Personal notes
          <textarea name="notes" maxLength={10000} />
        </label>
        <small>
          Keep a copy of the setup, observations, selected comparison and conclusion. Reopen the
          experiment to explore its graphs.
        </small>
        <button className="primary">Save experiment</button>
        <span role="status">{message}</span>
      </form>
    </details>
  )
}
