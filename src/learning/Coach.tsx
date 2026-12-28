import { useState, useMemo } from 'react'
import { ArrowRight, Lightbulb, RotateCcw } from 'lucide-react'
import { Notation } from '../framework/Math'
import { type Definition, type Inputs, type Row } from '../framework/contracts'
import { explainChoice, practice, start, question, compareSetup, type Progress } from './coach'
import { lessons } from './lessons'
import { usePractice } from './CoachSession'
export type Setup = {
  def: Definition
  inputs: Inputs
  readings: Record<string, string>
  latest?: Row
  custom: boolean
  time: number
  load: (p: Inputs) => void
}

export function LiveHint({ def, inputs, readings, latest, custom, time }: Setup) {
  const [key, metric, , principle] = lessons[def.activity]
  const field = def.fields.find((f) => f.key === key)!
  const value = readings[metric]
  if (custom || !value) return null
  const before = latest && !latest.custom ? latest.cells[metric] : undefined
  const changes = latest && !latest.custom ? compareSetup(def, latest.inputs, inputs) : []
  let cue = ''
  if (def.activity === 'ACT-01') {
    cue =
      inputs.velocity <= 0
        ? 'A drop from rest never rises above its starting point. Try a positive initial velocity.'
        : time <= inputs.velocity / inputs.gravity
          ? 'The ball has yet to start falling. Move just beyond the peak.'
          : 'You’ve passed the peak. Compare the height now with the release height.'
  } else if (def.activity === 'ACT-03') {
    cue =
      Number(value) > 6.5
        ? 'To lower pH, increase the hydronium concentration.'
        : 'To raise pH, decrease the hydronium concentration.'
  } else if (def.activity === 'ACT-26') {
    cue =
      !inputs.stroke || !inputs.force
        ? 'A zero force or stroke gives zero input work.'
        : 'Your area ratio is ' +
          Number((inputs.b / inputs.a).toPrecision(4)) +
          '. Compare it with the requested force gain.'
  } else if (def.activity === 'ACT-33' && inputs.u <= inputs.v) {
    cue =
      'These carts cannot meet. The left cart needs a greater signed velocity than the right one.'
  } else if (def.activity === 'ACT-12' && inputs.mode !== 0) {
    cue = 'Use the constant-temperature setup before testing pressure against volume.'
  }
  return (
    <div className="coach-live">
      <b>In your lab</b>
      <div>
        <Notation text={metric} /> ·{' '}
        {before !== undefined && before !== value ? before + ' → ' : ''}
        {value}
      </div>
      {cue ||
        (changes.length > 1
          ? 'Several settings differ from your last trial. Change just one to isolate its effect.'
          : changes.length === 1
            ? 'Since your last trial · ' + changes[0]
            : field.visibleWhen?.(inputs) === false
              ? 'Try this relationship in the default setup.'
              : 'Watch this reading as you change ' + field.label + '.')}
      {!cue && <p>At the default settings · {principle}</p>}
    </div>
  )
}

export function Practice({ setup, blocked }: { setup: Setup; blocked: boolean }) {
  const { def, inputs, readings, custom, load, time } = setup
  const { book, save } = usePractice()
  const state = book[def.id] ?? start
  const { stage, misses, choice, round } = state
  const set = (patch: Partial<Progress>) => save(def.id, { ...state, ...patch })
  const { field, metric, principle, cases } = useMemo(() => practice(def), [def])
  const { target, reverse, correct, missed } = question(state, cases.length)
  const goal = cases[target]
  const base = cases[0]
  const matched = compareSetup(def, inputs, goal.inputs)
  const [show, showSetup] = useState(false)
  const [help, reveal] = useState(false)
  const options = cases
    .map((_, i) => (i + Number(def.activity.slice(4)) + round + Number(reverse)) % cases.length)
    .filter((i) => !reverse || !state.support || i === 0 || i === target)
  const applying = stage === 'apply'
  const ready =
    !blocked && !custom && !matched.length && time === 0 && readings[metric] === goal.result
  const step = stage === 'predict' ? 1 : reverse ? 2 : 3
  const title =
    stage === 'done'
      ? 'Practice complete'
      : applying
        ? 'Test it in the lab'
        : reverse
          ? 'Work backward'
          : 'Predict the reading'
  return (
    <section className="coach-panel" aria-label="Orbit practice">
      <div className="coach-track">
        {[1, 2, 3].map((i) => (
          <i key={i} data-on={step >= i} />
        ))}
      </div>
      <b>
        {step} / 3 · {title}
      </b>
      {stage === 'done' ? (
        <>
          <p>You predicted a reading, found its input and reproduced a result. {principle}</p>
          <button
            onClick={() => {
              reveal(false)
              showSetup(false)
              save(def.id, { ...start, round: round + 1 })
            }}
          >
            <RotateCcw size={15} />
            Practice again
          </button>
        </>
      ) : (
        <>
          <p className="coach-pair">
            <Notation text={field.label} /> → <Notation text={metric} />
          </p>
          {applying ? (
            <>
              <p>
                Recreate <b>{goal.result}</b> using the reference setup. Adjust{' '}
                <Notation text={field.label} /> yourself, then reopen Orbit.
              </p>
              <div role="status">
                {ready ? (
                  'Your setup matches the prediction.'
                ) : custom ? (
                  'Switch back to the preset model first.'
                ) : blocked ? (
                  'Finish or correct the setup first.'
                ) : time !== 0 ? (
                  'Rewind the clock to the start.'
                ) : matched.length ? (
                  help ? (
                    matched[0]
                  ) : (
                    <button onClick={() => reveal(true)}>Show one adjustment</button>
                  )
                ) : (
                  'Reset the run to compare a fresh reading.'
                )}{' '}
              </div>
              <button disabled={!ready} onClick={() => set({ stage: 'done' })}>
                Finish practice
              </button>
            </>
          ) : (
            <>
              <p>
                {reverse && state.support ? 'Review the same example · ' : 'Reference · '}
                {base.setting} → {base.result}
              </p>
              <p>
                {reverse
                  ? 'Which setting gives ' + goal.result + '?'
                  : 'What reading would you get at ' + goal.setting + '?'}
              </p>
              <div className="coach-options">
                {options.map((i) => (
                  <button
                    key={i}
                    disabled={correct}
                    aria-pressed={choice === i}
                    onClick={() => set({ choice: i, misses: misses + Number(i !== target) })}
                  >
                    {reverse ? cases[i].setting : cases[i].result}
                  </button>
                ))}
              </div>
              {choice !== undefined && (
                <div role="status" className="coach-feedback" data-correct={correct}>
                  <b>
                    {correct
                      ? 'That matches.'
                      : reverse
                        ? 'Check the setting.'
                        : 'Check the reading.'}
                  </b>
                  <p>
                    {explainChoice(cases, target, choice, reverse)}
                    {principle}
                  </p>
                  {missed && misses >= 2 && (
                    <div>
                      Worked example · {goal.setting} → {goal.result}. Try selecting the matching{' '}
                      {reverse ? 'setting' : 'reading'}.
                    </div>
                  )}
                </div>
              )}
              {correct && (
                <button
                  className="coach-next"
                  onClick={() =>
                    set({
                      stage: reverse ? 'apply' : 'reverse',
                      choice: undefined,
                      support: !reverse && misses > 0,
                      misses: 0,
                    })
                  }
                >
                  {reverse ? 'Test in lab' : misses ? 'Review this example' : 'Next question'}{' '}
                  <ArrowRight size={15} />
                </button>
              )}
            </>
          )}
          <button className="coach-more" aria-expanded={show} onClick={() => showSetup(!show)}>
            <Lightbulb size={15} />
            {show ? 'Hide reference' : 'Reference setup'}
          </button>
          {show && (
            <div className="coach-reference">
              <p>
                Starting values at time zero.{' '}
                {def.activity === 'ACT-51'
                  ? 'Use a completed Lewis structure for each molecule.'
                  : 'Keep other values fixed.'}
              </p>
              {def.fields
                .filter((f) => f.visibleWhen?.(base.inputs) !== false)
                .map((f) => (
                  <div key={f.key}>
                    {f.label} ·{' '}
                    {f.options?.[(base.inputs[f.key] - f.min) / f.step] ?? base.inputs[f.key]}
                  </div>
                ))}
              {!custom && (
                <>
                  <p>Loading replaces current settings and resets the run. Recorded trials stay.</p>
                  <button onClick={() => load(base.inputs)}>Load reference</button>
                </>
              )}
            </div>
          )}
        </>
      )}
      <small>Practice stays in this session. It does not affect mastery.</small>
    </section>
  )
}
