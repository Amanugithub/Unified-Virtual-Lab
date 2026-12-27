import { difference } from './report'
import { Dropdown } from './Dropdown'
import { Notation } from './Math'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { LabOrbit } from './LabOrbit'
import type { Field, Row } from './contracts'

export const modeLabel = (r: Row) =>
  r.mode === 'experiment' ? 'Experiment ' + r.attempt : 'Explore'

export function CompareTrials({
  fields: controls,
  rows,
  pair,
  setPair,
}: {
  fields: Field[]
  rows: Row[]
  pair: number[]
  setPair: (pair: number[]) => void
}) {
  const [changesOnly, setChangesOnly] = useState(false)
  const [a, b] = pair.map((i) => rows[i])
  const fields = Array.from(new Set([...Object.keys(a.cells), ...Object.keys(b.cells)]))
  const changed = fields.filter((key) => a.cells[key] !== b.cells[key])
  const reading = changed.find(
    (key) =>
      key !== 'Run' &&
      !controls.some((f) => f.label === key) &&
      difference(a.cells[key], b.cells[key]),
  )
  const visible = changesOnly ? changed : fields
  return (
    <section className="comparison" aria-label="Trial comparison">
      <div className="pair-pickers">
        {pair.map((selected, side) => (
          <div key={side}>
            <Dropdown
              label={side ? 'Second trial' : 'First trial'}
              value={String(selected)}
              options={rows.map((_, i) => ({
                value: String(i),
                label: 'Trial ' + (i + 1),
                disabled: i === pair[1 - side],
              }))}
              onChange={(v) => setPair(pair.map((n, i) => (side === i ? Number(v) : n)))}
            />
            <small>{modeLabel(rows[selected])}</small>
            {rows[selected].note && <p className="trial-annotation">{rows[selected].note}</p>}
          </div>
        ))}
        <ArrowRight size={18} aria-hidden="true" />
      </div>
      <div className="compare-tools">
        <span role="status">
          {changed.length
            ? changed.length + ' of ' + fields.length + ' values differ'
            : 'All displayed values match'}
        </span>
        <label>
          <input
            type="checkbox"
            checked={changesOnly}
            onChange={(e) => setChangesOnly(e.target.checked)}
          />{' '}
          Differences only
        </label>
      </div>
      <div className="orbit-note" role="status">
        <LabOrbit mood={reading ? 'surprised' : changed.length ? 'curious' : 'puzzled'} />
        <span>
          {reading ? (
            <>
              <b>
                <Notation text={reading} />
              </b>{' '}
              went from <Notation text={a.cells[reading]} /> in trial {pair[0] + 1} to{' '}
              <Notation text={b.cells[reading]} /> in trial {pair[1] + 1}. What else changed between
              these trials?
            </>
          ) : changed.length ? (
            'Which differences did you choose, and which did the model produce?'
          ) : (
            'These trials match at the displayed precision. Try changing one setting and predict which reading will change.'
          )}
        </span>
      </div>
      {visible.length > 0 && (
        <table className="comparison-values" aria-label="Side by side readings">
          <thead>
            <tr>
              <th scope="col">Reading</th>
              <th scope="col">Trial {pair[0] + 1}</th>
              <th scope="col">Trial {pair[1] + 1}</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((key) => (
              <tr key={key} className={changed.includes(key) ? 'different' : ''}>
                <th scope="row">
                  <Notation text={key} />
                </th>
                <td>
                  <Notation text={a.cells[key] ?? '—'} />
                </td>
                <td>
                  <Notation text={b.cells[key] ?? '—'} />
                  {difference(a.cells[key], b.cells[key]) && (
                    <small className="delta">Change {difference(a.cells[key], b.cells[key])}</small>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
