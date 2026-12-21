import { fmt } from '../../framework/contracts'
import { TrialSet } from '../TrialSet'
import { frame } from '../../framework/viewport'
import { Plane } from '../../framework/Plane'
import { Handle } from '../../framework/Handle'
import { choice, whole } from '../math'
import { transform } from './geometry'
import { green, violet, investigation, Actions } from './shared'
export default investigation({
  activity: 'ACT-21',
  source: 'Mathematics 11 §§6.2–6.4',
  notes:
    'A right triangle on a unit grid. Translation uses both offsets. Reflections use a coordinate axis. Rotation is counterclockwise about the origin for positive angles. All preserve lengths and area.',
  fields: [
    choice('kind', 'Operation', [
      'Translation',
      'Reflect across y',
      'Reflect across x',
      'Rotation',
    ]),
    whole('x', 'Anchor x', -3, -4, 3),
    whole('y', 'Anchor y', 1, -4, 4),
    whole('dx', 'Slide horizontally', 4, -4, 4),
    whole('dy', 'Slide vertically', 0, -4, 4),
    whole('angle', 'Rotation (degrees)', 90, -180, 180),
  ],
  cases: [
    ['Slide right', {}, 'Record where the right angle lands.'],
    [
      'Mirror in vertical axis',
      { kind: 1 },
      'Record the image and compare the order of its corners.',
    ],
  ],
  metric: 'Orientation',
  predict: 'Which move changes the order of the three corners?',
  conclude: 'How can you tell a reflection from a translation when their areas match?',
  view(p) {
    const { image, points, reversed } = transform(p)
    const extent = [...points, ...image]
    if (p.kind === 3) {
      const r = Math.max(...points.map(([x, y]) => Math.hypot(x, y)))
      extent.push([-r, -r], [r, r])
    }
    return {
      challenge: {
        goal: 'Rotate the anchor onto the negative horizontal axis.',
        hint: 'Try an anchor directly above the origin and a quarter turn.',
        why: 'A quarter turn swaps the roles of the two coordinates.',
        met: p.kind === 3 && p.angle !== 0 && image[0][0] < 0 && image[0][1] === 0,
      },
      scene: (
        <div className="math-view">
          <strong>Drag the green corner to move the original.</strong>
          <Plane
            xRange={frame(extent.map((pt) => pt[0]))}
            yRange={frame(extent.map((pt) => pt[1]))}
            animation="Show move"
            label="Triangle and image"
            keys={[
              ['Original', green],
              ['Image', violet, 'dashed'],
            ]}
          >
            {(grid, t) => {
              const moving =
                p.kind === 3
                  ? transform({ ...p, angle: p.angle * t }).image
                  : points.map(
                      ([x, y], i) =>
                        [x + (image[i][0] - x) * t, y + (image[i][1] - y) * t] as [number, number],
                    )
              return (
                <>
                  {[points, moving].map((shape, i) => (
                    <polygon
                      key={i}
                      points={shape.map(grid.point).join(' ')}
                      stroke={i ? violet : green}
                      strokeDasharray={i ? '6 3' : undefined}
                      fill={i ? violet : green}
                      fillOpacity=".18"
                      strokeWidth="3"
                    />
                  ))}
                  <Handle
                    color={green}
                    label="Anchor"
                    x={grid.x(p.x)}
                    y={grid.y(p.y)}
                    move={(x, y) => ({
                      x: (x - grid.x(0)) / grid.scale,
                      y: (grid.y(0) - y) / grid.scale,
                    })}
                  />
                </>
              )
            }}
          </Plane>
          <small>
            {p.kind === 0
              ? 'Use both slide controls to move the image.'
              : p.kind === 3
                ? 'Adjust the rotation angle about the origin.'
                : 'The reflection axis determines the image.'}
          </small>
          <Actions
            items={[
              ['Slide', { kind: 0 }],
              ['Flip', { kind: 1 }],
              ['Quarter turn', { kind: 3, angle: 90 }],
            ]}
          />
          <TrialSet
            title="Compare orientation and position"
            question="Keep the anchor fixed. Which operations reverse the order of the vertices? Compare the image of the anchor."
            trials={[
              ['Mirror in x', { kind: 2 }],
              ['Mirror in y', { kind: 1 }],
              ['Quarter turn', { kind: 3, angle: 90 }],
              ['Half turn', { kind: 3, angle: 180 }],
            ]}
            read={(values) => {
              const s = transform({ ...p, ...values })
              return (
                '(' +
                s.image[0].map(fmt).join(', ') +
                ') · ' +
                (s.reversed ? 'Reversed' : 'Preserved')
              )
            }}
          />
        </div>
      ),
      readings: {
        Area: '3',
        'Image anchor': '(' + image[0].join(', ') + ')',
        Orientation: reversed ? 'Reversed' : 'Preserved',
      },
      extraCells: { 'Image vertices': image.map((v) => v.join(', ')).join(' · ') },
    }
  },
})
