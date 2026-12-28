import { signal, trace, type Node, type Gate } from './tree'

export function SymbolGate({ op, caption = false }: { op: Gate; caption?: boolean }) {
  const curved = op === 'OR' || op === 'NOR' || op === 'XOR'
  const invert = op === 'NOT' || op === 'NAND' || op === 'NOR'
  return (
    <svg
      className={'gate-symbol symbol-' + op}
      viewBox="0 0 100 64"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinejoin="round"
    >
      <path d={op === 'NOT' ? 'M0 32H22' : 'M0 18H28 M0 46H28'} />
      <path d="M77 32H100" />
      {op === 'XOR' && <path d="M7 5Q31 32 7 59" />}
      <path
        fill="var(--tint)"
        d={
          op === 'NOT'
            ? 'M20 5L78 32L20 59Z'
            : curved
              ? 'M15 5Q61 3 78 32Q61 61 15 59Q39 32 15 5Z'
              : 'M15 5H50A27 27 0 0 1 50 59H15Z'
        }
      />
      {invert && <circle cx="83" cy="32" r="5.5" fill="white" />}
      {caption && (
        <text
          x={op === 'NOT' ? 40 : 46}
          y="36"
          textAnchor="middle"
          fontSize={op === 'NAND' ? 13 : 14}
          fontWeight="750"
          fill="currentColor"
          stroke="none"
        >
          {op}
        </text>
      )}
    </svg>
  )
}

type Position = { node: Node; path: string; x: number; y: number }
function layout(root: Node) {
  const nodes: Position[] = [],
    wires: { from: Position; to: Position; dy: number }[] = []
  let leaves = 0
  function visit(node: Node, path: string): Position {
    const kids = node.children.map((child, i) => visit(child, path + i))
    const x = kids.length ? Math.max(...kids.map((k) => k.x)) + 134 : 40
    const y = kids.length ? (kids[0].y + kids[kids.length - 1].y) / 2 : 48 + leaves++ * 82
    const pos = { node, path, x, y }
    nodes.push(pos)
    kids.forEach((from, i) =>
      wires.push({ from, to: pos, dy: kids.length === 1 ? 0 : i ? 14 : -14 }),
    )
    return pos
  }
  const end = visit(root, '')
  return { nodes, wires, width: end.x + 103, height: leaves * 82 + 18, end }
}
type Props = {
  root: Node
  bits?: number[]
  selected?: string
  hover?: string
  pick?: (path: string) => void
}
export function Circuit({ root, bits, selected, hover, pick }: Props) {
  const { nodes, wires, width, height, end } = layout(root)
  const steps = trace(root)
  const read = (n: Node) => (bits ? signal(n, bits[0], bits[1]) : undefined)
  const name = (path: string) => steps.find((step) => step.path === path)?.name
  const pin = (n: Position) => n.x + (n.node.children.length ? 50 : 27)
  return (
    <div className="circuit-scroll">
      <div
        className="circuit"
        style={{
          maxWidth: width * 1.14,
          minWidth: width * 0.65,
          aspectRatio: width + '/' + height,
        }}
      >
        <svg
          className="wires"
          viewBox={'0 0 ' + width + ' ' + height}
          aria-hidden="true"
          strokeWidth="3"
          fill="none"
        >
          {wires.map(({ from, to, dy }) => {
            const start = pin(from),
              finish = to.x - 50
            return (
              <path
                key={from.path}
                data-bit={read(from.node)}
                d={`M${start} ${from.y}H${(start + finish) / 2}V${to.y + dy}H${finish}`}
              />
            )
          })}
          <path data-bit={read(root)} d={`M${pin(end)} ${end.y}H${width - 15}`} />
          <circle
            cx={width - 15}
            cy={end.y}
            r="5"
            fill={read(root) ? 'var(--night-mint, #11705a)' : '#73858a'}
          />
        </svg>
        {nodes.map(({ node, path, x, y }) => {
          const label = name(path),
            output = read(node)
          const content = (
            <>
              {node.op === 'A' || node.op === 'B' ? (
                <span className="terminal" data-bit={output}>
                  {node.op}
                  {bits ? ' ' + output : ''}
                </span>
              ) : (
                <SymbolGate op={node.op} caption />
              )}
              {label && (
                <span className="signal-name" data-bit={output}>
                  {label}
                  {bits ? ' · ' + output : ''}
                </span>
              )}
            </>
          )
          const style = {
            left: (x / width) * 100 + '%',
            top: (y / height) * 100 + '%',
            width: ((node.children.length ? 100 : 54) / width) * 100 + '%',
            height: (64 / height) * 100 + '%',
          }
          return pick ? (
            <button
              key={path}
              style={style}
              className="logic-part"
              data-path={path}
              data-hover={hover === path}
              aria-pressed={selected === path}
              aria-label={(label || 'Input ' + path) + ' · ' + node.op + ' · ' + output}
              onClick={() => pick(path)}
            >
              {content}
            </button>
          ) : (
            <div className="logic-part" style={style} key={path}>
              {content}
            </div>
          )
        })}
      </div>
    </div>
  )
}
