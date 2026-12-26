import { AnswerOrbit } from '../../framework/LabOrbit'
import { useState, type ReactNode } from 'react'
import { Formula } from '../../framework/Math'
import type { EditorProps } from '../../framework/contracts'
import { Wiring } from './Wiring'
import {
  blankNetwork,
  fromTree,
  majority,
  halfAdder,
  ordered,
  decode,
  liveBits,
  combinations,
  dependencies,
  evaluateNetwork,
  missing,
  remove,
  inputNames,
  outputNames,
  type Network,
  type Part,
} from './network'
import { examples, rules } from './tree'
import './wiring.css'

const encode = (net: Network) => JSON.stringify(net)
const texId = (id: string) => id.replace(/^G(\d+)$/, 'G_{$1}') || '?'
function rule(part: Part) {
  const [l, r] = part.from.map(texId)
  const op = part.gate
  const term =
    op === 'NOT' ? l : l + (op === 'XOR' ? '\\oplus ' : op.endsWith('OR') ? '+' : '\\cdot ') + r
  return texId(part.id) + '=' + (op.startsWith('N') ? '\\overline{' + term + '}' : term)
}

export function FreeLab({
  value,
  change,
  inputs,
  editInputs,
  saved,
  save,
  leave,
  practice,
}: EditorProps & { leave: () => void; practice: ReactNode }) {
  const net = decode(value)
  const [past, history] = useState<string[]>([])
  const [future, redo] = useState<string[]>([])
  const [revision, bump] = useState(0)
  const [reference, compare] = useState('')
  const [message, notify] = useState('')
  const [test, predict] = useState(false)
  const [answer, guess] = useState<{ pattern: string; bit: number }>()
  const [showSteps, show] = useState(false)
  const bits = liveBits(net, inputs),
    values = evaluateNetwork(net, bits),
    rows = combinations(net)
  const names = inputNames(net),
    outputs = outputNames(net)
  const issue = missing(net)
  function update(code: string, reset = true) {
    notify('')
    guess(undefined)
    if (missing(decode(code))) predict(false)
    if (reset) bump((n) => n + 1)
    change(code)
  }
  function commit(next: Network, reset = false) {
    const code = encode(next)
    if (code === value) return
    history([...past.slice(-39), value])
    redo([])
    update(code, reset)
  }
  function setBits(next: number[]) {
    editInputs({ a: next[0], b: next[1] })
    if (next.slice(2).join() !== net.extra.join())
      update(encode({ ...net, extra: next.slice(2) }), false)
    guess(undefined)
  }
  const other = reference ? decode(reference) : null
  const comparable =
    other && other.extra.length === net.extra.length && other.out.length === net.out.length
  const expected = other && comparable ? combinations(other) : null
  const differs = (i: number) =>
    !issue && expected && outputs.some((name) => expected[i].values[name] !== rows[i].values[name])
  const difference = rows.findIndex((_, i) => differs(i))
  const sorted = ordered(net)
  const columns = [...names, ...(showSteps && !test ? sorted.map((p) => p.id) : []), ...outputs]
  const lesson = examples.find((example) => encode(fromTree(example.code)) === value)
  const following =
    rows[(rows.findIndex((row) => row.bits.join('') === bits.join('')) + 1) % rows.length]
  const prompt = lesson
    ? (
        {
          '5.31':
            'Does A ever change Y? Pin this circuit and connect B straight to Y. Compare every row.',
          '5.32':
            'Which single gate could replace all three gates? Pin this circuit, then try your idea on a blank board.',
          '5.34':
            'Two output circles invert the signal twice. What happens if you bypass the NOT gate?',
          '5.35': 'Compare this circuit with a single NAND gate. Why is 11 the only low output?',
        } as Record<string, string>
      )[lesson.label]
    : encode({ ...net, extra: net.extra.map(() => 0) }) === encode(majority())
      ? 'Can you make Y high with only one vote? Test all eight rows.'
      : value === encode(halfAdder())
        ? 'Y is the sum bit and Z is the carry bit. Predict both outputs when you add 1 and 1.'
        : ''

  return (
    <div className="builder free-lab">
      <div className="builder-top">
        <strong>Free wiring</strong>
        <button
          disabled={!past.length}
          onClick={() => {
            redo([...future, value])
            update(past.at(-1)!)
            history(past.slice(0, -1))
          }}
        >
          Undo
        </button>
        <button
          disabled={!future.length}
          onClick={() => {
            history([...past, value])
            update(future.at(-1)!)
            redo(future.slice(0, -1))
          }}
        >
          Redo
        </button>
        <button onClick={leave}>Back to lab</button>
      </div>
      <div className="board-examples">
        <button onClick={() => commit(blankNetwork(), true)}>Blank board</button>
        {examples.map((ex) => (
          <button
            key={ex.label}
            aria-pressed={lesson === ex}
            onClick={() => commit(fromTree(ex.code), true)}
          >
            Fig. {ex.label}
          </button>
        ))}
        <button onClick={() => commit(halfAdder(), true)}>Half adder</button>
        <button onClick={() => commit(majority(), true)}>Majority vote</button>
      </div>
      {prompt && <p className="wire-prompt">{prompt}</p>}
      <div className="io-controls">
        <span>Inputs</span>
        {[2, 3, 4].map((n) => (
          <button
            key={n}
            aria-pressed={names.length === n}
            onClick={() => {
              let next = net
              for (const k of names.slice(n)) next = remove(next, k)
              commit({ ...next, extra: [...net.extra, 0, 0].slice(0, n - 2) }, true)
            }}
          >
            {n}
          </button>
        ))}
        <span>Outputs</span>
        {[1, 2].map((n) => (
          <button
            key={n}
            aria-pressed={outputs.length === n}
            onClick={() => commit({ ...net, out: [...net.out, ''].slice(0, n) }, true)}
          >
            {n}
          </button>
        ))}
      </div>
      <Wiring
        key={revision}
        net={net}
        values={values}
        commit={commit}
        toggle={(i) => setBits(bits.map((v, j) => (j === i ? 1 - v : v)))}
      />
      <div className="board-key">
        <span>● Source · ○ Input · Green wire = 1 · Grey = 0</span>
        <button
          onClick={() =>
            commit(
              {
                ...net,
                parts: net.parts.map((p) => ({ ...p, from: p.from.map(() => '') })),
                out: net.out.map(() => ''),
              },
              true,
            )
          }
        >
          Clear wires
        </button>
      </div>
      {issue && (
        <p className="open-pin" role="status">
          {issue} You can reuse any source.
        </p>
      )}
      <div className="board-shelf">
        <button
          onClick={() => {
            if (!saved.includes(value)) save([...saved, value])
            notify('Saved in this tab until refresh.')
          }}
        >
          Save design
        </button>
        <button
          disabled={!!issue}
          onClick={() => {
            compare(value)
            notify('Reference pinned. Edit the board to compare every input combination.')
          }}
        >
          Pin as reference
        </button>
        {reference && (
          <button
            onClick={() => {
              compare('')
              notify('')
            }}
          >
            Unpin
          </button>
        )}
        {practice}
      </div>
      {message && <small role="status">{message}</small>}
      {reference && (
        <div className="reference-note" role="status">
          {test
            ? 'Exit prediction to compare all outputs.'
            : !expected
              ? 'Match the reference input and output counts to compare.'
              : issue
                ? 'Finish wiring to compare.'
                : difference < 0
                  ? 'Equivalent on all ' + rows.length + ' input combinations.'
                  : 'Different at ' +
                    rows[difference].bits.join('') +
                    '. Select a marked row to trace it.'}
        </div>
      )}
      {saved.length > 0 && (
        <details className="saved-boards">
          <summary>Saved designs ({saved.length})</summary>
          {saved.map((code, i) => {
            const item = decode(code)
            return (
              <div key={code}>
                <span>
                  #{i + 1} · {inputNames(item).length} inputs ·{' '}
                  {item.parts.map((p) => p.gate).join(', ') || 'No gates'}
                </span>
                <button onClick={() => commit(item, true)}>Load</button>
                <button disabled={!!missing(item)} onClick={() => compare(code)}>
                  Compare
                </button>
                <button
                  aria-label={'Remove design ' + (i + 1)}
                  onClick={() => save(saved.filter((c) => c !== code))}
                >
                  Remove
                </button>
              </div>
            )
          })}
        </details>
      )}
      <details className="wiring-tips">
        <summary>What can I try?</summary>
        <p>
          Load Fig. 5.31. Pin it, then connect B straight to Y. Do the outputs still match for every
          input? Try the same test for Fig. 5.32 and a single OR gate.
        </p>
        <p>
          Half adder uses Y for the sum and Z for carry. Test 11. Majority vote sends 1 to Y when at
          least two switches are on. These are extensions to the textbook.
        </p>
        <p>
          Select a connected input to unplug it, or join it to a different source. Move gates with
          drag or arrow keys. Use Delete to remove a focused gate. Scroll the board for larger
          layouts. Gates use ideal signals without feedback.
        </p>
      </details>
      {!test && !issue && (
        <details className="influence">
          <summary>Which inputs can change the output?</summary>
          <p>Change one input at a time. A pair below shows when that switch makes a difference.</p>
          {outputs.map((out) => (
            <div key={out}>
              <strong>Output {out}</strong>
              {dependencies(net, out).map(({ name, pair }) => (
                <div key={name}>
                  {name}
                  {pair ? (
                    <>
                      {' '}
                      changes {out} between{' '}
                      {pair.map((row) => (
                        <button key={row.bits.join('')} onClick={() => setBits(row.bits)}>
                          {row.bits.join('')} → {row.values[out]}
                        </button>
                      ))}
                    </>
                  ) : (
                    ' never changes ' + out + ' on its own.'
                  )}
                </div>
              ))}
            </div>
          ))}
        </details>
      )}
      <div className="network-trace">
        <strong>Trace {bits.join('')}</strong>
        {sorted.map((part) => (
          <div key={part.id}>
            <Formula tex={rule(part)} />
            <span>
              {part.gate} ({part.from.map((id) => values[id] ?? '?').join(', ')}) →{' '}
              <b>{values[part.id] ?? '?'}</b>
            </span>
            <small>{rules[part.gate]}</small>
          </div>
        ))}
        {outputs.map((name, i) => (
          <div key={name}>
            <Formula tex={name + '=' + texId(net.out[i])} />
            <b>{values[name] ?? '?'}</b>
          </div>
        ))}
      </div>
      <div className="test-output">
        <strong>Truth table</strong>
        {sorted.length > 0 && !test && (
          <button aria-pressed={showSteps} onClick={() => show(!showSteps)}>
            Gate columns
          </button>
        )}
        <button
          disabled={!!issue}
          aria-pressed={test}
          onClick={() => {
            predict(!test)
            guess(undefined)
          }}
        >
          Predict Y
        </button>
      </div>
      {test && !issue && (
        <div className="prediction">
          What is Y for {following.bits.join('')}?
          {[0, 1].map((bit) => (
            <button
              key={bit}
              onClick={() => {
                setBits(following.bits)
                guess({ bit, pattern: following.bits.join('') })
              }}
            >
              {bit}
            </button>
          ))}
          {answer?.pattern === bits.join('') && (
            <span role="status" className="orbit-note">
              <AnswerOrbit correct={answer.bit === values.Y} />
              <span>
                {answer.bit === values.Y ? 'Correct.' : 'Check the trace above.'} Y for{' '}
                {bits.join('')} is {values.Y}.
              </span>
            </span>
          )}
        </div>
      )}
      <div className="trace-scroll">
        <table aria-label="Wiring truth table">
          <thead>
            <tr>
              {columns.map((n) => (
                <th key={n}>{n}</th>
              ))}
              {expected && !test && <th>Reference</th>}
              <th>Trace</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={i}
                data-different={!test && !!differs(i)}
                aria-current={bits.join('') === row.bits.join('') ? 'true' : undefined}
              >
                {columns.map((name) => (
                  <td key={name}>
                    {test && !issue && outputs.includes(name) && row.bits.join('') !== bits.join('')
                      ? '•'
                      : (row.values[name] ?? '?')}
                  </td>
                ))}
                {expected && !test && (
                  <td>
                    {outputs.map((n) => expected[i].values[n]).join(' ')}{' '}
                    {test || issue ? '' : differs(i) ? '×' : '✓'}
                  </td>
                )}
                <td>
                  <button
                    aria-label={'Trace ' + row.bits.join('')}
                    onClick={() => setBits(row.bits)}
                  >
                    Trace
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
