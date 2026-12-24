import { ControlHelp } from '../../framework/ControlHelp'
import { useState } from 'react'
import { fmt, type EditorProps, type Definition } from '../../framework/contracts'
import { type Board, network, terminals } from './network'
import './explore.css'
const start: Board = { branches: [], probes: [3, 5] }
const parse = (value: string): Board => JSON.parse(value)
const pair = (a: number, b: number) => terminals[a] + ' → ' + terminals[b]
const x = (i: number) => 48 + (i % 3) * 162,
  y = (i: number) => 42 + Math.floor(i / 3) * 108
function Editor({ value, inputs, change }: EditorProps) {
  const [first, select] = useState<number | null>(null)
  const [tool, setTool] = useState('Resistor')
  const [ohms, setOhms] = useState('4')
  const [history, remember] = useState<string[]>([])
  if (!value)
    return (
      <div className="presets">
        <button
          onClick={() => {
            remember([])
            setTool('Resistor')
            setOhms('4')
            select(null)
            change(JSON.stringify(start))
          }}
        >
          Build a circuit
        </button>
      </div>
    )
  const board = parse(value)
  const { branches, probes } = board
  const invalid = tool === 'Resistor' && !(+ohms >= 1 && +ohms <= 100)
  function save(next: Board) {
    remember([...history.slice(-29), value])
    select(null)
    change(JSON.stringify(next))
  }
  function connect(b: number) {
    if (first === null) {
      select(b)
      return
    }
    if (first === b) {
      select(null)
      return
    }
    if (tool === 'Voltmeter') {
      save({ ...board, probes: [first, b] })
      return
    }
    const kept = branches.filter(
      (r) => !((r.a === first && r.b === b) || (r.b === first && r.a === b)),
    )
    save({
      ...board,
      branches:
        tool === 'Remove' ? kept : [...kept, { a: first, b, ohms: tool === 'Wire' ? 0 : +ohms }],
    })
  }
  const result = network(board, inputs.voltage)
  return (
    <div className="explore-kit">
      <div className="presets">
        <button onClick={() => change('')}>Return to two resistors</button>
        <button
          onClick={() =>
            save({
              ...start,
              branches: [
                [3, 0, 0],
                [0, 1, 4],
                [1, 2, 4],
                [2, 5, 0],
                [3, 6, 0],
                [6, 7, 4],
                [7, 8, 8],
                [8, 5, 0],
                [1, 7, 6],
              ].map(([a, b, ohms]) => ({ a, b, ohms })),
            })
          }
        >
          Bridge example
        </button>
        <button
          disabled={!history.length}
          onClick={() => {
            select(null)
            change(history.at(-1)!)
            remember(history.slice(0, -1))
          }}
        >
          Undo connection
        </button>
        <button onClick={() => save(start)}>Clear board</button>
      </div>
      <p>
        Connect two terminals in order. Reconnect a pair to replace its component. Crossing lines
        only join at their chosen endpoints. D and F supply {inputs.voltage} V.
      </p>
      <div className="presets">
        {['Resistor', 'Wire', 'Voltmeter', 'Remove'].map((t) => (
          <button
            key={t}
            aria-pressed={t === tool}
            onClick={() => {
              select(null)
              setTool(t)
            }}
          >
            {t}
          </button>
        ))}
      </div>
      {tool === 'Resistor' && (
        <div>
          <ControlHelp
            label="Resistance"
            text="Set the opposition to current for the resistor you place on the board."
          />
          <label>
            Resistance (Ω)
            <input
              type="number"
              min="1"
              max="100"
              step="any"
              value={ohms}
              onChange={(e) => setOhms(e.target.value)}
            />
          </label>
        </div>
      )}
      <p role="status">
        {invalid
          ? 'Enter 1 to 100 ohms.'
          : first === null
            ? 'Choose a starting terminal.'
            : 'From ' + terminals[first] + ' · choose an endpoint or tap again to cancel.'}
      </p>
      <div className="circuit-board">
        <svg viewBox="0 0 420 300" aria-hidden="true">
          {branches.map(({ a, b, ohms }, i) => {
            const dx = x(b) - x(a),
              dy = y(b) - y(a),
              len = Math.hypot(dx, dy)
            // Bend long leads around the intervening terminal. Crossings are insulated.
            const skip =
              ((a % 3) + (b % 3)) % 2 === 0 && (Math.floor(a / 3) + Math.floor(b / 3)) % 2 === 0
            const offset = skip
              ? (a < b ? 1 : -1) *
                ((y(a) === 258 && y(b) === 258) || (x(a) === 48 && x(b) === 48) ? -44 : 44)
              : 0
            const path = offset
              ? 'M0 0 Q' + len / 2 + ' ' + offset * 2 + ' ' + len + ' 0'
              : 'M0 0 H' + len
            const amps = result?.amps[i] ?? 0
            return (
              <g
                key={i}
                transform={
                  'translate(' +
                  x(a) +
                  ' ' +
                  y(a) +
                  ') rotate(' +
                  (Math.atan2(dy, dx) * 180) / Math.PI +
                  ')'
                }
              >
                <path d={path} fill="none" stroke="white" strokeWidth="8" />
                <path d={path} fill="none" stroke={ohms ? '#6749ae' : '#127061'} strokeWidth="4" />
                {Math.abs(amps) > 1e-10 && (
                  <path
                    className="branch-flow"
                    d={path}
                    fill="none"
                    stroke="#ffecb2"
                    strokeWidth="3"
                    strokeDasharray="4 14"
                    style={{ animationDirection: amps > 0 ? 'normal' : 'reverse' }}
                  />
                )}
                {ohms > 0 && (
                  <g
                    transform={
                      'translate(' +
                      len * 0.5 +
                      ' ' +
                      offset +
                      ') rotate(' +
                      (dx < 0 || (dx === 0 && dy < 0) ? 180 : 0) +
                      ')'
                    }
                  >
                    <rect x="-23" y="-13" width="46" height="26" rx="5" fill="#6548af" />
                    <text fill="white" textAnchor="middle" y="5" fontSize="14">
                      {fmt(ohms)}Ω
                    </text>
                  </g>
                )}
              </g>
            )
          })}
        </svg>
        {[...terminals].map((t, i) => (
          <button
            key={t}
            style={{ left: x(i) / 4.2 + '%', top: y(i) / 3 + '%' }}
            disabled={invalid}
            data-probe={probes[0] === i ? 'red' : probes[1] === i ? 'black' : undefined}
            aria-label={'Terminal ' + t}
            aria-pressed={first === i}
            onClick={() => connect(i)}
          >
            {t}
            {i === 3 ? ' +' : i === 5 ? ' −' : ''}
          </button>
        ))}
      </div>
      <p>
        <strong>
          Voltmeter · {pair(...probes)} ·{' '}
          {result?.probe == null ? 'No reference' : fmt(result.probe) + ' V'}
        </strong>
      </p>
      {!result ? (
        <p role="alert">
          Short circuit. Remove the wire path between D and F to reconnect the supply.
        </p>
      ) : (
        <>
          <p>
            The red probe reads relative to black. Moving dashes show conventional current
            direction. Each resistor has an ideal series ammeter. Negative current flows against the
            listed arrow. The voltmeter draws no current.
          </p>
          {branches.map(({ a, b, ohms }, i) => (
            <div className="kit-row" key={i}>
              <span>
                {pair(a, b)} · {ohms ? fmt(ohms) + ' Ω · ' + fmt(result.amps[i]!) + ' A' : 'Wire'}
              </span>
              <button
                onClick={() => save({ ...board, branches: branches.filter((_, j) => j !== i) })}
              >
                Remove {terminals[a]}–{terminals[b]}
              </button>
            </div>
          ))}
        </>
      )}
    </div>
  )
}
export const builder: Definition['custom'] = {
  Editor,
  replaces: ['r1', 'r2', 'parallel', 'open'],
  view({ voltage }, value) {
    const board = parse(value),
      r = network(board, voltage)
    return {
      scene: (
        <small>
          Try two paths from D to F. Compare the source current with the sum of the outgoing
          currents.
        </small>
      ),
      recordIssue: r ? undefined : 'Remove the short circuit before recording.',
      readings: {
        'Total current (A)': r ? fmt(r.current) : 'Disconnected',
        'Network (ohms)': !r ? 'Short' : r.resistance === null ? 'Open' : fmt(r.resistance),
        'Probe (V)': r?.probe == null ? 'Undefined' : fmt(r.probe),
      },
      extraCells: {
        Probes: pair(...board.probes),
        Branches:
          board.branches
            .map(
              ({ a, b, ohms }, i) =>
                pair(a, b) + (ohms ? ' ' + ohms + ' Ω, ' + fmt(r?.amps[i] ?? 0) + ' A' : ' wire'),
            )
            .join(' · ') || 'None',
      },
    }
  },
}
