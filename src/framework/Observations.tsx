import { memo } from 'react'
import type { Definition, Row } from './contracts'

// Playback advances every frame, while this table changes only on capture or a session action.
export const Observations = memo(function Observations({
  rows,
  guided,
  attempt,
  def,
  clear,
}: {
  rows: Row[]
  guided: boolean
  attempt: number
  def: Definition
  clear: () => void
}) {
  const columns = Array.from(new Set(rows.flatMap((row) => Object.keys(row.cells))))
  return (
    <section className="panel readings">
      <div className="settings-head">
        <h2>Observations ({rows.length})</h2>
        {!!rows.length && (
          <button
            onClick={() => {
              if (window.confirm('Clear all observations for this lab?')) clear()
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
            <table aria-label="Trial readings">
              <thead>
                <tr>
                  <th>Trial</th>
                  <th>Mode</th>
                  {columns.map((k) => (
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
                    {columns.map((key) => (
                      <td key={key}>{r.cells[key] ?? '—'}</td>
                    ))}
                    <td>{r.stage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {def.analysis?.(
            guided ? rows.filter((r) => r.mode === 'experiment' && r.attempt === attempt) : rows,
          )}
        </>
      )}
    </section>
  )
})
