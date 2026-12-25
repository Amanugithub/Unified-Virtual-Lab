import { investigation, whole, field, Actions, task, fmt, Play, Scene, Handle } from './tools'
import { Plane } from '../../framework/Plane'
import { section, conicGraph } from './maths'
import { Rotate, type V } from './Rotate'
export default investigation({
  activity: 'ACT-41',
  source: 'Geometry extension · conic sections and 3D coordinates',
  notes:
    'A double cone with half-angle 45° cut by a plane that avoids the apex. The solid ends at four units above and below the apex. The graph follows the infinite cone. The section coordinates are distances measured in the tilted plane.',
  fields: [
    whole('tilt', 'Plane tilt (degrees)', 0, 0, 80),
    field('offset', 'Axis intercept', 1, 0.2, 2, 0.1),
  ],
  cases: [
    ['Level slice', {}, 'Rotate the cone and measure the eccentricity.'],
    ['Parallel to generator', { tilt: 45 }, 'Trace the cutting plane along a sloping side.'],
  ],
  metric: 'Section',
  predict: 'How can one plane cut both halves of a cone?',
  conclude:
    'Relate the tilt threshold to the change from a closed curve to one or two open branches.',
  view(p) {
    const r = section(p)
    const t = Math.atan(r.slope)
    const scale = 20
    const pivot = 110 - scale * p.offset
    const start = -p.offset / (Math.sin(t) + Math.cos(t)),
      end = p.tilt === 45 ? start + p.offset * 6 : -p.offset / (Math.sin(t) - Math.cos(t))
    const margin = Math.abs(end - start) * (p.tilt < 45 ? 0.16 : 0.7)
    const height =
      p.tilt < 45 ? (1.25 * p.offset * Math.cos(t)) / Math.sqrt(Math.cos(2 * t)) : margin
    const cross = (u: number) => {
      const z = p.offset + u * Math.sin(t),
        x = u * Math.cos(t)
      return Math.sqrt((z + x) * (z - x))
    }
    return {
      challenge: task(
        'Produce a hyperbola.',
        'Tilt past a sloping side.',
        'The plane cuts both infinite nappes.',
        p.tilt > 45,
      ),
      scene: (
        <div className="math-view">
          <strong>
            {r.type} · {fmt(p.tilt)}° tilt
          </strong>
          <Rotate label="Double cone and cutting plane">
            {(project) => {
              const xy = (v: V) =>
                project(v.map((n) => n * scale) as V)
                  .slice(0, 2)
                  .join(',')
              const edge = (sign: number, i: number): V => [
                4 * Math.cos((i * Math.PI) / 36),
                4 * sign,
                4 * Math.sin((i * Math.PI) / 36),
              ]
              return (
                <>
                  {[-1, 1].map((sign) => (
                    <g key={sign} stroke="#78cec9" fill="none">
                      {Array.from({ length: 24 }, (_, i) => (
                        <path key={i} d={'M220 160L' + xy(edge(sign, 3 * i))} opacity=".38" />
                      ))}
                      <polygon
                        points={Array.from({ length: 72 }, (_, i) => xy(edge(sign, i))).join(' ')}
                        fill="#5a989c"
                        fillOpacity=".17"
                      />
                    </g>
                  ))}
                  <polygon
                    points={[
                      [-5, -4],
                      [5, -4],
                      [5, 4],
                      [-5, 4],
                    ]
                      .map(([u, v]) => xy([u * Math.cos(t), p.offset + u * Math.sin(t), v]))
                      .join(' ')}
                    fill="#c4afff"
                    fillOpacity=".24"
                    stroke="#d6c2ff"
                  />
                  {r.slices.map((line, i) => (
                    <polyline
                      key={i}
                      points={line.map((o) => xy(o.xyz)).join(' ')}
                      stroke="#ffd064"
                      strokeWidth="4"
                      fill="none"
                    />
                  ))}
                </>
              )
            }}
          </Rotate>
          <Scene label="Side view of the cut through the axis" height={204}>
            <path d="M140 30H300L140 190H300Z" fill="#d7eee9" stroke="#39867a" strokeWidth={2} />
            <path d="M220 14V198M114 110H326" stroke="#5c827d" strokeDasharray="4 5" />
            <text x="18" y="36">
              Side view
            </text>
            <text x="346" y="110">
              {fmt(p.tilt)}°
            </text>
            <g transform={'translate(220 ' + pivot + ') rotate(' + -p.tilt + ')'}>
              <path d="M-72 0H60" stroke="#6943ab" strokeWidth={4} strokeLinecap="round" />
            </g>
            <Handle
              label="Cut height"
              x={220}
              y={pivot}
              move={(_, y) => ({ offset: (110 - y) / scale })}
            />
            <Handle
              label="Cut angle"
              color="#6943ab"
              x={220 + 60 * Math.cos(t)}
              y={pivot - 60 * Math.sin(t)}
              move={(x, y) => ({
                tilt: (Math.atan2(pivot - y, Math.max(0, x - 220)) * 180) / Math.PI,
              })}
            />
          </Scene>
          <p>
            Drag orange vertically to raise the cut. Turn purple until the cut is parallel to the
            cone’s side.
          </p>
          <Play name="tilt" value={p.tilt} param="tilt" end={80} step={1} />
          <Actions
            items={[
              ['Ellipse', { tilt: 25 }],
              ['Parabola', { tilt: 45 }],
              ['Hyperbola', { tilt: 65 }],
            ]}
          />
          <p>
            Gold shows the intersection. The graph looks straight at the cutting plane, using its
            own axes. The x-axis runs up the slope and the y-axis runs across it. The solid stops at
            height ±4. Pan the graph to follow the curve beyond those limits.
          </p>
          <Plane
            label="Curve in the cutting plane"
            keys={[[r.type, '#a44a19']]}
            inspect={(u) =>
              Number.isFinite(cross(u)) ? 'y = ±' + fmt(cross(u)) : 'No intersection'
            }
            trace={(u) =>
              Number.isFinite(cross(u))
                ? [
                    [u, cross(u)],
                    [u, -cross(u)],
                  ]
                : []
            }
            xRange={[Math.min(start, end) - margin, Math.max(start, end) + margin]}
            yRange={[-height, height]}
          >
            {(g) =>
              conicGraph(p, g.left, g.right).map((line, i) => (
                <polyline
                  key={i}
                  points={line.map(g.point).join(' ')}
                  fill="none"
                  stroke="#a44a19"
                  strokeWidth="3"
                />
              ))
            }
          </Plane>
        </div>
      ),
      readings: {
        Section: r.type,
        Eccentricity: fmt(r.e),
        'Plane slope': fmt(r.slope),
        Branches: p.tilt > 45 ? '2' : '1',
      },
    }
  },
})
