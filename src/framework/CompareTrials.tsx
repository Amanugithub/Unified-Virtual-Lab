import { Notation } from './Math'
import { useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import type { Row } from './contracts'

export const modeLabel = (r: Row) =>
  r.mode === 'experiment' ? 'Experiment ' + r.attempt : 'Explore'

export function CompareTrials({ rows }: { rows: Row[] }) {
  const [pair, setPair] = useState([rows.length - 2, rows.length - 1])
  const [changesOnly, setChangesOnly] = useState(false)
  const [a, b] = pair.map((i) => rows[i])
  const fields = Array.from(new Set([...Object.keys(a.cells), ...Object.keys(b.cells)]))
  const changed = fields.filter((key) => a.cells[key] !== b.cells[key])
  const visible = changesOnly ? changed : fields
  return (
    <section className="comparison" aria-label="Trial comparison">
      <div className="pair-pickers">
        {pair.map((selected, side) => (
          <div key={side}>
            <label>
              <select
                aria-label={side ? 'Second trial' : 'First trial'}
                value={selected}
                onChange={(e) =>
                  setPair(pair.map((n, i) => (side === i ? Number(e.target.value) : n)))
                }
              >
                {rows.map((_, i) => (
                  <option key={i} value={i} disabled={i === pair[1 - side]}>
                    Trial {i + 1}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} aria-hidden="true" />
            </label>
            <small>{modeLabel(rows[selected])}</small>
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
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
