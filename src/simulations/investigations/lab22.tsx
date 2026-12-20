import { frame } from '../../framework/viewport'
import { Plane } from '../../framework/Plane'
import { Handle } from '../../framework/Handle'
import { Formula } from '../../framework/Math'
import { fmt } from '../../framework/contracts'
import { workbench } from './MatrixEditor'
import { matrix } from './geometry'
import { green, violet, orange, field, investigation, Actions } from './shared'
const mat = (m: number[]) =>
  String.raw`\begin{pmatrix}${fmt(m[0])}&${fmt(m[1])}\\${fmt(m[2])}&${fmt(m[3])}\end{pmatrix}`
const map = investigation({
  activity: 'ACT-22',
  source: 'Mathematics 11 §§3.2–3.7 and 4.1–4.6',
  notes:
    'Each column is the image of a unit axis vector. The shaded area is the absolute determinant. The orange point is the product with the selected column vector. Inverse entries are rounded for display.',
  fields: ['a', 'b', 'c', 'd', 'x', 'y'].map((k, i) => ({
    ...field(
      k,
      ['Top left', 'Top right', 'Bottom left', 'Bottom right', 'Vector x', 'Vector y'][i],
      [1, 0, 0, 1, 1, 1][i],
      -10,
      10,
      0.25,
    ),
    reject: (n: number) =>
      Math.abs(n * 100 - Math.round(n * 100)) > 1e-8
        ? 'Use at most two decimal places.'
        : undefined,
  })),
  cases: [
    ['Identity map', {}, 'Record the determinant and the product.'],
    ['Flatten square', { b: 2, d: 0 }, 'Record the result and try to recover the original vector.'],
  ],
  metric: 'Determinant',
  predict: 'What if both columns point along one line?',
  conclude: 'Why does losing an area make a unique inverse impossible?',
  view(p) {
    const { a, b, c, d, x, y } = p
    const { det, output, inverse } = matrix(p)
    return {
      challenge: {
        goal: 'Reverse orientation and double the area.',
        hint: 'Swap columns to change the sign of a determinant.',
        why: 'A negative determinant reverses orientation and its magnitude is area.',
        met: det === -2,
      },
      scene: (
        <div className="math-view">
          <Formula
            tex={
              mat([a, b, c, d]) +
              String.raw`\binom{${x}}{${y}}=\binom{${fmt(output[0])}}{${fmt(output[1])}}`
            }
          />
          <Plane
            xRange={frame([1, a, b, a + b, x, output[0]])}
            yRange={frame([1, c, d, c + d, y, output[1]])}
            animation="Map square"
            label="Column vectors and transformed unit square"
            keys={[
              ['Column one', green],
              ['Column two', violet],
              ['Input', orange, 'dashed'],
              ['Product', orange, 'point'],
            ]}
          >
            {(grid, t) => {
              const amount = Math.max(0, (t - 0.2) / 0.8)
              const u = 1 + amount * (a - 1),
                v = c * amount,
                r = b * amount,
                s = 1 + amount * (d - 1)
              return (
                <>
                  <polygon
                    opacity={Math.min(1, t * 5)}
                    points={[
                      [0, 0],
                      [u, v],
                      [u + r, v + s],
                      [r, s],
                    ]
                      .map(([x, y]) => grid.point([x, y]))
                      .join(' ')}
                    fill="#9cdaca"
                    fillOpacity=".5"
                    stroke={green}
                  />
                  {[
                    [a, c],
                    [b, d],
                  ].map(([u, v], i) => (
                    <g key={i}>
                      <path
                        d={'M' + grid.point([0, 0]) + 'L' + grid.point([u, v])}
                        stroke={i ? violet : green}
                        strokeWidth="4"
                      />
                      <Handle
                        x={grid.x(u)}
                        y={grid.y(v)}
                        color={i ? violet : green}
                        label={'Column ' + (i + 1)}
                        move={(x, y) => ({
                          [i ? 'b' : 'a']: (x - grid.x(0)) / grid.scale,
                          [i ? 'd' : 'c']: (grid.y(0) - y) / grid.scale,
                        })}
                      />
                    </g>
                  ))}
                  <path
                    d={'M' + grid.point([0, 0]) + 'L' + grid.point([x, y])}
                    stroke="#c54f21"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx={grid.x(x)}
                    cy={grid.y(y)}
                    r="7"
                    stroke="#c54f21"
                    strokeWidth="2"
                    fill="white"
                  />
                  <circle
                    cx={grid.x(u * x + r * y)}
                    cy={grid.y(v * x + s * y)}
                    r="5"
                    fill={orange}
                    pointerEvents="none"
                  />
                </>
              )
            }}
          </Plane>
          <p>
            Drag the column tips.{' '}
            {inverse ? (
              <Formula tex={'A^{-1}=' + mat(inverse)} />
            ) : (
              'The square has collapsed. No inverse exists.'
            )}
          </p>
          <Actions
            items={[
              ['Quarter turn', { a: 0, b: -1, c: 1, d: 0 }],
              ['Mirror', { a: -1, b: 0, c: 0, d: 1 }],
              ['Double size', { a: 2, b: 0, c: 0, d: 2 }],
              ['Transpose', { b: c, c: b }],
              ['Shear', { a: 1, b: 2, c: 0, d: 1 }],
              ['Swap columns', { a: b, b: a, c: d, d: c }],
            ]}
          />
        </div>
      ),
      readings: {
        Determinant: fmt(det),
        Area: fmt(Math.abs(det)),
        Product: '(' + output.map(fmt).join(', ') + ')',
        Inverse: inverse ? 'Exists' : 'Singular',
      },
    }
  },
})

export default { ...map, version: '2', custom: workbench }
