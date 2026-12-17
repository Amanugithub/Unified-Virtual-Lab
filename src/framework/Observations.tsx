import { Notation } from './Math'
import { Columns2, Table2 } from 'lucide-react'
import { CompareTrials, modeLabel } from './CompareTrials'
import { memo, useState, useRef } from 'react'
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
  const heading = useRef<HTMLHeadingElement>(null)
  const [comparing, compare] = useState(false)
  const columns = Array.from(new Set(rows.flatMap((row) => Object.keys(row.cells))))
  return (
    <section className="panel readings">
      <div className="settings-head">
        <h2 ref={heading} tabIndex={-1}>
          Observations ({rows.length})
        </h2>
        {!!rows.length && (
          <button
            onClick={() => {
              if (window.confirm('Clear all observations for this lab?')) {
                compare(false)
                clear()
                heading.current?.focus()
              }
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
          {rows.length > 1 && (
            <div className="reading-views" role="group" aria-label="Observation view">
              <button aria-pressed={!comparing} onClick={() => compare(false)}>
                <Table2 size={16} aria-hidden="true" />
                All trials
              </button>
              <button aria-pressed={comparing} onClick={() => compare(true)}>
                <Columns2 size={16} aria-hidden="true" />
                Compare trials
              </button>
            </div>
          )}
          {comparing ? (
            <CompareTrials rows={rows} />
          ) : (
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
                      <th key={k} data-column={k}>
                        <Notation text={k} />
                      </th>
                    ))}
                    <th>Stage</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={i}>
                      <td>{i + 1}</td>
                      <td>{modeLabel(r)}</td>
                      {columns.map((key) => (
                        <td key={key}>
                          <Notation text={r.cells[key] ?? '—'} />
                        </td>
                      ))}
                      <td>
                        <Notation text={r.stage} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {def.analysis?.(
            guided ? rows.filter((r) => r.mode === 'experiment' && r.attempt === attempt) : rows,
          )}
        </>
      )}
    </section>
  )
})
