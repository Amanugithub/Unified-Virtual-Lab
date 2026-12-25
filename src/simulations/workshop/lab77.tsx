import * as K from './bench'
import * as M from './physics'
export default K.investigation({
  activity: 'ACT-77',
  source: 'Physics 12 §§4.1–4.2',
  notes:
    'Point dipole scaled by its equatorial field at one metre. The 3D lines show the isolated dipole. Only the plan view includes a uniform northward field. The central 0.6 m is excluded.',
  fields: [
    K.field('mx', 'Magnet east (m)', 0, -3, 3, 0.1),
    K.field('my', 'Magnet north (m)', 0, -1.5, 1.5, 0.1),
    K.field('x', 'Compass east (m)', 2, -4, 4, 0.1),
    K.field('y', 'Compass north (m)', 0, -2, 2, 0.1),
    K.whole('angle', 'North pole angle (°)', 0, 0, 360),
    K.whole('strength', 'Field at 1 m (µT)', 120, 20, 240),
    K.whole('earth', 'Background (µT)', 0, 0, 60),
  ],
  cases: [
    ['Axial compass', {}, 'Note the compass heading and the field strength.'],
    ['Twice as far', { x: 4 }, 'Compare the new strength with one eighth of the first.'],
  ],
  metric: 'Field (µT)',
  predict: 'Double the axial distance. What happens to field strength?',
  conclude: 'Where can an added northward field cancel the magnet?',
  view(p) {
    const r = M.magnet(p),
      a = p.angle * M.rad
    return {
      readings: {
        'Field (µT)': r ? K.fmt(r.direction === null ? 0 : r.magnitude) : 'Inside magnet',
        'East (µT)': r ? K.fmt(r.bx) : 'Excluded',
        'North (µT)': r ? K.fmt(r.by) : 'Excluded',
        'Angle from east (°)': r?.direction == null ? 'Undefined' : K.fmt(r.direction / M.rad),
      },
      challenge: K.task(
        'Find a field null with a nonzero background.',
        'Point the magnet north. At two metres east try 15 µT northward.',
        'At a null a compass has no preferred direction.',
        !!r && p.earth > 0 && r.magnitude < 0.01,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Scene label="Compass field map with north up" height={248}>
            {K.range(119).map((i) => {
              const x = (i % 17) - 8,
                y = Math.floor(i / 17) - 3,
                d = M.magnet(p, x / 2, y / 2)?.direction
              return d == null ? null : (
                <K.Arrow
                  key={i}
                  x={220 + x * 24 - 8 * Math.cos(d)}
                  y={124 - y * 24 + 8 * Math.sin(d)}
                  u={220 + x * 24 + 8 * Math.cos(d)}
                  v={124 - y * 24 - 8 * Math.sin(d)}
                />
              )
            })}
            <g
              transform={
                'translate(' +
                (220 + 48 * p.mx) +
                ' ' +
                (124 - 48 * p.my) +
                ') rotate(' +
                -p.angle +
                ')'
              }
            >
              <rect x="-29" y="-11" width="58" height="22" rx="4" fill={K.violet} />
              <rect y="-11" width="29" height="22" fill="#b64436" />
              <text className="light" x="-20" y="5">
                S
              </text>
              <text className="light" x="8" y="5">
                N
              </text>
            </g>
            <K.Handle
              label="Move magnet"
              color="#264c54"
              x={220 + 48 * p.mx}
              y={124 - 48 * p.my}
              move={(x, y) => ({ mx: (x - 220) / 48, my: (124 - y) / 48 })}
            />
            <g transform={'translate(' + (220 + 48 * p.x) + ' ' + (124 - 48 * p.y) + ')'}>
              <circle r="23" fill="white" stroke="#1e4551" strokeWidth="2" />
              {r?.direction != null && (
                <path
                  transform={'rotate(' + -r.direction / M.rad + ')'}
                  d="M0 -5L20 0L0 5Z"
                  fill={K.orange}
                />
              )}
            </g>
            <K.Handle
              label="Compass"
              x={220 + 48 * p.x}
              y={124 - 48 * p.y}
              move={(x, y) => ({ x: (x - 220) / 48, y: (124 - y) / 48 })}
            />
          </K.Scene>
          <p>
            Drag the magnet or compass. Its orange tip points along the field. North is up. Green
            arrows show direction only.{' '}
            {r?.direction == null
              ? 'Move away from the excluded centre or the null.'
              : 'Read the angle counterclockwise from east.'}
          </p>
          <K.Actions
            items={[
              ['Reverse poles', { angle: (p.angle + 180) % 360 }],
              ['Add Earth field', { earth: 30 }],
            ]}
          />
          <K.Rotate label="Isolated dipole in three dimensions">
            {(project) => (
              <>
                {K.range(8).map((i) => (
                  <polyline
                    key={i}
                    fill="none"
                    stroke="#8cdbcf"
                    strokeWidth="2"
                    points={K.range(81)
                      .map((j) => {
                        const t = 0.44 + ((Math.PI - 0.88) * j) / 80,
                          l = 104 * Math.sin(t) ** 2,
                          x = l * Math.cos(t),
                          y = l * Math.sin(t) * Math.cos((i * Math.PI) / 4)
                        return project([
                          x * Math.cos(a) - y * Math.sin(a),
                          x * Math.sin(a) + y * Math.cos(a),
                          l * Math.sin(t) * Math.sin((i * Math.PI) / 4),
                        ])
                          .slice(0, 2)
                          .join(',')
                      })
                      .join(' ')}
                  />
                ))}
                {[-1, 1].map((s) => (
                  <K.Ball
                    key={s}
                    at={project([s * 17 * Math.cos(a), s * 17 * Math.sin(a), 0])}
                    label={s > 0 ? 'N' : 'S'}
                    color={s > 0 ? '#ce5744' : '#8672d1'}
                  />
                ))}
              </>
            )}
          </K.Rotate>
          <p>Rotate the isolated dipole. Outside the magnet the lines run from north to south.</p>
          <K.Play name="Magnet" param="angle" value={p.angle} end={360} step={1} />
          <K.Explain
            title="Connect the model"
            tex={'\\vec B=\\frac{B_0}{r^3}(3(\\hat m\\cdot\\hat r)\\hat r-\\hat m)+\\vec B_E'}
          >
            An isolated dipole falls off with the cube of distance. At a fixed radius the axial
            field is twice the equatorial field.
          </K.Explain>
        </div>
      ),
    }
  },
})
