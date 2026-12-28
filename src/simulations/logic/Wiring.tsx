import { ControlHelp } from '../../framework/ControlHelp'
import { Dropdown } from '../../framework/Dropdown'
import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { SymbolGate } from './Circuit'
import { gateNames, type Gate } from './tree'
import {
  add,
  connect,
  swapGate,
  outputNames,
  inputNames,
  remove,
  type Network,
  type Socket,
} from './network'

type Point = { x: number; y: number }
type Jack = { source: string } | Socket
type Action = { insert: Gate } | { move: string } | { jack: Jack }
type Drag = { id: number; origin: Point; action: Action }
type Props = {
  net: Network
  values: Record<string, number | undefined>
  commit: (next: Network) => void
  toggle: (i: number) => void
}
const key = (p: Jack) => ('source' in p ? p.source : p.id + '-' + p.index)
function curve(a: Point, b: Point) {
  const t = Math.max(36, Math.abs(b.x - a.x) * 0.45)
  if (a.x > b.x - 12 && Math.abs(a.y - b.y) < 64) {
    const via = Math.max(12, Math.min(a.y, b.y) - 44)
    return `M${a.x} ${a.y} C${a.x + 52} ${a.y} ${a.x + 32} ${via} ${a.x} ${via} H${b.x} C${b.x - 32} ${via} ${b.x - 52} ${b.y} ${b.x} ${b.y}`
  }
  return `M${a.x} ${a.y} C${a.x + t} ${a.y},${b.x - t} ${b.y},${b.x} ${b.y}`
}

export function Wiring({ net, values, commit, toggle }: Props) {
  const viewport = useRef<HTMLDivElement>(null)
  const [available, setAvailable] = useState(0)
  const [fit, setFit] = useState(true)
  useLayoutEffect(() => {
    const frame = viewport.current!
    const measure = () => setAvailable(frame.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])
  const canvas = useRef<HTMLDivElement>(null)
  const drag = useRef<Drag | null>(null)
  const [preview, show] = useState<{ action: Action; point: Point }>()
  const [pending, arm] = useState<Jack>()
  const [active, select] = useState('')
  const [note, tell] = useState('')
  const inputs = inputNames(net),
    outputs = outputNames(net)
  const selected = net.parts.find((p) => p.id === active)
  const width = Math.max(604, ...net.parts.map((p) => p.x + 158))
  const height = Math.max(328, inputs.length * 88, ...net.parts.map((p) => p.y + 68))
  const scale = fit && available ? Math.min(1, available / width) : 1
  function reset() {
    arm(undefined)
    tell('')
    select('')
  }
  function edit(next: Network) {
    reset()
    commit(next)
  }
  function wire(a: Jack, b: Jack) {
    const source = 'source' in a ? a : 'source' in b ? b : null
    const target = 'id' in a ? a : 'id' in b ? b : null
    if (!source || !target) {
      arm(b)
      tell('Choose one output pin and one receiving pin.')
      return
    }
    try {
      edit(connect(net, source.source, target))
    } catch (e) {
      tell((e as Error).message)
      arm(undefined)
    }
  }
  function tap(jack: Jack) {
    tell('')
    select('')
    if (!pending) arm(jack)
    else if (key(pending) === key(jack)) arm(undefined)
    else wire(pending, jack)
  }
  function place(action: Action, point?: Point) {
    if ('jack' in action) return
    const other = net.parts.filter((p) => !('move' in action) || p.id !== action.move)
    const free = (x: number, y: number) =>
      other.every((p) => Math.abs(p.x - x) >= 128 || Math.abs(p.y - y) >= 106)
    if (!point) {
      outer: for (let y = 80; y < 5000; y += 124)
        for (let x = 172; x <= width - 144; x += 138) {
          if (free(x, y)) {
            point = { x, y }
            break outer
          }
        }
    }
    if (!point) return
    const x = Math.max(150, Math.min(width - 144, Math.round(point.x / 4) * 4))
    const y = Math.max(60, Math.round(point.y / 4) * 4)
    if (!free(x, y)) {
      tell('Leave more room between gates.')
      return
    }
    if ('insert' in action) {
      if (net.parts.length >= 24) {
        tell('This board holds 24 gates. Remove a gate to add another.')
        return
      }
      const next = add(net, action.insert, x, y)
      edit(next)
      select(next.parts.at(-1)!.id)
      requestAnimationFrame(() =>
        canvas.current
          ?.querySelector('[data-chip="' + next.parts.at(-1)!.id + '"]')
          ?.scrollIntoView({ block: 'nearest', inline: 'nearest' }),
      )
    } else {
      commit({ ...net, parts: net.parts.map((p) => (p.id === action.move ? { ...p, x, y } : p)) })
      arm(undefined)
      tell('')
      select(action.move)
    }
  }
  function position(e: PointerEvent) {
    const box = canvas.current!.getBoundingClientRect()
    return { x: (e.clientX - box.left) / scale, y: (e.clientY - box.top) / scale }
  }
  function begin(e: PointerEvent<HTMLButtonElement>, action: Action) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { id: e.pointerId, origin: { x: e.clientX, y: e.clientY }, action }
  }
  function moved(e: PointerEvent, d: Drag) {
    return Math.hypot(e.clientX - d.origin.x, e.clientY - d.origin.y) > 5
  }
  function cancel() {
    show(undefined)
    drag.current = null
  }
  function activate(action: Action) {
    if ('jack' in action) tap(action.jack)
    else if ('insert' in action) place(action)
    else {
      reset()
      select(active === action.move ? '' : action.move)
    }
  }
  function controls(action: Action) {
    return {
      onPointerDown: (e: PointerEvent<HTMLButtonElement>) => begin(e, action),
      onClick: (e: { detail: number }) => {
        if (!e.detail) activate(action)
      },
    }
  }
  const parts = net.parts.map((p) =>
    preview && 'move' in preview.action && preview.action.move === p.id
      ? { ...p, ...preview.point }
      : p,
  )
  const pins: { jack: Jack; point: Point; from?: string; label: string }[] = []
  const level = (i: number, n: number) => (height * (i + 1)) / (n + 1)
  inputs.forEach((id, i) =>
    pins.push({
      jack: { source: id },
      point: { x: 76, y: level(i, inputs.length) },
      label: id + ' output',
    }),
  )
  for (const p of parts) {
    pins.push({ jack: { source: p.id }, point: { x: p.x + 48, y: p.y }, label: p.id + ' output' })
    p.from.forEach((from, index) =>
      pins.push({
        jack: { id: p.id, index },
        from,
        point: { x: p.x - 48, y: p.y + (p.from.length === 1 ? 0 : index ? 14 : -14) },
        label: p.id + ' input ' + (index + 1),
      }),
    )
  }
  outputs.forEach((id, i) =>
    pins.push({
      jack: { id, index: 0 },
      from: net.out[i],
      point: { x: width - 76, y: level(i, outputs.length) },
      label: id + ' input',
    }),
  )
  const held = preview && 'jack' in preview.action ? preview.action.jack : pending
  const start = held && pins.find((p) => key(p.jack) === key(held))
  const ready = start && 'id' in start.jack && start.from
  return (
    <div
      className="wire-editor"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          cancel()
          reset()
        }
      }}
      onPointerMove={(e) => {
        const d = drag.current
        if (d?.id === e.pointerId && moved(e, d)) show({ action: d.action, point: position(e) })
      }}
      onPointerCancel={cancel}
      onPointerUp={(e) => {
        const d = drag.current
        if (!d || d.id !== e.pointerId) return
        cancel()
        if (!moved(e, d)) {
          activate(d.action)
          return
        }
        if ('jack' in d.action) {
          const el = document
            .elementFromPoint(e.clientX, e.clientY)
            ?.closest<HTMLElement>('[data-jack]')
          const end = pins.find((p) => key(p.jack) === el?.dataset.jack)
          if (end) wire(d.action.jack, end.jack)
          else tap(d.action.jack)
        } else {
          const point = position(e)
          if (point.x >= 0 && point.x <= width && point.y >= 0 && point.y <= height)
            place(d.action, point)
        }
      }}
    >
      <div className="gate-rack">
        {gateNames.map((g) => (
          <button key={g} aria-label={'Add ' + g} {...controls({ insert: g })}>
            <SymbolGate op={g} />
            {g}
          </button>
        ))}
      </div>
      <div className="wire-status" role="status">
        <span>
          {note ||
            (start
              ? start.label +
                ' selected. Choose ' +
                ('source' in start.jack ? 'an input pin.' : 'a source pin.')
              : selected
                ? selected.id + ' · Move or swap. NOT keeps input 1.'
                : 'Tap or drag a gate to add it. Join two pins by tapping each or dragging between them.')}
        </span>
        {ready && pending && 'id' in pending && (
          <button onClick={() => edit(connect(net, '', pending))}>Unplug</button>
        )}
        {pending && <button onClick={reset}>Cancel</button>}
        {selected && (
          <>
            <ControlHelp
              label="Gate type"
              text="Replace the selected gate with another logic rule. Check that all its inputs are connected."
            />{' '}
            <Dropdown
              label="Gate type"
              value={selected.gate}
              options={gateNames.map((name) => ({ label: name, value: name }))}
              onChange={(op) => {
                commit(swapGate(net, selected.id, op as Gate))
                tell('')
              }}
            />
            <button onClick={() => edit(remove(net, active))}>Delete {active}</button>
          </>
        )}
      </div>
      {available > 0 && width > available && (
        <div className="board-zoom">
          <button onClick={() => setFit(!fit)}>{fit ? 'Full size' : 'Fit circuit'}</button>
          <small>
            {fit ? 'Open full size for larger pins.' : 'Scroll to reach the rest of the circuit.'}
          </small>
        </div>
      )}
      <div ref={viewport} className="wire-scroll" tabIndex={0} aria-label="Wiring canvas">
        <div className="wire-frame" style={{ width: width * scale, height: height * scale }}>
          <div
            className="wire-board"
            ref={canvas}
            style={{ width, height, transform: 'scale(' + scale + ')' }}
          >
            <svg width={width} height={height} aria-hidden="true">
              {pins.map((pin) => {
                if (!pin.from) return null
                const source = pins.find((p) => key(p.jack) === pin.from)!
                const path = curve(source.point, pin.point)
                return (
                  <g key={key(pin.jack)}>
                    <path d={path} stroke="var(--night-inset, #f5faf8)" strokeWidth="7" />
                    <path className="cable" data-bit={values[pin.from]} d={path} strokeWidth="3" />
                  </g>
                )
              })}
              {start && preview && 'jack' in preview.action && (
                <path
                  d={curve(start.point, preview.point)}
                  stroke="var(--night-purple, #6f54b5)"
                  strokeWidth="3"
                  strokeDasharray="6 4"
                />
              )}
            </svg>
            {inputs.map((name, i) => (
              <button
                className="wire-bit"
                key={name}
                aria-label={'Toggle ' + name}
                aria-pressed={!!values[name]}
                style={{ left: 8, top: level(i, inputs.length) }}
                onClick={() => toggle(i)}
              >
                {name} {values[name]}
              </button>
            ))}
            {outputs.map((name, i) => (
              <span
                key={name}
                className="wire-bit result-bit"
                data-bit={values[name]}
                style={{ right: 8, top: level(i, outputs.length) }}
              >
                {name} {values[name] ?? '?'}
              </span>
            ))}
            {parts.map((p) => (
              <button
                key={p.id}
                className="wire-chip"
                data-chip={p.id}
                aria-label={p.id + ' ' + p.gate}
                aria-pressed={active === p.id}
                style={{ left: p.x, top: p.y }}
                {...controls({ move: p.id })}
                onKeyDown={(e) => {
                  if (e.key === 'Delete') edit(remove(net, p.id))
                  if (e.key.startsWith('Arrow')) {
                    e.preventDefault()
                    const delta = e.shiftKey ? 32 : 8
                    place(
                      { move: p.id },
                      {
                        x:
                          p.x +
                          (e.key === 'ArrowRight' ? delta : e.key === 'ArrowLeft' ? -delta : 0),
                        y: Math.min(
                          height - 60,
                          p.y + (e.key === 'ArrowDown' ? delta : e.key === 'ArrowUp' ? -delta : 0),
                        ),
                      },
                    )
                  }
                }}
              >
                <span>
                  {p.id} · {values[p.id] ?? '?'}
                </span>
                <SymbolGate op={p.gate} caption />
              </button>
            ))}
            {pins.map(({ jack, point, from, label }) => (
              <button
                className="jack"
                key={key(jack)}
                data-jack={key(jack)}
                data-source={'source' in jack}
                data-connected={!!from}
                aria-pressed={!!held && key(held) === key(jack)}
                data-ready={!!held && 'source' in held !== 'source' in jack}
                style={{ left: point.x, top: point.y }}
                title={label + (from ? ' from ' + from : '')}
                aria-label={label + (from ? ' from ' + from : '')}
                {...controls({ jack })}
              />
            ))}
            {preview && 'insert' in preview.action && (
              <div className="insert-ghost" style={{ left: preview.point.x, top: preview.point.y }}>
                <SymbolGate op={preview.action.insert} caption />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
