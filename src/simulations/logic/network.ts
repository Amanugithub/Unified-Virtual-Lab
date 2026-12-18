import { applyGate, arity, parseTree, type Gate, type Node } from './tree'
import type { Inputs } from '../../framework/contracts'

export type Part = { id: string; gate: Gate; x: number; y: number; from: string[] }
export type Network = { extra: number[]; parts: Part[]; out: string[] }
export type Socket = { id: string; index: number }
export const inputNames = (net: Network) => ['A', 'B', 'C', 'D'].slice(0, 2 + net.extra.length)
export const outputNames = (net: Network) => ['Y', 'Z'].slice(0, net.out.length)
export const blankNetwork = (): Network => ({ extra: [], parts: [], out: [''] })
export const isNetwork = (value: string) => value.startsWith('{')
// Network strings only come from this session's editor and example models.
export const decode = (value: string): Network => JSON.parse(value)
export const liveBits = (net: Network, p: Inputs) => [p.a, p.b, ...net.extra]
export function add(net: Network, gate: Gate, x: number, y: number) {
  let n = 1
  while (net.parts.some((g) => g.id === 'G' + n)) n++
  const part = { gate, id: 'G' + n, x, y, from: Array<string>(arity(gate)).fill('') }
  return { ...net, parts: [...net.parts, part] }
}
export function remove(net: Network, id: string): Network {
  const clear = (v: string) => (v === id ? '' : v)
  return {
    ...net,
    parts: net.parts.filter((p) => p.id !== id).map((p) => ({ ...p, from: p.from.map(clear) })),
    out: net.out.map(clear),
  }
}
export function connect(net: Network, source: string, to: Socket): Network {
  const sink = net.parts.find((p) => p.id === to.id)
  if (!sink && !outputNames(net).includes(to.id)) throw Error('Choose an input pin.')
  const replace = (v: string, i: number) => (i === to.index ? source : v)
  const next = sink
    ? {
        ...net,
        parts: net.parts.map((p) => (p === sink ? { ...p, from: p.from.map(replace) } : p)),
      }
    : { ...net, out: net.out.map((v, i) => (outputNames(net)[i] === to.id ? source : v)) }
  if (source && !inputNames(net).includes(source) && !net.parts.some((p) => p.id === source))
    throw Error('Choose a signal source.')
  ordered(next)
  return next
}

// Include unused gates so feedback cannot be hidden on a disconnected branch.
export function ordered(net: Network) {
  const sorted: Part[] = [],
    visiting = new Set<string>(),
    seen = new Set<string>()
  const gates = new Map(net.parts.map((p) => [p.id, p]))
  function visit(id: string) {
    if (visiting.has(id))
      throw Error(
        'That wire would create feedback. Use a signal that does not depend on this gate.',
      )
    const part = gates.get(id)
    if (!part || seen.has(id)) return
    visiting.add(id)
    part.from.forEach(visit)
    visiting.delete(id)
    seen.add(id)
    sorted.push(part)
  }
  net.parts.forEach((p) => visit(p.id))
  return sorted
}

export function evaluateNetwork(net: Network, bits: number[]) {
  const values: Record<string, number | undefined> = {}
  inputNames(net).forEach((name, i) => (values[name] = bits[i]))
  for (const part of ordered(net)) {
    const args = part.from.map((id) => values[id])
    if (args.every((v) => v !== undefined))
      values[part.id] = applyGate(part.gate, args[0], args[1] ?? 0)
  }
  net.out.forEach((id, i) => (values[outputNames(net)[i]] = values[id]))
  return values
}
export function combinations(net: Network) {
  const count = inputNames(net).length
  return Array.from({ length: 2 ** count }, (_, i) => {
    const bits = i.toString(2).padStart(count, '0').split('').map(Number)
    return { bits, values: evaluateNetwork(net, bits) }
  })
}
export function missing(net: Network) {
  for (const p of net.parts) {
    const i = p.from.indexOf('')
    if (i >= 0) return 'Connect input ' + (i + 1) + ' of ' + p.id + ' (' + p.gate + ').'
  }
  const i = net.out.indexOf('')
  if (i >= 0) return 'Connect output ' + outputNames(net)[i] + '.'
}
export function circuitText(net: Network) {
  return [
    ...ordered(net).map((p) => p.id + ' = ' + p.gate + '(' + p.from.join(', ') + ')'),
    ...net.out.map((v, i) => outputNames(net)[i] + ' = ' + v),
  ].join(' · ')
}
export function networkView(net: Network, inputs: Inputs) {
  const values = evaluateNetwork(net, liveBits(net, inputs))
  const readings = Object.fromEntries(
    outputNames(net).map((key) => ['Output ' + key, String(values[key] ?? 'Open')]),
  )
  return {
    scene: null,
    readings,
    recordIssue: missing(net),
    extraCells: {
      ...Object.fromEntries(
        inputNames(net)
          .slice(2)
          .map((k) => ['Input ' + k, String(values[k])]),
      ),
      Circuit: circuitText(net),
      ...Object.fromEntries(net.parts.map((p) => [p.id, String(values[p.id] ?? 'Open')])),
    },
  }
}

export function fromTree(code: string) {
  let net = blankNetwork()
  const rows: number[] = []
  function build(n: Node): { id: string; depth: number } {
    if (n.op === 'A' || n.op === 'B') return { id: n.op, depth: 0 }
    const children = n.children.map(build)
    const depth = 1 + Math.max(...children.map((c) => c.depth))
    const row = rows[depth] ?? 0
    rows[depth] = row + 1
    net = add(net, n.op, 180 + (depth - 1) * 156, 96 + row * 134)
    const part = net.parts.at(-1)!
    part.from = children.map((c) => c.id)
    return { id: part.id, depth }
  }
  const end = build(parseTree(code))
  net.out = [end.id]
  return net
}
export function halfAdder(): Network {
  const net = fromTree('XOR A B')
  return {
    ...net,
    parts: [...net.parts, { id: 'G2', gate: 'AND', x: 180, y: 230, from: ['A', 'B'] }],
    out: ['G1', 'G2'],
  }
}
export function majority(): Network {
  return {
    extra: [0],
    parts: [
      { id: 'G1', gate: 'AND', x: 170, y: 60, from: ['A', 'B'] },
      { id: 'G2', gate: 'AND', x: 170, y: 184, from: ['B', 'C'] },
      { id: 'G3', gate: 'AND', x: 170, y: 308, from: ['A', 'C'] },
      { id: 'G4', gate: 'OR', x: 306, y: 122, from: ['G1', 'G2'] },
      { id: 'G5', gate: 'OR', x: 442, y: 215, from: ['G4', 'G3'] },
    ],
    out: ['G5'],
  }
}

export function swapGate(net: Network, id: string, gate: Gate): Network {
  return {
    ...net,
    parts: net.parts.map((p) =>
      p.id === id ? { ...p, gate, from: [...p.from, ''].slice(0, arity(gate)) } : p,
    ),
  }
}

// In binary row order, flipping one bit locates the otherwise identical trial.
export function dependencies(net: Network, output: string) {
  const rows = combinations(net)
  const names = inputNames(net)
  return names.map((name, i) => {
    const mask = 1 << (names.length - i - 1)
    const low = rows.findIndex(
      (row, j) => (j & mask) === 0 && row.values[output] !== rows[j | mask].values[output],
    )
    return { name, pair: low < 0 ? null : [rows[low], rows[low | mask]] }
  })
}
