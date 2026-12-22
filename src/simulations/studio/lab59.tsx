import {
  investigation,
  choice,
  field,
  Actions,
  Handle,
  Scene,
  fmt,
  task,
  Explain,
  Formula,
} from './kit'
import { triangles } from './maths'
export default investigation({
  activity: 'ACT-59',
  source: 'Mathematics extension · sine and cosine rules',
  notes:
    'Sides a, b and c are opposite A, B and C. Angles in degrees. Choose SSS, SAS, SSA or ASA. Unused inputs are ignored. Dragging vertex C creates a new SSS problem with rounded lengths. The dashed outline is the alternate solution.',
  fields: [
    choice('mode', 'Known measurements', [
      'SSS · a, b, c',
      'SAS · b, A, c',
      'SSA · a, b, A',
      'ASA · A, c, B',
    ]),
    field('a', 'Side a', 3, 0.1, 50, 0.01),
    field('b', 'Side b', 4, 0.1, 50, 0.01),
    field('c', 'Side c', 5, 0.1, 50, 0.01),
    field('angle', 'Angle A (°)', 30, 1, 179, 0.5),
    field('second', 'Angle B (°)', 45, 1, 179, 0.5),
    choice('branch', 'SSA branch', ['Longer base', 'Shorter base']),
  ],
  cases: [
    ['Right triangle', {}, 'Check the largest angle in the 3–4–5 triangle.'],
    ['Ambiguous case', { mode: 2 }, 'Compare the two bases that meet the same measurements.'],
  ],
  metric: 'Solutions',
  predict: 'When can two sides and an angle give two different triangles?',
  conclude: 'Use the altitude to explain why SSA can give zero, one or two triangles.',
  view(p) {
    const list = triangles(p),
      r = list[p.branch] ?? list[0]
    const low = Math.min(0, ...list.map((t) => t.x)),
      high = Math.max(1, ...list.flatMap((t) => [t.c, t.x])),
      scale = Math.min(356 / (high - low), 190 / Math.max(0.01, r?.y ?? 1)),
      x = 42 - low * scale
    return {
      challenge: task(
        'Display the shorter of two valid bases.',
        'Try the ambiguous case and switch branches.',
        'Both intersections have the required distance from C.',
        list.length === 2 && p.branch === 1,
      ),
      scene: (
        <div className="math-view">
          <strong>
            {
              [
                'Three sides',
                'Included angle',
                'Non-included angle',
                'Two angles and included side',
              ][p.mode]
            }{' '}
            · {list.length} solutions
          </strong>
          {r ? (
            <>
              <Scene label="Triangle with movable apex and alternate SSA base" height={276}>
                {list.map((t, i) => (
                  <polygon
                    key={i}
                    points={
                      x +
                      ',230 ' +
                      (x + t.c * scale) +
                      ',230 ' +
                      (x + t.x * scale) +
                      ',' +
                      (230 - t.y * scale)
                    }
                    fill={t === r ? '#0c766728' : 'none'}
                    stroke={t === r ? '#196a62' : '#985491'}
                    strokeWidth="3"
                    strokeDasharray={t === r ? undefined : '6 4'}
                  />
                ))}
                <text x={x - 16} y="248">
                  A
                </text>
                <text x={x + r.c * scale + 5} y="248">
                  B
                </text>
                <path
                  d={'M' + (x + r.x * scale) + ' 230v' + -r.y * scale}
                  stroke="#8450af"
                  strokeDasharray="3 4"
                />
                {r.y * scale > 38 && (
                  <>
                    <text x={x + (r.c * scale) / 2} y="258" textAnchor="middle">
                      c
                    </text>
                    <text x={x + ((r.c + r.x) * scale) / 2 + 12} y={230 - (r.y * scale) / 2}>
                      a
                    </text>
                    <text x={x + (r.x * scale) / 2 - 17} y={230 - (r.y * scale) / 2}>
                      b
                    </text>
                  </>
                )}
                {list.length === 2 && (
                  <circle cx={x + list[1 - p.branch].c * scale} cy={230} r="6" fill="#985491" />
                )}
                <Handle
                  label="Vertex C"
                  badge="C"
                  x={x + r.x * scale}
                  y={230 - r.y * scale}
                  move={(u, v) => {
                    const dx = (u - x) / scale,
                      h = Math.max(0.1, (230 - v) / scale)
                    return { a: Math.hypot(r.c - dx, h), b: Math.hypot(dx, h), c: r.c, mode: 0 }
                  }}
                />
              </Scene>
              <p>
                Drag C to change sides. a = {fmt(r.a)}, b = {fmt(r.b)}, c = {fmt(r.c)}. Altitude{' '}
                {fmt(r.y)}.
              </p>
              <Formula tex={'A+B+C=' + fmt(r.A + r.B + r.C) + '^\\circ'} />
            </>
          ) : (
            <p>
              {p.mode === 0
                ? 'The longest side must be shorter than the other two combined.'
                : p.mode === 3
                  ? 'The two known angles must sum to less than 180°.'
                  : 'The circle of radius a centred at C misses the positive base ray. Check the altitude and the angle.'}
            </p>
          )}
          {list.length === 2 && (
            <p>
              Two possible bases · {fmt(list[0].c)} and {fmt(list[1].c)}. The purple dot is the
              other position of B.
            </p>
          )}
          <Actions
            items={[
              ['Other base', { branch: 1 - p.branch }],
              ['One tangent solution', { mode: 2, angle: 30, a: 2, b: 4 }],
              ['No intersection', { mode: 2, angle: 30, a: 1, b: 4 }],
              ['Equilateral', { mode: 0, a: 5, b: 5, c: 5 }],
            ]}
          />
          <Explain title="Solve with the altitude" tex="c=b\cos A\pm\sqrt{a^2-b^2\sin^2 A}">
            For SSA the altitude is {fmt(p.b * Math.sin((p.angle * Math.PI) / 180))}. Keep only
            distinct positive bases. For SAS use the cosine rule first. For ASA subtract the two
            angles from 180° before applying the sine rule.
          </Explain>
        </div>
      ),
      recordIssue: r ? undefined : 'Choose measurements that form a triangle.',
      readings: {
        Solutions: String(list.length),
        'A (°)': r ? fmt(r.A) : '—',
        'B (°)': r ? fmt(r.B) : '—',
        'C (°)': r ? fmt(r.C) : '—',
        Area: r ? fmt(r.area) : '—',
      },
    }
  },
})
