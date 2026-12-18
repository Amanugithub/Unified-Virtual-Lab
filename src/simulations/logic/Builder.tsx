import { FreeLab } from './FreeLab'
import { decode, fromTree, isNetwork, networkView } from './network'
import { Challenge } from './Challenge'
import { useRef, useState, type PointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { GitFork, Redo2, Undo2 } from 'lucide-react'
import { Formula } from '../../framework/Math'
import type { Definition, EditorProps } from '../../framework/contracts'
import {
  tools,
  parseTree,
  encode,
  replace,
  signal,
  formula,
  trace,
  examples,
  rules,
  type Tool,
} from './tree'
import { gates } from './model'
import { Circuit, SymbolGate } from './Circuit'
import { Trace } from './Trace'
import { usePractice } from './Practice'
import './builder.css'

function Builder(props: EditorProps) {
  const { value, change, inputs, editInputs } = props
  const [lastBoard, remember] = useState('')
  const [returnTo, back] = useState('')
  const practice = usePractice()
  const [selected, select] = useState<Tool>()
  const [target, aim] = useState<string>()
  const [previous, history] = useState<string[]>([])
  const [future, redo] = useState<string[]>([])
  const [warning, warn] = useState('')
  const [drag, move] = useState<{ op: Tool; x: number; y: number; path?: string }>()
  const start = useRef<{ x: number; y: number; id: number } | null>(null)
  const board = useRef<HTMLDivElement>(null)
  function update(code: string) {
    change(code)
    select(undefined)
    aim(undefined)
    warn('')
  }
  if (isNetwork(value))
    return (
      <FreeLab
        {...props}
        practice={practice}
        leave={() => {
          remember(value)
          change(returnTo)
        }}
      />
    )
  const wireButton = (
    <button
      onClick={() => {
        back(value)
        const code = value || [gates[inputs.last], gates[inputs.first], 'A', 'B', 'B'].join(' ')
        change(JSON.stringify(fromTree(code)))
      }}
    >
      {value ? 'Wire this circuit' : 'Free wiring'}
    </button>
  )
  const resume = lastBoard && (
    <button
      onClick={() => {
        back(value)
        change(lastBoard)
      }}
    >
      Resume board
    </button>
  )
  if (!value)
    return (
      <div className="builder-launch">
        <button
          className="builder-start"
          onClick={() => {
            history([])
            redo([])
            update([gates[inputs.last], gates[inputs.first], 'A', 'B', 'B'].join(' '))
          }}
        >
          <GitFork size={17} />
          Build your own expression
        </button>
        {wireButton}
        {resume}
        {practice}
      </div>
    )
  const root = parseTree(value)
  function commit(next: string) {
    try {
      parseTree(next)
    } catch (e) {
      warn((e as Error).message)
      return
    }
    if (value !== next) {
      history([...previous.slice(-29), value])
      redo([])
    }
    update(next)
  }
  function place(path: string, op: Tool | 'remove') {
    commit(encode(replace(root, path, op)))
  }
  function hit(e: PointerEvent) {
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('[data-path]')
    return el && board.current?.contains(el) ? el.dataset.path : undefined
  }
  function pick(path: string) {
    if (selected) place(path, selected)
    else {
      aim(target === path ? undefined : path)
      warn('')
    }
  }
  function tool(op: Tool) {
    if (target !== undefined) place(target, op)
    else {
      select(selected === op ? undefined : op)
      warn('')
    }
  }
  const node =
    target === undefined ? undefined : [...target].reduce((n, i) => n.children[Number(i)], root)
  const active = selected ?? node?.op
  const { a, b } = inputs
  return (
    <div className="builder">
      <div className="builder-top">
        <strong>Expression builder</strong>
        <button
          disabled={!previous.length}
          onClick={() => {
            redo([...future, value])
            update(previous.at(-1)!)
            history(previous.slice(0, -1))
          }}
        >
          <Undo2 size={15} />
          Undo
        </button>
        <button
          disabled={!future.length}
          onClick={() => {
            history([...previous, value])
            update(future.at(-1)!)
            redo(future.slice(0, -1))
          }}
        >
          <Redo2 size={15} />
          Redo
        </button>
        <button onClick={() => update('')}>Use preset</button>
      </div>
      <Challenge root={root} inspect={(a, b) => editInputs({ a, b })} />
      <div className="load-circuit">
        <button onClick={() => commit('A')}>Start fresh</button>
        <span>Load figure</span>
        {examples.map((ex) => (
          <button key={ex.label} aria-pressed={value === ex.code} onClick={() => commit(ex.code)}>
            {ex.label}
          </button>
        ))}
      </div>
      <div className="palette" aria-label="Gate palette" role="group">
        {tools.map((op) => (
          <button
            key={op}
            aria-label={op}
            aria-pressed={selected === op}
            onPointerDown={(e) => {
              if (e.button !== 0 || !e.isPrimary) return
              e.currentTarget.setPointerCapture(e.pointerId)
              start.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
            }}
            onPointerMove={(e) => {
              const origin = start.current
              if (
                !origin ||
                origin.id !== e.pointerId ||
                (Math.hypot(e.clientX - origin.x, e.clientY - origin.y) < 5 && !drag)
              )
                return
              move({ op, x: e.clientX, y: e.clientY, path: hit(e) })
            }}
            onPointerUp={(e) => {
              const origin = start.current
              if (!origin || origin.id !== e.pointerId) return
              start.current = null
              // A quick release can arrive before React paints a drag preview.
              if (Math.hypot(e.clientX - origin.x, e.clientY - origin.y) >= 5 || drag) {
                const path = hit(e)
                if (path !== undefined) place(path, op)
                move(undefined)
              } else {
                tool(op)
              }
            }}
            onLostPointerCapture={() => {
              start.current = null
              move(undefined)
            }}
            onClick={(e) => {
              if (e.detail === 0) {
                tool(op)
              }
            }}
          >
            {op === 'A' || op === 'B' ? (
              <>
                <span className="palette-input">{op}</span>Input
              </>
            ) : (
              <>
                <SymbolGate op={op} />
                {op}
              </>
            )}
          </button>
        ))}
      </div>
      <div className="tool-hint" role="status">
        {warning ||
          (active ? (
            <>
              <b>{active}</b> ·{' '}
              {active === 'A' || active === 'B'
                ? 'Use this input in place of a branch.'
                : rules[active]}{' '}
              {node ? 'Choose a replacement above.' : 'Pick where to place it.'}
            </>
          ) : !root.children.length ? (
            'Drop your first gate on ' + root.op + ' below, or tap a gate and then ' + root.op + '.'
          ) : (
            'Drag a gate onto the circuit, or select a gate and then its destination.'
          ))}
        {node && node.children.length > 0 && (
          <button onClick={() => place(target!, 'remove')}>Remove gate · keep first input</button>
        )}
      </div>
      <div className="switches">
        {(['a', 'b'] as const).map((key) => (
          <button
            key={key}
            aria-pressed={!!inputs[key]}
            onClick={() => editInputs({ [key]: 1 - inputs[key] })}
          >
            {key.toUpperCase()}
            <i />
            {inputs[key]}
          </button>
        ))}
        <span>
          {trace(root).at(-1)!.name} = {signal(root, a, b)}
        </span>
      </div>
      <div ref={board} data-placing={!!drag || !!selected}>
        <Circuit root={root} bits={[a, b]} pick={pick} selected={target} hover={drag?.path} />
      </div>
      <div className="builder-help">
        <span>Green = 1 · Grey = 0 · Repeated letters share an input.</span>
        {wireButton}
        {resume}
        {practice}
      </div>
      <details>
        <summary>Gate guide and building tips</summary>
        <p>
          Start fresh with A. Drop a two-input gate on A to connect A and B. Drop NOT on any part to
          invert it. Select a gate to remove it. Place A or B to replace an entire branch. Build up
          to four layers.
        </p>
        <p>
          Use the switches to test your circuit. The book uses a plus sign for OR, a dot for AND and
          a bar for NOT. A small circle at a gate output reverses the bit.
        </p>
        {tools.map((op) =>
          op === 'A' || op === 'B' ? null : (
            <div className="gate-guide" key={op}>
              <button
                onClick={() => commit(op === 'NOT' ? 'NOT A' : op + ' A B')}
                aria-label={'Try ' + op}
              >
                <SymbolGate op={op} />
                {op}
              </button>
              <div>
                <Formula tex={formula(parseTree(op === 'NOT' ? 'NOT A' : op + ' A B'), true)} /> ·{' '}
                {rules[op]}
              </div>
            </div>
          ),
        )}
        <p>
          NAND and NOR are universal. Try making NOT with one NAND by connecting A to both inputs.
          Repeat with NOR and compare the output columns.
        </p>
      </details>
      <Trace root={root} a={a} b={b} setBits={(a, b) => editInputs({ a, b })} />
      {drag &&
        createPortal(
          <div className="gate-ghost" style={{ left: drag.x, top: drag.y }}>
            {drag.op === 'A' || drag.op === 'B' ? drag.op : <SymbolGate op={drag.op} caption />}
          </div>,
          document.body,
        )}
    </div>
  )
}
export const builder: NonNullable<Definition['custom']> = {
  Editor: Builder,
  keepOnPreset: true,
  replaces: ['first', 'last'],
  view({ a, b }, value) {
    if (isNetwork(value)) return networkView(decode(value), { a, b })
    const root = parseTree(value)
    const steps = trace(root)
    return {
      scene: null,
      readings: { 'Final output': String(signal(root, a, b)) },
      extraCells: {
        Expression: formula(root),
        ...Object.fromEntries(
          steps.slice(0, -1).map((step) => [step.name, String(signal(step.node, a, b))]),
        ),
      },
    }
  },
}
