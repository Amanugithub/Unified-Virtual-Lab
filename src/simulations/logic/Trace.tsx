import { Formula } from '../../framework/Math'
import { cases, formula, trace, signal, rules, type Node } from './tree'
export function Trace({
  root,
  a,
  b,
  setBits,
}: {
  root: Node
  a: number
  b: number
  setBits: (a: number, b: number) => void
}) {
  const steps = trace(root)
  const last = steps.at(-1)!
  return (
    <div className="math-view trace">
      <div className="logic-rule">
        <Formula tex={last.name + '=' + formula(root, true) + '=' + signal(root, a, b)} />
      </div>
      <strong>
        Follow the signal · {a}
        {b}
      </strong>
      <ol>
        {steps.map(({ node, name }) => (
          <li key={name}>
            <b>{name}</b> ·{' '}
            {node.op === 'A' || node.op === 'B'
              ? 'Copy ' + node.op
              : node.op +
                ' (' +
                node.children.map((child) => signal(child, a, b)).join(', ') +
                ')'}{' '}
            → <b>{signal(node, a, b)}</b>{' '}
            <span>
              {node.op === 'A' || node.op === 'B' ? 'A wire keeps the same bit.' : rules[node.op]}
            </span>
          </li>
        ))}
      </ol>
      <strong>Truth table</strong> · Select a row to trace it.
      <div className="trace-scroll">
        <table aria-label="Truth table">
          <thead>
            <tr>
              <th>A</th>
              <th>B</th>
              {steps.map((step) => (
                <th key={step.name}>{step.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cases.map(([x, y], i) => (
              <tr
                key={i}
                aria-current={x === a && y === b ? 'true' : undefined}
                onClick={() => setBits(x, y)}
              >
                <td>
                  <button
                    aria-label={'Trace ' + x + y}
                    onClick={(e) => {
                      e.stopPropagation()
                      setBits(x, y)
                    }}
                  >
                    {x}
                  </button>
                </td>
                <td>{y}</td>
                {steps.map((step) => (
                  <td key={step.name}>{signal(step.node, x, y)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
