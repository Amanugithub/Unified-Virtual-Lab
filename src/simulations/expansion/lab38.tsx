import { ControlHelp } from '../../framework/ControlHelp'
import { useState } from 'react'
import { investigation, whole, Chart, Pick, Actions, Formula, fmt, task } from './tools'
import { elements, energy } from './elements'
function Table({ z, other }: { z: number; other: number }) {
  const [query, find] = useState('')
  const [target, set] = useState('z')
  const results = elements.filter((e) =>
    [e.name, e.symbol, String(e.z)].some((s) =>
      s.toLowerCase().startsWith(query.trim().toLowerCase()),
    ),
  )
  return (
    <>
      <div className="presets">
        <button aria-pressed={target === 'z'} onClick={() => set('z')}>
          Select A
        </button>
        <button aria-pressed={target === 'other'} onClick={() => set('other')}>
          Select B
        </button>
      </div>
      <div className="lab-task">
        <ControlHelp
          label="Find an element"
          text="Filter the periodic table by name, symbol or atomic number. Select a result to update A or B."
        />{' '}
        <label>
          Find an element{' '}
          <input
            type="search"
            value={query}
            onChange={(e) => find(e.target.value)}
            placeholder="Symbol, name or number"
          />
        </label>
      </div>
      <div
        className="periodic-grid"
        onKeyDown={(e) => {
          const dir = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].indexOf(e.key)
          if (dir < 0) return
          e.preventDefault()
          const buttons = Array.from(e.currentTarget.querySelectorAll('button'))
          const i = buttons.indexOf(e.target as HTMLButtonElement)
          if (i < 0) return
          const step = dir % 2 ? 1 : -1
          if (dir < 2) buttons[i + step]?.focus()
          else
            for (let j = i + step; results[j]; j += step) {
              if (results[j].col === results[i].col) {
                buttons[j].focus()
                break
              }
            }
        }}
        role="group"
        aria-label="Periodic table with 118 elements"
      >
        {results.map((e) => (
          <div
            className="element"
            key={e.z}
            style={{
              gridRow: e.row,
              gridColumn: e.col,
              background:
                e.row > 7
                  ? 'var(--night-orange-wash, #fce5c4)'
                  : e.col <= 2
                    ? 'var(--night-mint-wash, #d1eae3)'
                    : e.col >= 13
                      ? 'var(--night-purple-wash, #e5e0f7)'
                      : 'var(--night-blue-wash, #d4e8fa)',
            }}
          >
            <Pick
              tabIndex={
                e.z === (results.find((v) => v.z === (target === 'z' ? z : other)) ?? results[0]).z
                  ? 0
                  : -1
              }
              active={e.z === (target === 'z' ? z : other)}
              label={e.symbol}
              values={{ [target]: e.z }}
            />
          </div>
        ))}
      </div>
      {query && (
        <div className="presets">
          {results.slice(0, 6).map((e) => (
            <Pick key={e.z} label={e.z + ' ' + e.name} values={{ [target]: e.z }} />
          ))}
          {!results.length && 'No element found.'}
        </div>
      )}
    </>
  )
}
export default investigation({
  activity: 'ACT-38',
  source: 'Chemistry 11 §§1.7–1.8 · Figure 1.20 and NIST first ionisation energies',
  notes:
    'All 118 elements are selectable. Neutral ground configurations and first ionisation energies are shown for H through Kr. Energies rounded to 0.001 eV. The detached rows represent lanthanoids and actinoids. Colors distinguish regions of the table.',
  fields: [
    whole('z', 'Element A · proton count', 11, 1, 118),
    whole('other', 'Element B · proton count', 17, 1, 118),
  ],
  cases: [
    ['Across a period', {}, 'Compare sodium and chlorine.'],
    ['Down a group', { other: 19 }, 'Compare sodium and potassium.'],
  ],
  metric: 'Energy difference (eV)',
  predict: 'Does removing an electron always get harder across a period?',
  conclude: 'Compare Mg with Al and P with S. How does subshell occupancy explain the exceptions?',
  view({ z, other }) {
    const a = elements[z - 1],
      b = elements[other - 1]
    return {
      challenge: task(
        'Locate chlorine as element A.',
        'Find the period 3 halogen.',
        'Chlorine has 17 protons.',
        z === 17,
      ),
      scene: (
        <div className="math-view">
          <strong>
            {a.symbol} and {b.symbol} ·{' '}
            {a.period === b.period
              ? 'Same period'
              : a.group === b.group
                ? 'Same family'
                : 'Different groups and periods'}
          </strong>
          <Table z={z} other={other} />
          <small>
            Scroll the table sideways on narrow screens. Teal and violet mark the outer columns,
            blue the middle and amber the detached series.
          </small>
          <div className="readout-band">
            {[a, b].map((e, i) => (
              <div key={i}>
                <strong>
                  {i ? 'B' : 'A'} · {e.z} {e.name}
                </strong>
                <br />
                Period {e.period} · {e.row > 7 ? '' : 'Group '}
                {e.group}
                <br />
                {e.shell && (
                  <Formula
                    tex={e.shell
                      .split('.')
                      .map((s) => s.replace(/([spdf])(\d+)/, '$1^{$2}'))
                      .join('\\,')}
                  />
                )}
                {e.ev && <div>{fmt(e.ev)} eV</div>}
              </div>
            ))}
          </div>
          <Actions
            items={[
              ['Mg versus Al', { z: 12, other: 13 }],
              ['P versus S', { z: 15, other: 16 }],
              ['Swap elements', { z: other, other: z }],
            ]}
          />
          <Chart
            title="First ionisation (eV)"
            xLabel="Atomic number"
            x={[1, 36]}
            y={[0, 26]}
            discrete
            lines={[{ name: 'H to Kr', dots: true, points: energy.map((v, i) => [i + 1, v]) }]}
            marker={a.ev ? [z, a.ev] : undefined}
            apply={['Select as A', (z) => ({ z })]}
          />
          <p>
            Compare the first electron removed from each neutral gaseous atom. Look for dips just
            after a filled s subshell or a half-filled p subshell.
          </p>
        </div>
      ),
      readings: {
        Element: a.name,
        Comparison: b.name,
        'Energy difference (eV)': a.ev && b.ev ? fmt(b.ev - a.ev) : 'Outside H–Kr',
        'Period A': String(a.period),
        'Group A': a.group,
      },
    }
  },
})
