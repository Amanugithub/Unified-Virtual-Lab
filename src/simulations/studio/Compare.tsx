import { useState, useContext, useMemo, type ReactNode } from 'react'
import { Edit } from '../../framework/manipulation'
import { Chart, fmt, type Inputs } from './kit'
import { estimate, convergence } from './maths'
export const methods = [
  'Simple random',
  'Proportional stratified',
  'Systematic',
  'Whole clusters',
  'Convenience',
]
function Fold({ name, children }: { name: string; children: ReactNode }) {
  const [active, show] = useState(false)
  return (
    <details className="lab-task" onToggle={(e) => show(e.currentTarget.open)}>
      <summary>{name}</summary>
      {active && children}
    </details>
  )
}
export function Surveys({ p }: { p: Inputs }) {
  return (
    <Fold name="Compare all five designs">
      <Results p={p} />
    </Fold>
  )
}
function Results({ p }: { p: Inputs }) {
  const edit = useContext(Edit)
  const { groups, seed, trials } = p
  const runs = useMemo(
    () => methods.map((_, method) => estimate({ method, groups, seed, trials })),
    [groups, seed, trials],
  )
  const max = Math.max(0.01, ...runs.map((r) => r.rmse))
  return (
    <>
      <p>
        Same population, same {groups * 10} scores per draw and {trials} trials. Select a design to
        inspect it above.
      </p>
      <div className="study-bars">
        {runs.map(({ bias, spread, rmse }, i) => (
          <div key={i}>
            <button
              className="design-choice"
              aria-pressed={i === p.method}
              onClick={() => edit({ method: i })}
            >
              {methods[i]}
            </button>
            <div>
              <div
                style={{
                  width: (100 * rmse) / max + '%',
                  background: i === p.method ? '#197466' : '#7866b1',
                }}
              />
            </div>
            <small>
              Mean error {fmt(bias)} · spread {fmt(spread)} · RMS error {fmt(rmse)}
            </small>
          </div>
        ))}
      </div>
      <p>
        Bar length shows root mean square error in score points. A short bar means smaller errors in
        this run. Try a census, then reduce the sample to ten and compare the row clusters with the
        two strata.
      </p>
    </>
  )
}
export function Accuracy({ p }: { p: Inputs }) {
  return (
    <Fold name="Compare integration rules">
      <Errors p={p} />
    </Fold>
  )
}
function Errors({ p }: { p: Inputs }) {
  const edit = useContext(Edit)
  const { kind, length, height, offset, first, second, mode } = p
  const curves = useMemo(
    () => convergence({ kind, length, height, offset, first, second, mode, slices: 1, rule: 1 }),
    [kind, length, height, offset, first, second, mode],
  )
  const names = ['Left', 'Midpoint', 'Right']
  const colors = ['#8555b2', '#147667', '#c14c19']
  const max = Math.max(1e-9, ...curves.flat().map(([, e]) => Math.abs(e))) * 1.1
  return (
    <>
      <p>
        Signed error = estimate − exact measure. Below zero means the rectangles or washers
        underestimate the result.
      </p>
      <Chart
        title={mode ? 'Volume error' : 'Area error'}
        xLabel="Slice count"
        discrete
        x={[1, 80]}
        y={[-max, max]}
        lines={curves.map((points, i) => ({ points, name: names[i], color: colors[i] }))}
        marker={curves[p.rule][p.slices - 1]}
        apply={['Use slice count', (slices) => ({ slices })]}
      />
      <div className="presets">
        {names.map((name, rule) => (
          <button key={name} aria-pressed={rule === p.rule} onClick={() => edit({ rule })}>
            {name} · {fmt(curves[rule][p.slices - 1][1])}
          </button>
        ))}
      </div>
      <p>
        Compare {p.slices} slices with twice as many. For a straight line the midpoint gives exact
        area, but revolving it squares the radius. Does the same rule still give exact volume?
      </p>
    </>
  )
}
