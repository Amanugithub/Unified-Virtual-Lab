export const gateNames = ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR'] as const
export const tools = [...gateNames, 'A', 'B'] as const
export type Gate = (typeof gateNames)[number]
export type Tool = (typeof tools)[number]
export type Node = { op: Tool; children: Node[] }
export const rules: Record<Gate, string> = {
  AND: 'Both inputs must be 1. Think of two switches in series.',
  OR: 'Either input or both can be 1. Think of two switches in parallel.',
  NOT: 'One input. The small circle inverts the signal, so 0 becomes 1 and 1 becomes 0.',
  NAND: 'AND followed by inversion. Only two 1s give 0.',
  NOR: 'OR followed by inversion. Only two 0s give 1.',
  XOR: 'Extension. The extra curve marks exclusive OR. Exactly one input must be 1.',
}
export const arity = (op: Tool) => (op === 'A' || op === 'B' ? 0 : op === 'NOT' ? 1 : 2)
export function parseTree(code: string): Node {
  const words = code.split(' ')
  let i = 0
  function read(depth: number): Node {
    const op = words[i++] as Tool
    if (!tools.includes(op)) throw Error('Missing input or unknown gate.')
    if (depth > 4) throw Error('Use up to four layers of gates.')
    return { op, children: Array.from({ length: arity(op) }, () => read(depth + 1)) }
  }
  const result = read(0)
  if (i !== words.length) throw Error('Unused inputs.')
  return result
}
export function encode(node: Node): string {
  return [node.op, ...node.children.map(encode)].join(' ')
}
export function replace(node: Node, path: string, op: Tool | 'remove'): Node {
  if (path)
    return {
      ...node,
      children: node.children.map((child, i) =>
        i === Number(path[0]) ? replace(child, path.slice(1), op) : child,
      ),
    }
  const a: Node = { op: 'A', children: [] },
    b: Node = { op: 'B', children: [] }
  if (op === 'remove') return node.children[0] ?? node
  if (!arity(op)) return { op, children: [] }
  if (op === 'NOT') return { op, children: [node] }
  return { op, children: [node.children[0] ?? a, node.children[1] ?? b] }
}
export function applyGate(op: Gate, left: number, right: number) {
  switch (op) {
    case 'NOT':
      return 1 - left
    case 'OR':
      return left | right
    case 'AND':
      return left & right
    case 'XOR':
      return left ^ right
    case 'NOR':
      return 1 - (left | right)
    case 'NAND':
      return 1 - (left & right)
  }
}
export function signal({ op, children }: Node, a: number, b: number): number {
  if (op === 'A') return a
  if (op === 'B') return b
  return applyGate(op, signal(children[0], a, b), children[1] ? signal(children[1], a, b) : 0)
}
export function formula({ op, children }: Node, tex = false): string {
  if (op === 'A' || op === 'B') return op
  const left = formula(children[0], tex)
  if (op === 'NOT') return tex ? '\\overline{' + left + '}' : 'NOT ' + left
  const right = formula(children[1], tex)
  if (!tex) return '(' + left + ' ' + op + ' ' + right + ')'
  const sign = op === 'XOR' ? '\\oplus ' : op === 'AND' || op === 'NAND' ? '\\cdot ' : '+'
  const inner = left + sign + right
  return op === 'NOR' || op === 'NAND' ? '\\overline{' + inner + '}' : '(' + inner + ')'
}
export const cases = [
  [0, 0],
  [0, 1],
  [1, 0],
  [1, 1],
]
export const examples: { label: string; code: string; columns: Record<string, string> }[] = [
  { label: '5.31', code: 'AND OR A B B', columns: { '0': 'C', '1': 'D', '': 'Q' } },
  { label: '5.32', code: 'NAND NOR A B NOT B', columns: { '1': 'C', '0': 'D', '': 'E' } },
  { label: '5.34', code: 'NOT NAND A B', columns: { '0': 'C', '': 'Y' } },
  { label: '5.35', code: 'OR NOT A NOT B', columns: { '0': 'C', '1': 'D', '': 'Y' } },
]

// Paths identify occurrences, including repeated references to the same input.
export function trace(root: Node) {
  const example = examples.find((item) => item.code === encode(root))
  const labels: Record<string, string> = example?.columns ?? {}
  const steps: { path: string; name: string; node: Node }[] = []
  function visit(node: Node, path: string) {
    node.children.forEach((child, i) => visit(child, path + i))
    if (path && !node.children.length && !labels[path]) return
    steps.push({
      node,
      path,
      name: labels[path] ?? (path ? String.fromCharCode(67 + steps.length) : 'Y'),
    })
  }
  visit(root, '')
  return steps.sort((a, b) => a.name.localeCompare(b.name))
}
