import { Accuracy } from './Compare'
import {
  investigation,
  choice,
  field,
  whole,
  Actions,
  Rotate,
  Plane,
  Handle,
  fmt,
  task,
  Explain,
  type V,
  type Point,
  Formula,
  Play,
} from './kit'
import { integral, profiles } from './maths'
export default investigation({
  activity: 'ACT-60',
  source: 'Mathematics 12 §2.3 · introduction to integration. Washers and solids are extensions.',
  notes:
    'Two nonnegative profiles over the interval from zero to L. Dimensions use a common length unit. The offset lifts both profiles away from the x-axis. Rotating gives washers. Numerical slices compare with analytical area and volume.',
  fields: [
    choice('kind', 'Region', profiles),
    choice('mode', 'Measure', ['Area', 'Volume about x']),
    field('length', 'Length L', 3, 0.5, 8, 0.1),
    field('height', 'Height H', 2, 0.5, 6, 0.1),
    field('offset', 'Vertical offset', 0, 0, 3, 0.1),
    whole('slices', 'Slices', 8, 1, 80),
    { ...choice('rule', 'Sample position', ['Left', 'Midpoint', 'Right']), initial: 1 },
    field('first', 'Power curves · first exponent', 1, 0.5, 6, 0.5),
    field('second', 'Power curves · second exponent', 3, 0.5, 6, 0.5),
    whole('strip', 'Inspect strip', 1, 1, 80),
    whole('sweep', 'Rotation (°)', 270, 0, 360),
  ],
  cases: [
    ['Eight slices', {}, 'Compare the triangular area and rectangular sum.'],
    ['Revolve the line', { mode: 1, sweep: 360 }, 'Compare the washers with a cone.'],
  ],
  metric: 'Exact measure',
  predict: 'Will a vertical shift affect area and volume in the same way?',
  conclude:
    'Compare left and midpoint estimates. Why must the larger radius be chosen after a crossing?',
  view(p) {
    const q = integral(p),
      exact = p.mode ? q.volume : q.exactArea,
      H = p.height + p.offset,
      index = Math.min(p.strip, p.slices) - 1,
      strip = q.slices[index]
    return {
      challenge: task(
        'Make a hollow cylinder with nonzero inner radius.',
        'Rotate the two parallel lines through a full turn.',
        'Subtract the inner cylinder from the outer cylinder.',
        !!p.mode && p.kind === 3 && p.sweep === 360,
      ),
      scene: (
        <div className="math-view">
          <strong>
            {profiles[p.kind]} · {p.mode ? 'washer volume' : 'area between curves'}
          </strong>
          <Formula
            tex={
              'u=x/L,\\quad (f,g)=(' +
              [
                'u,0',
                'u,u^2',
                '\\sqrt{1-(2u-1)^2},0',
                '1,1/2',
                'u,1-u',
                'u^{' + p.first + '},u^{' + p.second + '}',
              ][p.kind] +
              ')'
            }
          />
          <p>Scale both profiles by H and add the offset.</p>
          <Plane
            label="Integration strips"
            xLabel="x"
            yLabel="Height"
            xRange={[0, p.length]}
            yRange={[0, H * 1.15]}
            keys={[
              ['First curve', '#126e5c'],
              ['Second curve', '#6841ad'],
              ['Strip', '#d58830'],
            ]}
            apply={[
              'Inspect strip',
              (x) => ({ strip: Math.min(p.slices, Math.floor((x * p.slices) / p.length) + 1) }),
            ]}
            inspect={(x) => 'Gap ' + fmt(Math.abs(q.f(x / p.length)[0] - q.f(x / p.length)[1]))}
          >
            {(g) => (
              <>
                {q.slices.map(({ outer, inner }, i) => (
                  <rect
                    key={i}
                    x={g.x((i * p.length) / p.slices)}
                    y={g.y(outer)}
                    width={g.x(p.length / p.slices) - g.x(0)}
                    height={g.y(inner) - g.y(outer)}
                    fill={i === index ? '#efb457dd' : '#efb45755'}
                    stroke="#bd7728"
                    strokeWidth=".7"
                  />
                ))}
                {[0, 1].map((j) => (
                  <polyline
                    key={j}
                    points={Array.from({ length: 241 }, (_, i) =>
                      g.point([(i * p.length) / 240, q.f(i / 240)[j]] as Point),
                    ).join(' ')}
                    fill="none"
                    stroke={j ? '#6841ad' : '#126e5c'}
                    strokeWidth="3"
                  />
                ))}
                <Handle
                  label="Inspect strip"
                  x={g.x(((index + 0.5) * p.length) / p.slices)}
                  y={g.y(strip.outer)}
                  move={(u, v) => ({
                    strip: Math.min(
                      p.slices,
                      Math.floor((g.unproject(u, v)[0] * p.slices) / p.length) + 1,
                    ),
                  })}
                />
              </>
            )}
          </Plane>
          <p>
            Drag the orange point to inspect a strip. Strip {index + 1} of {p.slices} · sample at{' '}
            {fmt(strip.u * p.length)}. Outer height {fmt(strip.outer)}, inner height{' '}
            {fmt(strip.inner)}. Contribution {fmt(p.mode ? strip.volume : strip.area)}{' '}
            {p.mode ? 'cubic' : 'square'} units.
          </p>
          <Actions
            items={[
              ['Revolve', { mode: 1, sweep: 360 }],
              ['Lift both curves', { offset: 1 }],
              ['More strips', { slices: 2 * p.slices }],
              ['Power curves', { kind: 5 }],
              ['Use midpoint', { rule: 1 }],
              ['Crossing example', { kind: 4 }],
            ]}
          />
          {!!p.mode && (
            <>
              <Rotate label="Solid of revolution with inner and outer surfaces">
                {(project) => {
                  const scale = 134 / Math.hypot(p.length / 2, H)
                  const point = (u: number, r: number, j: number) => {
                    const t = (p.sweep * Math.PI * j) / 4320
                    return project([
                      (u - 0.5) * p.length * scale,
                      r * scale * Math.cos(t),
                      r * scale * Math.sin(t),
                    ] as V)
                  }
                  return (
                    <>
                      {[0, 1].flatMap((side) =>
                        Array.from({ length: 41 }, (_, i) => {
                          const r = q.f(i / 40).sort((a, b) => a - b)[side]
                          return (
                            <polyline
                              key={side + '-' + i}
                              points={Array.from({ length: 25 }, (_, j) =>
                                point(i / 40, r, j)
                                  .slice(0, 2)
                                  .join(','),
                              ).join(' ')}
                              fill="none"
                              stroke={side ? '#80e5d2' : '#ffbe76'}
                              opacity={side ? 0.58 : 0.86}
                            />
                          )
                        }),
                      )}
                      {[strip.inner, strip.outer].map((r, k) => (
                        <polyline
                          key={'slice-' + k}
                          points={Array.from({ length: 49 }, (_, j) =>
                            point(strip.u, r, j / 2)
                              .slice(0, 2)
                              .join(','),
                          ).join(' ')}
                          fill="none"
                          stroke="#fff"
                          strokeWidth="3"
                        />
                      ))}
                      {[0, 24].flatMap((j) =>
                        q.slices.map(({ u, outer, inner }, i) => (
                          <polyline
                            key={j + '-' + i}
                            points={[outer, inner]
                              .map((v) => point(u, v, j).slice(0, 2).join(','))
                              .join(' ')}
                            stroke="#fff1c2"
                          />
                        )),
                      )}
                    </>
                  )
                }}
              </Rotate>
              <Play name="sweep" param="sweep" value={p.sweep} end={360} step={5} />
              <p>
                Teal outside, amber inside. White marks the selected section. The sweep reveals the
                geometry. Readings describe a complete revolution.
              </p>
            </>
          )}
          <Accuracy p={p} />
          <Explain
            title="Check the integral"
            tex={
              p.mode ? 'V=\\pi\\int_0^L(R^2-r^2)\\,dx' : 'A=\\int_0^L |f_{scaled}-g_{scaled}|\\,dx'
            }
          >
            Each strip has width {fmt(p.length / p.slices)}. Area {fmt(q.exactArea)} square units.
            Full volume {fmt(q.volume)} cubic units. The difference of two squares gives the washer
            area after multiplying by π.
          </Explain>
        </div>
      ),
      readings: {
        Measure: p.mode ? 'Volume' : 'Area',
        'Exact measure': fmt(exact),
        Estimate: fmt(q.approx),
        'Absolute error': fmt(Math.abs(q.approx - exact)),
        'Strip width': fmt(p.length / p.slices),
      },
    }
  },
})
