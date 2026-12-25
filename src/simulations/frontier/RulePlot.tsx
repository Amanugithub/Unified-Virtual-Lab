import * as K from '../studio/kit'
import { sampleFunction } from '../functions/expression'
import { frame } from '../../framework/viewport'
export const read = (n: number) => (Number.isFinite(n) ? K.fmt(n) : 'Not defined')
export function RulePlot({
  at,
  x,
  holes = [],
  slope,
  pole,
}: {
  at: (v: number) => number
  x: number
  holes?: K.Point[]
  slope?: number
  pole?: number
}) {
  const value = (u: number) => (holes.some(([a]) => a === u) ? NaN : at(u))
  const y = value(x),
    defined = Number.isFinite(y),
    tangent = slope !== undefined && Number.isFinite(slope) && Number.isFinite(y)
  return (
    <K.Plane
      label="Function and selected input"
      independent
      xRange={[-7, 7]}
      yRange={frame([0, ...(Number.isFinite(y) && Math.abs(y) < 1e5 ? [y] : [])], 12)}
      keys={[
        ['Function', K.green],
        [defined ? 'Drag selected input' : 'Excluded input · drag ×', K.orange],
        ...(tangent ? [['Tangent', K.orange] as [string, string]] : []),
      ]}
      apply={['Set input', (x) => ({ x })]}
      inspect={(u) => 'Value ' + read(value(u))}
      trace={(u) => (Number.isFinite(value(u)) ? [[u, value(u)]] : [])}
    >
      {(g) => (
        <>
          {sampleFunction(at, g.left, g.right, g.bottom, g.top).map((line, i) => (
            <polyline
              key={i}
              points={line.map(g.point).join(' ')}
              stroke={K.green}
              fill="none"
              strokeWidth="3"
            />
          ))}
          {pole !== undefined && (
            <line
              x1={g.x(pole)}
              x2={g.x(pole)}
              y1={0}
              y2={g.height}
              stroke={K.violet}
              strokeDasharray="5 4"
            />
          )}
          {tangent && (
            <line
              x1={g.x(g.left)}
              x2={g.x(g.right)}
              y1={g.y(y + slope * (g.left - x))}
              y2={g.y(y + slope * (g.right - x))}
              stroke={K.orange}
              strokeWidth="2"
            />
          )}
          {holes.map(([a, b]) => (
            <circle
              key={a}
              cx={g.x(a)}
              cy={g.y(b)}
              r="6"
              stroke={K.green}
              strokeWidth="3"
              fill="white"
            />
          ))}
          <K.Handle
            label="Evaluation point"
            color={K.orange}
            badge={defined ? undefined : '×'}
            x={g.x(x)}
            y={defined ? g.y(y) : g.y(g.bottom) - 15}
            move={(u, v) => ({ x: g.unproject(u, v)[0] })}
          />
        </>
      )}
    </K.Plane>
  )
}
