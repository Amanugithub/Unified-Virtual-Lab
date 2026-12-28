import { SubjectMark } from '../components/SubjectMark'
import type { Subject } from '../simulations/catalogue'
import { Milestone } from '../student/Milestone'
import { Challenge, GuideHint, LabOrbit } from './LabOrbit'
import { StudentLab } from '../student/StudentLab'
import { StudentContext } from '../student/store'
import { useContext } from 'react'
import { Edit } from './manipulation'
import { Reference } from './Reference'
import { Notation, Equations } from './Math'
import { Observations } from './Observations'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { RotateCcw, Plus, Check } from 'lucide-react'
import {
  defaults,
  evidence,
  fresh,
  validate,
  type Inputs,
  type Definition,
  type Sessions,
  type Row,
} from './contracts'
import { FieldInput } from './FieldInput'
import { Clock } from './Clock'
import { PlaybackStage } from './PlaybackStage'
import './lab.css'

const drafts = (p: Inputs) =>
  Object.fromEntries(Object.entries(p).map(([key, n]) => [key, String(n)]))
export function Lab({
  def,
  sessions,
  guided,
  subject,
  objective,
}: {
  def: Definition
  sessions: Sessions
  subject: Subject
  guided: boolean
  objective: string
}) {
  const student = useContext(StudentContext)
  const [state, set] = useState(() => sessions.get(def.id) ?? fresh(def))
  const [draft, setDraft] = useState(state.custom ?? '')
  const editor = def.custom
  const issue = draft ? editor?.validate?.(draft) : undefined
  const custom = state.custom
  const fields =
    custom && editor ? def.fields.filter((f) => !editor.replaces.includes(f.key)) : def.fields
  function customize(value: string) {
    setDraft(value)
    setRecorded(0)
    if (!value || !editor?.validate?.(value)) set((s) => ({ ...s, custom: value || undefined }))
  }
  const [raw, setRaw] = useState(() => drafts(state.inputs))
  const [revision, resetClock] = useState(0)
  const [recorded, setRecorded] = useState(0)
  useEffect(() => {
    if (!recorded) return
    const timer = window.setTimeout(() => setRecorded(0), 1200)
    return () => window.clearTimeout(timer)
  }, [recorded])
  const { inputs, time, events = [], batch, rows, attempt, step, complete } = state
  const { guide } = def
  const clock = custom ? undefined : def.clock
  const instruction = useRef<HTMLParagraphElement>(null)
  const progress = useRef<HTMLDivElement>(null)
  const previousStep = useRef({ step, attempt, complete })
  useLayoutEffect(() => {
    const before = previousStep.current
    if (step !== before.step || attempt !== before.attempt) instruction.current?.focus()
    else if (complete && !before.complete) progress.current?.focus()
    previousStep.current = { step, attempt, complete }
  }, [step, attempt, complete])
  const visibleFields = fields.filter((f) => f.visibleWhen?.(inputs) !== false)
  const invalid = !!issue || fields.some((f) => validate(f, raw[f.key]))
  const seek = useCallback((time: number) => set((s) => ({ ...s, time })), [])
  useLayoutEffect(() => {
    // Keep the most recently used lab at the end of the session map.
    sessions.delete(def.id)
    sessions.set(def.id, state)
  }, [sessions, def.id, state])
  useLayoutEffect(() => {
    if (!student) return
    const save = () => {
      const latest = sessions.get(def.id)
      if (latest) student.saveLab(def.id, latest)
    }
    window.addEventListener('pagehide', save)
    return () => {
      window.removeEventListener('pagehide', save)
      save()
    }
  }, [student, sessions, def.id])
  useEffect(() => {
    if (!student) return
    // Avoid persisting every animation frame or pointer movement.
    const timer = window.setTimeout(() => student.saveLab(def.id, state), 160)
    return () => window.clearTimeout(timer)
  }, [student, def.id, state])
  function change(values: Record<string, string>, preset = false) {
    if (preset) customize('')
    setRecorded(0)
    setRaw(values)
    resetClock((n) => n + 1)
    const active = preset ? def.fields : fields
    if (!active.some((f) => validate(f, values[f.key]))) {
      const next = {
        ...inputs,
        ...Object.fromEntries(active.map((f) => [f.key, Number(values[f.key])])),
      }
      set((s) => ({ ...s, inputs: next, time: 0, events: [], batch: undefined }))
    }
  }
  function runBatch(add = 0) {
    if (!def.batch || invalid) return
    const next = add ? { ...inputs, count: (batch?.outcomes.length ?? 0) + add } : inputs
    if (add) setRaw(drafts(next))
    const outcomes = def.batch(next)
    setRecorded(0)
    set((s) => ({
      ...s,
      inputs: next,
      batch: { outcomes, run: add ? 1 : (s.batch?.run ?? 0) + 1 },
    }))
  }
  const history = events.filter((e) => e.time <= time)
  function intervene(kind: string, value: number) {
    setRecorded(0)
    resetClock((n) => n + 1)
    set((s) => ({ ...s, time, events: [...history, { time, kind, value }] }))
  }
  const { scene, readings, extraCells, recordIssue, challenge } =
    custom && editor ? editor.view(inputs, custom, batch) : def.view(inputs, time, batch, events)
  const targets = useMemo(() => evidence(def, rows, attempt), [def, rows, attempt])
  const earned = targets.filter((t) => t.row).length
  const pending = targets.find((t) => !t.row)
  const missing = !!pending
  const latest = rows.at(-1)
  const missed =
    latest?.mode === 'experiment' &&
    latest.attempt === attempt &&
    !targets.some((t) => t.row === latest)
  const clear = useCallback(() => {
    setRecorded(0)
    set((previous) => ({ ...previous, rows: [], complete: false, conclusion: '', trialNote: '' }))
  }, [])
  const writeConclusion = useCallback(
    (conclusion: string) => set((s) => ({ ...s, conclusion })),
    [],
  )
  const last = step === guide.steps.length - 1
  function observation(): Row {
    return {
      note: state.trialNote?.trim(),
      custom,
      batch: batch && { ...batch, outcomes: [...batch.outcomes] },
      events: (custom ? [] : history).map((e) => ({ ...e })),
      sim: def.id,
      activity: def.activity,
      version: def.version,
      inputs: { ...inputs },
      time: custom ? 0 : time,
      attempt,
      mode: guided ? 'experiment' : 'explore',
      stage: guided ? guide.steps[step] : 'Explore',
      cells: {
        ...Object.fromEntries(
          visibleFields.map((f) => [
            f.label,
            f.options?.[(inputs[f.key] - f.min) / f.step] ??
              f.displayNumber?.(inputs[f.key]) ??
              String(inputs[f.key]),
          ]),
        ),
        ...(batch ? { Run: String(batch.run) } : {}),
        ...readings,
        ...extraCells,
      },
    }
  }
  function capture() {
    const row = observation()
    setRecorded(rows.length + 1)
    set((s) => ({ ...s, rows: [...s.rows, row], trialNote: '' }))
  }
  const presetsFirst = guided && def.fields.length > 6 && !clock
  const presets = (
    <div className="presets">
      {def.presets.map((p) => (
        <button
          key={p.label}
          aria-label={p.label}
          onClick={() => change(drafts(p.apply(inputs)), !editor?.keepOnPreset)}
        >
          <Notation text={p.label} />
        </button>
      ))}
    </div>
  )
  return (
    <>
      {['Simulation', 'Parameters', 'Observations'].map((name) => (
        <a
          className="skip"
          key={name}
          href={'#' + name}
          onClick={(e) => {
            e.preventDefault()
            const target = document.getElementById(name)
            target?.focus({ preventScroll: true })
            target?.scrollIntoView({ block: 'start' })
          }}
        >
          Jump to {name.toLowerCase()}
        </a>
      ))}
      {guided && (
        <section className="panel guide" data-subject={subject}>
          <span
            className="guide-progress"
            aria-hidden="true"
            style={{
              transform: 'scaleX(' + (complete ? 1 : (step + 1) / (guide.steps.length + 1)) + ')',
            }}
          />
          <div>
            <div className="eyebrow" tabIndex={-1} ref={progress}>
              {complete
                ? 'Completed'
                : 'Experiment · Step ' + (step + 1) + ' of ' + guide.steps.length}
            </div>
            <h2>
              <Notation text={guide.title} />
            </h2>
            <p>{objective}</p>
            <p>
              <b>Predict</b> · <Notation text={guide.predict} />
            </p>
          </div>
          <div>
            <p key={step} className="instruction" tabIndex={-1} ref={instruction}>
              <b>
                <Notation text={guide.steps[step]} />
              </b>
            </p>
            {last && (
              <p>
                <Notation text={guide.conclude} />
              </p>
            )}
            {complete ? (
              <div className="orbit-note" role="status">
                <LabOrbit mood="celebrating" />
                <span>
                  <b>Experiment complete!</b>{' '}
                  {subject === 'P'
                    ? 'Which measurement best supports your prediction?'
                    : subject === 'C'
                      ? 'What changed between your trials, and what stayed the same?'
                      : 'What pattern did you find? Try a new value to test it.'}
                </span>
              </div>
            ) : (
              pending && (
                <GuideHint
                  key={attempt}
                  def={def}
                  targets={targets}
                  pending={pending.target}
                  missed={missed}
                  observation={observation}
                  blocked={
                    invalid
                      ? 'Fix the highlighted input first.'
                      : custom
                        ? 'Switch back to the preset model to collect guide evidence.'
                        : recordIssue ||
                          (def.batch && !batch ? 'Run a batch before recording.' : undefined)
                  }
                />
              )
            )}
            {last && !complete && missing && (
              <p>Record each pending observation below, then come back to finish.</p>
            )}
            <div className="actions">
              <button disabled={!step} onClick={() => set((s) => ({ ...s, step: s.step - 1 }))}>
                Previous
              </button>
              {!last ? (
                <button
                  className="primary"
                  onClick={() => set((s) => ({ ...s, step: s.step + 1 }))}
                >
                  Next step
                </button>
              ) : (
                !complete && (
                  <button
                    className="primary"
                    disabled={missing || invalid}
                    onClick={() => set((s) => ({ ...s, complete: true }))}
                  >
                    <Check size={16} />
                    I’ve answered the question
                  </button>
                )
              )}
              <button
                onClick={() =>
                  set((s) => ({ ...s, attempt: s.attempt + 1, step: 0, complete: false }))
                }
              >
                Restart guide
              </button>
            </div>
          </div>
          <section className="targets" aria-label="Required observations" aria-live="polite">
            <strong>
              Required observations · {earned} of {targets.length}
            </strong>
            {targets.map(({ target, row }) => (
              <span className={row ? 'earned' : ''} key={target.label}>
                {row && <Check size={16} aria-hidden="true" />}
                <Notation text={target.label} /> ·{' '}
                <Notation text={row ? target.summary(row) : 'Pending'} />
              </span>
            ))}
          </section>
        </section>
      )}
      {invalid && (
        <p role="alert" className="error">
          These readings use your last valid settings. Fix the highlighted values to try the new
          setup.
        </p>
      )}
      {challenge && (
        <Challenge
          setup={{
            def,
            inputs,
            readings,
            latest,
            custom: !!custom,
            time,
            load: (p) => change(drafts(p), true),
          }}
          challenge={challenge}
          invalid={invalid}
          recordIssue={recordIssue}
          recorded={recorded}
        />
      )}
      <div className="workspace live" data-subject={subject}>
        <section id="Simulation" tabIndex={-1} className="panel display" aria-label="Simulation">
          {def.extendTrials && (
            <div className="presets trial-buttons">
              {[1, 10, 100].map((n) => (
                <button
                  key={n}
                  disabled={invalid || (batch?.outcomes.length ?? 0) + n > 1000}
                  onClick={() => runBatch(n)}
                >
                  +{n} {n === 1 ? 'trial' : 'trials'}
                </button>
              ))}
              <button
                disabled={invalid}
                onClick={() => change({ ...raw, seed: String((inputs.seed + 1) % 10000) })}
              >
                Next seed
              </button>
            </div>
          )}
          {editor && (
            <editor.Editor
              saved={state.saved ?? []}
              save={(saved) => set((s) => ({ ...s, saved }))}
              editInputs={(changes, returnToModel = false) =>
                change({ ...raw, ...drafts(changes) }, returnToModel)
              }
              value={draft}
              inputs={inputs}
              change={customize}
              error={issue}
            />
          )}
          <PlaybackStage>
            {clock && (
              <Clock
                key={revision}
                duration={clock.duration(inputs, events)}
                step={clock.step}
                seek={seek}
                time={time}
                disabled={invalid}
              />
            )}
            <Edit.Provider
              value={(values) => {
                if (invalid) return
                if (clock && Number.isFinite(values.seek)) {
                  resetClock((n) => n + 1)
                  seek(Math.max(0, Math.min(values.seek, clock.duration(inputs, events))))
                  return
                }
                const next = { ...raw }
                for (const f of fields) {
                  const value = values[f.key]
                  if (!Number.isFinite(value)) continue
                  const increment = f.sceneStep ?? f.step
                  const rounded =
                    f.log || f.options
                      ? value
                      : Number((Math.round(value / increment) * increment).toPrecision(12))
                  const result = String(Math.min(f.max, Math.max(f.min, rounded)))
                  if (!validate(f, result)) next[f.key] = result
                }
                if (fields.some((f) => next[f.key] !== raw[f.key])) change(next)
              }}
            >
              {scene}
            </Edit.Provider>
          </PlaybackStage>
          <dl className="metrics">
            {Object.entries(readings).map(([key, v]) => (
              <div key={key}>
                <dt aria-label={key}>
                  <Notation text={key} />
                </dt>
                <dd aria-label={v}>
                  <Notation text={v} />
                </dd>
              </div>
            ))}
          </dl>
          <Reference
            base={state.reference}
            pin={(reference) => set((s) => ({ ...s, reference }))}
            fields={def.fields}
            disabled={invalid || !!recordIssue}
            live={{ inputs, custom, readings }}
            restore={(s) => {
              change(drafts(s.inputs), true)
              customize(s.custom ?? '')
            }}
          />
          {(!custom || editor?.showEquations) && (
            <Equations activity={def.activity} inputs={inputs} />
          )}
        </section>
        <section id="Parameters" tabIndex={-1} aria-label="Parameters" className="panel settings">
          <div className="settings-head">
            <h2>{clock ? 'Initial conditions' : 'Parameters'}</h2>
            <button onClick={() => change(drafts(defaults(def)), true)}>
              <RotateCcw size={15} />
              Reset
            </button>
          </div>
          {presetsFirst && presets}
          <div className={visibleFields.length > 6 ? 'compact-fields' : undefined}>
            {visibleFields.map((f) => (
              <FieldInput
                activity={def.activity}
                key={f.key}
                field={f}
                value={raw[f.key]}
                inputs={inputs}
                edit={(key, v) => change({ ...raw, [key]: v })}
              />
            ))}
          </div>
          {guided && custom && (
            <p className="retention">
              Custom trials are saved for comparison. Return to the preset model for guide credit.
            </p>
          )}
          {!presetsFirst && presets}
          {clock?.actions && (
            <>
              <strong>Change at {time.toFixed(2)} s</strong>
              <div className="presets">
                {clock.actions.map((a) => (
                  <button
                    disabled={invalid}
                    key={a.label}
                    aria-label={a.label}
                    onClick={() => intervene(a.kind, a.value)}
                  >
                    <Notation text={a.label} />
                  </button>
                ))}
              </div>
              <p className="retention">
                Changes pause playback. Editing an earlier time replaces later changes.
              </p>
            </>
          )}
          {def.batch && (
            <div className="batch-actions">
              <button className="primary" disabled={invalid} onClick={() => runBatch()}>
                {batch ? 'Repeat batch' : 'Run batch'}
              </button>
              <span role="status">{batch ? 'Run ' + batch.run + ' complete' : 'Ready'}</span>
            </div>
          )}
          <label className="trial-note">
            Trial note <span>Optional</span>
            <input
              maxLength={220}
              placeholder="What are you testing?"
              value={state.trialNote ?? ''}
              onChange={(e) => set((s) => ({ ...s, trialNote: e.target.value }))}
            />
          </label>
          <button
            className="primary record"
            aria-describedby={recordIssue ? 'record-issue' : undefined}
            disabled={!!recordIssue || invalid || (!!def.batch && !batch)}
            onClick={capture}
          >
            <span className="record-label" style={{ opacity: recorded ? 0 : 1 }}>
              <Plus size={17} aria-hidden="true" />
              Record observation
            </span>
            {!!recorded && (
              <span key={recorded} className="receipt" aria-hidden="true">
                <SubjectMark subject={subject} />
                Recorded · {recorded}
              </span>
            )}
          </button>
          {recordIssue && (
            <p className="retention" id="record-issue">
              {recordIssue}
            </p>
          )}
          {student ? (
            <StudentLab def={def} state={state} invalid={invalid} />
          ) : (
            <p className="retention">
              Your trials stay in this tab. Download a report before refreshing or ending the
              session.
            </p>
          )}
          <span role="status">
            {rows.length
              ? rows.length +
                ' recorded · ' +
                (guided ? earned + ' of ' + targets.length + ' required readings' : 'in this lab')
              : 'No observations yet'}
          </span>
          <Milestone
            sessions={sessions}
            student={student}
            recorded={rows.length}
            complete={complete}
            reflected={!!state.conclusion?.trim()}
          />
          {guided && (
            <button className="guide-return" onClick={() => instruction.current?.focus()}>
              Back to step {step + 1} ↑
            </button>
          )}
        </section>
      </div>
      <Observations
        conclusion={state.conclusion ?? ''}
        writeConclusion={writeConclusion}
        rows={rows}
        guided={guided}
        attempt={attempt}
        def={def}
        clear={clear}
      />
      <section className="model">
        <strong>Model &amp; assumptions</strong>
        <p>
          <Notation text={def.notes} />
        </p>
        <p>
          {def.source} · {def.activity} · Model {def.version}
        </p>
      </section>
    </>
  )
}
