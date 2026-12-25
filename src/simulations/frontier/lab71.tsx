import * as K from '../studio/kit'
import * as M from './maths'

function display(p: K.Inputs) {
  const r = M.geometry(p),
    point = r.point(p.t),
    range = Math.max(7, ...point.map((v) => Math.abs(v) + 1))

  return {
    scene: (
      <div className="math-view">
        <K.Plane
          label="Line and circle"
          xRange={[-range, range]}
          yRange={[-range, range]}
          keys={[
            ['Line', K.green],
            ['Circle', K.violet],
            ['Moving point', K.orange],
          ]}
          apply={['Move anchor', (ax, ay) => ({ ax, ay })]}
        >
          {(g) => (
            <>
              <circle
                cx={g.x(0)}
                cy={g.y(0)}
                r={p.radius * g.scale}
                stroke={K.violet}
                fill="#7966c319"
                strokeWidth="2"
              />
              <polyline
                points={[-1, 1].map((k) => g.point(r.point(k * 1000))).join(' ')}
                stroke={K.green}
                strokeWidth="2"
              />
              <polyline
                points={g.point([0, 0]) + ' ' + g.point(r.point(r.centre))}
                stroke={K.green}
                strokeDasharray="4 3"
              />
              {r.roots.map((t) => (
                <circle
                  key={t}
                  cx={g.x(r.point(t)[0])}
                  cy={g.y(r.point(t)[1])}
                  r="6"
                  fill={K.green}
                />
              ))}
              <K.Handle
                label="Circle radius"
                x={g.x(0)}
                y={g.y(p.radius)}
                color={K.green}
                move={(u, v) => ({ radius: Math.hypot(...g.unproject(u, v)) })}
              />
              <K.Handle
                label="Line anchor"
                x={g.x(p.ax)}
                y={g.y(p.ay)}
                color={K.violet}
                move={(u, v) => {
                  const [ax, ay] = g.unproject(u, v)
                  return { ax, ay }
                }}
              />
              <K.Handle
                label="Move along line"
                x={g.x(point[0])}
                y={g.y(point[1])}
                move={(u, v) => {
                  const [x, y] = g.unproject(u, v)
                  const [dx, dy] = r.point(1)
                  return { t: (x - p.ax) * (dx - p.ax) + (y - p.ay) * (dy - p.ay) }
                }}
              />
            </>
          )}
        </K.Plane>
        <p>
          Drag purple to shift the line, green to resize the circle and orange to travel along the
          line.
        </p>
        <K.Play name="Trace" param="t" value={p.t} start={-10} end={10} step={0.1} />
        <K.Explain title="Solve for the crossings" tex="t=-A\cdot\mathbf d\pm\sqrt{r^2-d_\perp^2}">
          The dashed segment is perpendicular to the line. Subtract its squared length from the
          squared radius to find the squared half-chord.
        </K.Explain>
      </div>
    ),
    readings: {
      Intersections: String(r.roots.length),
      Distance: K.fmt(r.distance),
      'Crossing parameters': r.roots.map(K.fmt).join(', ') || 'None',
      Point: point.map(K.fmt).join(', '),
    },
    challenge: K.task(
      'Place the whole line outside the circle.',
      'Increase the perpendicular distance beyond the radius.',
      'Even the closest point then lies outside the circle.',
      r.roots.length === 0,
    ),
  }
}
const lab = K.investigation({
  activity: 'ACT-71',
  source: 'Mathematics 11 Unit 5 · Lines and circles',
  notes:
    'Unit direction vector and origin-centred circle. Squared distances within 1e−10 of the radius squared count as tangent.',
  fields: [
    K.field('ax', 'Anchor x', -4, -6, 6, 0.5),
    K.field('ay', 'Anchor y', 1, -6, 6, 0.5),
    K.whole('angle', 'Direction (°)', 0, -180, 180),
    K.field('radius', 'Radius', 3, 1, 6, 0.5),
    K.field('t', 'Line parameter', 2, -10, 10, 0.1),
  ],
  cases: [
    ['Secant line', {}, 'Locate the two crossings and record their line parameters.'],
    [
      'Tangent line',
      { ay: 3 },
      'Compare the perpendicular distance and radius where the two solutions meet.',
    ],
  ],
  metric: 'Intersections',
  predict: 'How far can the line move before its crossings merge?',
  conclude: 'Compare the perpendicular distance with the radius.',
  view: (p) => display(p),
})
export default lab
