import * as K from './bench'
import * as M from './maths'
export default K.investigation({
  activity: 'ACT-88',
  source: 'Mathematics 11 Unit 5 · Vector applications',
  notes:
    'An infinite line is defined by an anchor and a unit direction. The perpendicular construction extends vector applications. Vertical lines use the same parameterisation.',
  fields: [
    K.choice('second', 'Line through P', ['Off', 'Parallel', 'Perpendicular']),
    K.field('x', 'Point x', 2, -6, 6, 0.1),
    K.field('y', 'Point y', 4, -6, 6, 0.1),
    K.field('ax', 'Anchor x', -2, -6, 6, 0.1),
    K.field('ay', 'Anchor y', 1, -6, 6, 0.1),
    K.whole('angle', 'Direction (°)', 0, 0, 180),
    K.field('trial', 'Walk from anchor', 1, -18, 18, 0.01),
  ],
  cases: [
    ['Horizontal line', {}, 'Compare the candidate length with the vertical separation.'],
    ['Vertical line', { angle: 90 }, 'Compare the new minimum with the horizontal separation.'],
  ],
  metric: 'Distance',
  predict:
    'Turn the horizontal line vertical about its anchor. How does this point’s distance change?',
  conclude: 'How can the dot product certify a shortest path?',
  view(p) {
    const r = M.line(p),
      at = (t: number): K.Point => [p.ax + r.dx * t, p.ay + r.dy * t],
      P: K.Point = [p.x, p.y],
      A: K.Point = [p.ax, p.ay],
      F = at(r.t),
      Q = at(p.trial),
      span = Math.max(7, ...[...F, ...Q].map((x) => Math.abs(x) + 1))
    return {
      readings: {
        Slope: p.angle === 90 ? 'Vertical' : K.fmt(p.angle === 180 ? 0 : r.dy / r.dx),
        'Second line': !p.second
          ? 'Off'
          : p.second === 2
            ? 'Perpendicular'
            : r.distance < 1e-9
              ? 'Coincident'
              : 'Parallel',
        Distance: K.fmt(r.distance < 1e-10 ? 0 : r.distance),
        'Foot x': K.fmt(r.fx),
        'Foot y': K.fmt(r.fy),
        'Best parameter': K.fmt(r.t),
        'Trial length': K.fmt(r.trial),
        'Along-line error': K.fmt(p.trial - r.t),
      },
      challenge: K.task(
        'Find the shortest segment to a 45° line from a point at least 0.5 units away.',
        'Set the angle first, then minimise the purple segment.',
        'The error along the line is now under 0.01 unit.',
        p.angle === 45 && r.distance > 0.5 && Math.abs(p.trial - r.t) < 0.01,
      ),
      scene: (
        <div className="math-view workshop">
          <div className="bench-eq">
            <K.Formula
              tex={
                p.angle === 90
                  ? 'x=' + p.ax
                  : 'y-(' +
                    p.ay +
                    ')=' +
                    K.fmt(p.angle === 180 ? 0 : r.dy / r.dx) +
                    '(x-(' +
                    p.ax +
                    '))'
              }
            />
          </div>
          <K.Pick name="second" items={['One line', 'Parallel through P', 'Normal through P']} />
          <K.Plane
            label="Shortest path to the line"
            xRange={[-span, span]}
            yRange={[-span, span]}
            keys={[
              ['Line', K.green],
              ['Trial', K.violet],
              ['Minimum', K.orange],
              ...(p.second ? [['Through P', '#467aaf', 'dashed'] as [string, string, string]] : []),
            ]}
            apply={['Set external point', (x, y) => ({ x, y })]}
          >
            {(g) => (
              <>
                {!!p.second && (
                  <polyline
                    points={[-100, 100]
                      .map((k) =>
                        g.point([
                          p.x + k * (p.second === 1 ? r.dx : -r.dy),
                          p.y + k * (p.second === 1 ? r.dy : r.dx),
                        ]),
                      )
                      .join(' ')}
                    fill="none"
                    stroke="#467aaf"
                    strokeWidth={2}
                    strokeDasharray="5 4"
                  />
                )}
                <polyline
                  points={[at(-100), at(100)].map(g.point).join(' ')}
                  stroke={K.green}
                  strokeWidth="3"
                />
                <polyline
                  points={[P, Q].map(g.point).join(' ')}
                  stroke={K.violet}
                  strokeWidth="3"
                />
                <polyline
                  points={[P, F].map(g.point).join(' ')}
                  stroke={K.orange}
                  strokeWidth="3"
                  strokeDasharray="5 4"
                />
                <circle cx={g.x(F[0])} cy={g.y(F[1])} r="5" fill={K.orange} />
                <K.Handle
                  label="External point"
                  badge="P"
                  x={g.x(p.x)}
                  y={g.y(p.y)}
                  move={(u, v) => {
                    const [x, y] = g.unproject(u, v)
                    return { x, y }
                  }}
                />
                <K.Handle
                  label="Line origin"
                  badge="A"
                  color={K.green}
                  x={g.x(A[0])}
                  y={g.y(A[1])}
                  move={(u, v) => {
                    const [ax, ay] = g.unproject(u, v)
                    return { ax, ay }
                  }}
                />
                <K.Handle
                  label="Trial foot"
                  badge="Q"
                  color={K.violet}
                  x={g.x(Q[0])}
                  y={g.y(Q[1])}
                  move={(u, v) => {
                    const [x, y] = g.unproject(u, v)
                    return { trial: (x - p.ax) * r.dx + (y - p.ay) * r.dy }
                  }}
                />
              </>
            )}
          </K.Plane>
          <p>
            Drag P or A, then slide Q onto the orange foot. The dashed perpendicular is the shortest
            route.
          </p>
          <K.Actions
            items={[
              ['Project onto line', { trial: Math.round(r.t * 100) / 100 }],
              ['Through origin', { ax: 0, ay: 0 }],
              ['Vertical', { angle: 90 }],
            ]}
          />
          <K.Trend
            title="Segment length"
            axis="Walk from A"
            min={-18}
            max={18}
            value={p.trial}
            set={['Move Q', 'trial']}
            curves={[
              ['Trial', (t) => Math.hypot(t - r.t, r.distance)],
              ['Minimum', () => r.distance],
            ]}
          />
          <K.Explain title="Connect the model" tex={'t_*=(P-A)\\cdot\\hat u,\\quad F=A+t_*\\hat u'}>
            For a horizontal line the gap is vertical. For a vertical line the gap is horizontal.
            The perpendicular foot minimises distance for any direction.
          </K.Explain>
        </div>
      ),
    }
  },
})
