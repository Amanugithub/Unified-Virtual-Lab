import { useCallback, useLayoutEffect, useState } from 'react'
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
import './lab.css'

const drafts = (p: Inputs) =>
  Object.fromEntries(Object.entries(p).map(([key, n]) => [key, String(n)]))
export function Lab({
  def,
  sessions,
  guided,
  objective,
}: {
  def: Definition
  sessions: Sessions
  guided: boolean
  objective: string
}) {
  const [state, set] = useState(() => sessions.get(def.id) ?? fresh(def))
  const [raw, setRaw] = useState(() => drafts(state.inputs))
  const [revision, resetClock] = useState(0)
  const { inputs, time, rows, attempt, step, complete } = state
  const { fields, guide, clock } = def
  const invalid = fields.some((f) => validate(f, raw[f.key]))
  const seek = useCallback((time: number) => set((s) => ({ ...s, time })), [])
  useLayoutEffect(() => {
    sessions.set(def.id, state)
  }, [sessions, def.id, state])
  function change(values: Record<string, string>) {
    setRaw(values)
    resetClock((n) => n + 1)
    if (!fields.some((f) => validate(f, values[f.key]))) {
      const next = Object.fromEntries(fields.map((f) => [f.key, Number(values[f.key])]))
      set((s) => ({ ...s, inputs: next, time: 0 }))
    }
  }
  const { scene, readings, extraCells } = def.view(inputs, time)
  const missing = guided ? evidence(def, state) : []
  const last = step === guide.steps.length - 1
  function capture() {
    const row: Row = {
      sim: def.id,
      activity: def.activity,
      version: def.version,
      inputs: { ...inputs },
      time,
      attempt,
      mode: guided ? 'experiment' : 'explore',
      stage: guided ? guide.steps[step] : 'Explore',
      cells: {
        ...Object.fromEntries(
          fields.map((f) => [
            f.label,
            f.options?.[(inputs[f.key] - f.min) / f.step] ?? String(inputs[f.key]),
          ]),
        ),
        ...readings,
        ...extraCells,
      },
    }
    set((s) => ({ ...s, rows: [...s.rows, row] }))
  }
  return (
    <>
      {guided && (
        <section className="panel guide">
          <div>
            <div className="eyebrow">
              {complete
                ? 'Completed'
                : 'Experiment · Step ' + (step + 1) + ' of ' + guide.steps.length}
            </div>
            <h2>{guide.title}</h2>
            <p>{objective}</p>
            <p>
              <b>Predict</b> · {guide.predict}
            </p>
          </div>
          <div>
            <p>
              <b>{guide.steps[step]}</b>
            </p>
            {last && <p>{guide.conclude}</p>}
            {last && !complete && missing.map((m) => <p key={m}>{m}</p>)}
            <div className="actions">
              <button disabled={!step} onClick={() => set({ ...state, step: step - 1 })}>
                Previous
              </button>
              {!last ? (
                <button className="primary" onClick={() => set({ ...state, step: step + 1 })}>
                  Next step
                </button>
              ) : (
                !complete && (
                  <button
                    className="primary"
                    disabled={!!missing.length || invalid}
                    onClick={() => set({ ...state, complete: true })}
                  >
                    <Check size={16} />
                    I’ve answered the question
                  </button>
                )
              )}
              <button
                onClick={() => set({ ...state, attempt: attempt + 1, step: 0, complete: false })}
              >
                Restart guide
              </button>
            </div>
          </div>
        </section>
      )}
      {invalid && (
        <p role="alert" className="error">
          Showing the last valid readings. Correct the highlighted fields to continue.
        </p>
      )}
      <div className="workspace live">
        <section className="panel display" aria-label="Simulation">
          {scene}
          {clock && (
            <Clock
              key={revision}
              duration={clock.duration(inputs)}
              step={clock.step}
              seek={seek}
              time={time}
              disabled={invalid}
            />
          )}
          <dl className="metrics">
            {Object.entries(readings).map(([key, v]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="panel settings">
          <div className="settings-head">
            <h2>{clock ? 'Initial conditions' : 'Parameters'}</h2>
            <button onClick={() => change(drafts(defaults(def)))}>
              <RotateCcw size={15} />
              Reset
            </button>
          </div>
          {fields.map((f) => (
            <FieldInput
              key={f.key}
              field={f}
              value={raw[f.key]}
              inputs={inputs}
              edit={(key, v) => change({ ...raw, [key]: v })}
            />
          ))}
          <div className="presets">
            {def.presets.map((p) => (
              <button key={p.label} onClick={() => change(drafts(p.apply(inputs)))}>
                {p.label}
              </button>
            ))}
          </div>
          <button className="primary record" disabled={invalid} onClick={capture}>
            <Plus size={17} />
            Record observation
          </button>
          <p className="retention">Saved only in this tab until refresh or session end.</p>
          <span role="status">
            {rows.length
              ? rows.length +
                ' recorded · ' +
                (guided
                  ? rows.filter((r) => r.mode === 'experiment' && r.attempt === attempt).length +
                    ' this attempt'
                  : 'both modes')
              : 'No observations yet'}
          </span>
        </section>
      </div>
      <section className="panel readings">
        <div className="settings-head">
          <h2>Observations ({rows.length})</h2>
          {!!rows.length && (
            <button
              onClick={() => {
                if (window.confirm('Clear all observations for this lab?'))
                  set({ ...state, rows: [], complete: false })
              }}
            >
              Clear table
            </button>
          )}
        </div>
        {!rows.length ? (
          <p className="notice">
            Record a reading to compare trials here. Reset keeps your observations.
          </p>
        ) : (
          <>
            <div
              className="scroll-table"
              tabIndex={0}
              role="region"
              aria-label="Recorded observations"
            >
              <table>
                <thead>
                  <tr>
                    <th>Trial</th>
                    <th>Mode</th>
                    {Object.keys(rows[0].cells).map((k) => (
                      <th key={k}>{k}</th>
                    ))}
                    <th>Stage</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={i}>
                      <td>{i + 1}</td>
                      <td>{r.mode === 'experiment' ? 'Experiment ' + r.attempt : 'Explore'}</td>
                      {Object.values(r.cells).map((v, j) => (
                        <td key={j}>{v}</td>
                      ))}
                      <td>{r.stage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {def.analysis?.(rows)}
          </>
        )}
      </section>
      <section className="model">
        <strong>Model &amp; assumptions</strong>
        <p>{def.notes}</p>
        <p>
          {def.source} · {def.activity} · Model {def.version}
        </p>
      </section>
    </>
  )
}
