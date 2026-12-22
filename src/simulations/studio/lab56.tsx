import {
  investigation,
  choice,
  whole,
  field,
  Plane,
  Handle,
  Actions,
  fmt,
  task,
  Explain,
  Formula,
  green,
  violet,
  orange,
  type Point,
} from './kit'
import { complex } from './maths'
const clean = (x: number) => (Math.abs(x) < 1e-10 ? 0 : x)
const polar = ([x, y]: Point) =>
  x || y ? fmt((Math.atan2(y, x) * 180) / Math.PI) + '°' : 'Undefined'
export default investigation({
  activity: 'ACT-56',
  source: 'Mathematics extension · complex arithmetic and plane transformations',
  notes:
    'Argand diagram, with principal arguments from −180° to 180°. Tiny floating-point residues display as zero. Powers use positive integer exponents. Purple input is used for binary operations.',
  fields: [
    field('a', 'Real part of z', 2, -5, 5, 0.1),
    field('b', 'Imaginary part of z', 1, -5, 5, 0.1),
    field('c', 'Real part of w', 0, -5, 5, 0.1),
    field('d', 'Imaginary part of w', 1, -5, 5, 0.1),
    choice('op', 'Operation', [
      'Add',
      'Subtract',
      'Multiply',
      'Divide',
      'Conjugate z',
      'Raise z to a power',
    ]),
    whole('power', 'Exponent', 2, 1, 5),
  ],
  cases: [
    ['Add i', {}, 'Identify the vertical translation.'],
    ['Multiply by i', { op: 2 }, 'Measure how the argument changes.'],
  ],
  metric: 'Real output',
  predict: 'What geometric action does multiplication by i produce?',
  conclude: 'Explain how multiplication combines moduli and arguments.',
  view(p) {
    const r = complex(p),
      z: Point = [p.a, p.b],
      w: Point = [p.c, p.d],
      points = [z, ...(p.op < 4 ? [w] : []), ...(r ? [r] : [])]
    const max = Math.max(3, ...points.flat().map(Math.abs)) * 1.25
    const value = ([x, y]: Point) =>
      fmt(clean(x)) + (clean(y) < 0 ? ' - ' : ' + ') + fmt(Math.abs(clean(y))) + 'i'
    return {
      challenge: task(
        'Make the product of two non-real numbers equal −1.',
        'Try i times i.',
        'The two quarter turns add up to a half turn.',
        p.op === 2 && !!p.b && !!p.d && !!r && Math.abs(r[0] + 1) < 1e-9 && Math.abs(r[1]) < 1e-9,
      ),
      scene: (
        <div className="math-view">
          <Formula
            tex={
              ['z+w', 'z-w', 'zw', 'z/w', '\\bar z', 'z^{' + p.power + '}'][p.op] +
              (r ? '=' + value(r) : '\\;\\text{undefined}')
            }
          />
          <Plane
            label="Argand diagram"
            keys={[
              ['z', green],
              ...(p.op < 4 ? [['w', violet] as [string, string]] : []),
              ['Result', orange],
            ]}
            xRange={[-max, max]}
            yRange={[-max, max]}
            inspect={(x, y) => value([x, y])}
            apply={['Move z', (a, b) => ({ a, b })]}
          >
            {(g) => (
              <>
                {p.op === 0 && r && (
                  <polyline
                    fill="none"
                    points={[z, r, w].map(g.point).join(' ')}
                    stroke="#83869a"
                    strokeDasharray="4 4"
                  />
                )}
                <circle
                  cx={g.x(0)}
                  cy={g.y(0)}
                  r={Math.hypot(...z) * g.scale}
                  stroke="#75acaa"
                  fill="none"
                  strokeDasharray="4 5"
                />
                {points.map(([x, y], i) => (
                  <path
                    key={i}
                    d={'M' + g.point([0, 0]) + 'L' + g.point([x, y])}
                    stroke={i === 0 ? green : i === 1 && p.op < 4 ? violet : orange}
                    strokeWidth="3"
                  />
                ))}
                {r && <circle cx={g.x(r[0])} cy={g.y(r[1])} r="7" fill={orange} />}
                {[z, w].slice(0, p.op < 4 ? 2 : 1).map(([x, y], i) => (
                  <Handle
                    key={i}
                    label={i ? 'w' : 'z'}
                    badge={i ? 'w' : 'z'}
                    color={i ? violet : green}
                    x={g.x(x)}
                    y={g.y(y)}
                    move={(a, b): Record<string, number> =>
                      i
                        ? { c: (a - g.x(0)) / g.scale, d: (g.y(0) - b) / g.scale }
                        : { a: (a - g.x(0)) / g.scale, b: (g.y(0) - b) / g.scale }
                    }
                  />
                ))}
              </>
            )}
          </Plane>
          <p>
            Drag the inputs. Horizontal measures the real part and vertical measures the imaginary
            part. The circle preserves the modulus of z.
          </p>
          <Actions
            items={[
              ['Quarter turn', { op: 2, c: 0, d: 1 }],
              ['Reflect', { op: 4 }],
              ['Square z', { op: 5, power: 2 }],
              ['Swap inputs', { a: p.c, b: p.d, c: p.a, d: p.b }],
              ['Divide by zero', { op: 3, c: 0, d: 0 }],
            ]}
          />
          <Explain title="Compare polar coordinates" tex="z=r(\cos\theta+i\sin\theta)">
            z has radius {fmt(Math.hypot(...z))} and angle {polar(z)}. w has radius{' '}
            {fmt(Math.hypot(...w))} and angle {polar(w)}. Multiplication adds the angles modulo a
            full turn. Division subtracts them when the divisor is nonzero.
          </Explain>
        </div>
      ),
      recordIssue: r ? undefined : 'Use a nonzero divisor.',
      readings: {
        'Real output': r ? fmt(clean(r[0])) : 'Undefined',
        'Imaginary output': r ? fmt(clean(r[1])) : '—',
        Modulus: r ? fmt(Math.hypot(...r)) : '—',
        Argument: r ? polar(r) : '—',
      },
    }
  },
})
