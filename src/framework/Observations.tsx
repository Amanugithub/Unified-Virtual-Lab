import { SaveEntry } from '../student/StudentLab'
import { downloadReport } from './report'
import { Download } from 'lucide-react'
import { Notation } from './Math'
import { Columns2, Table2 } from 'lucide-react'
import { CompareTrials, modeLabel } from './CompareTrials'
import { memo, useState, useRef } from 'react'
import type { Definition, Row } from './contracts'

// Playback advances every frame, while this table changes only on capture or a session action.
export const Observations = memo(function Observations({
  rows,
  conclusion,
  writeConclusion,
  guided,
  attempt,
  def,
  clear,
}: {
  rows: Row[]
  conclusion: string
  writeConclusion: (text: string) => void
  guided: boolean
  attempt: number
  def: Definition
  clear: () => void
}) {
  const heading = useRef<HTMLHeadingElement>(null)
  const [comparing, compare] = useState(false)
  const [selected, select] = useState<number[]>()
  const pair = selected ?? [rows.length - 2, rows.length - 1]
  const columns = Array.from(new Set(rows.flatMap((row) => Object.keys(row.cells))))
  return (
    <section className="panel readings">
      <div className="settings-head">
        <h2 id="Observations" ref={heading} tabIndex={-1}>
          Observations ({rows.length})
        </h2>
        {!!rows.length && (
          <button
            onClick={() => {
              if (
                window.confirm(
                  'Clear every trial and the conclusion for this lab? This also resets guide completion.',
                )
              ) {
                compare(false)
                select(undefined)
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
        <>
          <SaveEntry id={def.id} pair={[]} />
          <p className="notice">
            Record one trial, change a setting, then record another. Compare trials will show what
            changed. Reset keeps your recordings.
          </p>
        </>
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
            <CompareTrials fields={def.fields} rows={rows} pair={pair} setPair={select} />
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
                      <td>
                        {i + 1}
                        {r.note && <span className="trial-annotation">{r.note}</span>}
                      </td>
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
          <div className="report-tools">
            <label>
              Conclusion
              <textarea
                rows={3}
                maxLength={3000}
                value={conclusion}
                onChange={(e) => writeConclusion(e.target.value)}
                placeholder={def.guide.conclude}
              />
            </label>
            <div>
              <button
                className="primary"
                onClick={() => downloadReport(def, rows, conclusion, pair)}
              >
                <Download size={16} /> Download report
              </button>
              <small>
                Printable HTML · All observations
                {rows.length > 1
                  ? ' · Comparing trials ' + (pair[0] + 1) + ' and ' + (pair[1] + 1)
                  : ''}
              </small>
            </div>
          </div>
          <SaveEntry id={def.id} pair={pair} />
          {def.analysis?.(
            guided ? rows.filter((r) => r.mode === 'experiment' && r.attempt === attempt) : rows,
          )}
        </>
      )}
    </section>
  )
})
