import {
  investigation,
  field,
  choice,
  Formula,
  whole,
  Actions,
  Scene,
  Handle,
  green,
  violet,
  fmt,
  task,
} from './tools'
import { electric, streamlines, contours } from './physics'
const X = (x: number) => 220 + 53 * x,
  Y = (y: number) => 132 - 53 * y
export default investigation({
  activity: 'ACT-31',
  source: 'Physics 11 §§6.2–6.3 · mapping point charges',
  notes:
    'Static point charges in vacuum with k rounded to 9 × 10⁹ N·m²/C². Potential is zero at infinity. Lines are numerical sketches in a plane. Arrow lengths are normalized. Values at a source are undefined.',
  fields: [
    whole('q1', 'Charge A (nC)', 2, -5, 5),
    whole('q2', 'Charge B (nC)', -2, -5, 5),
    ...['1', '2', ''].flatMap((s, i) => [
      field(
        'x' + s,
        ['A', 'B', 'Probe'][i] + ' x (m)',
        [-2, 2, 0][i],
        -3.5,
        3.5,
        i === 2 ? 0.025 : 0.05,
      ),
      field('y' + s, ['A', 'B', 'Probe'][i] + ' y (m)', 0, -2, 2, i === 2 ? 0.025 : 0.05),
    ]),
    field('probe', 'Test charge (nC)', 1, -5, 5, 0.25),
    choice('contour', 'Potential contour', ['Off', 'Through probe', 'Zero volts']),
  ],
  cases: [
    ['Opposite charges', {}, 'Record the field direction and potential at the midpoint.'],
    ['Equal positives', { q2: 2 }, 'Check which quantity cancels at the midpoint.'],
  ],
  metric: 'Potential (V)',
  predict: 'Does zero potential imply a zero electric field?',
  conclude: 'Explain the difference between adding scalars and adding vectors.',
  view(p) {
    const r = electric(p)
    const map = (suffix: string) => (x: number, y: number) => ({
      ['x' + suffix]: (x - 220) / 53,
      ['y' + suffix]: (132 - y) / 53,
    })
    return {
      challenge: task(
        'Cancel the field without canceling the potential.',
        'Place equal charges symmetrically.',
        'The opposite field vectors cancel but their potentials add.',
        !!r && r.magnitude < 1e-7 && Math.abs(r.v) > 1e-6,
      ),
      scene: (
        <div className="math-view">
          <strong>Drag both sources and the gold probe</strong>
          <Scene label="Field lines and test point on a metre grid" height={264}>
            {Array.from({ length: 9 }, (_, i) => (
              <path
                key={i}
                d={'M' + X(i - 4) + ' 0v264 M0 ' + Y(i - 4) + 'h440'}
                stroke="#c5dbd8"
              />
            ))}
            {!!p.contour && (r || p.contour === 2) && (
              <path
                d={contours(p, p.contour === 2 ? 0 : r!.v)
                  .map(([[x, y], [u, v]]) => 'M' + X(x) + ' ' + Y(y) + 'L' + X(u) + ' ' + Y(v))
                  .join(' ')}
                stroke="#8950b5"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
            )}
            {streamlines(p).map((line, i) => {
              const j = Math.floor(line.length * 0.4),
                [a, b] = line[j],
                [c, d] = line[j + 1]
              return (
                <g key={i} stroke="#487e87" fill="none">
                  <polyline points={line.map(([x, y]) => X(x) + ',' + Y(y)).join(' ')} />
                  <path
                    transform={
                      'translate(' +
                      X(a) +
                      ' ' +
                      Y(b) +
                      ') rotate(' +
                      (Math.atan2(b - d, c - a) * 180) / Math.PI +
                      ')'
                    }
                    d="M-5 -3L0 0L-5 3"
                    strokeWidth="2"
                  />
                </g>
              )
            })}
            {['1', '2'].map((s, i) => (
              <Handle
                key={s}
                label={'Charge ' + (i ? 'B' : 'A')}
                badge={p['q' + s] > 0 ? '+' : p['q' + s] < 0 ? '−' : '0'}
                color={i ? violet : green}
                x={X(p['x' + s])}
                y={Y(p['y' + s])}
                move={map(s)}
              />
            ))}
            {r && p.probe !== 0 && r.magnitude > 1e-7 && (
              <path
                transform={
                  'translate(' +
                  X(p.x) +
                  ' ' +
                  Y(p.y) +
                  ') rotate(' +
                  (Math.atan2(-r.ey * p.probe, r.ex * p.probe) * 180) / Math.PI +
                  ')'
                }
                d="M0 0H34m-8 -6l8 6 -8 6"
                stroke="#b54a12"
                strokeWidth="4"
                fill="none"
              />
            )}
            <Handle x={X(p.x)} y={Y(p.y)} color="#d58a14" label="Probe" move={map('')} />
          </Scene>
          <p>
            One grid square is 1 m. Teal arrows show the field. The orange arrow shows force
            direction. Set either charge to zero to remove it.
          </p>
          <Actions
            items={[
              ['Probe halfway', { x: (p.x1 + p.x2) / 2, y: (p.y1 + p.y2) / 2 }],
              ['Reverse charges', { q1: -p.q1, q2: -p.q2 }],
              ['Single source', { q2: 0 }],
              ['Reverse test charge', { probe: -p.probe }],
              ['Trace equipotential', { contour: 1 }],
              ['Find zero volts', { contour: 2 }],
              ['Hide contour', { contour: 0 }],
            ]}
          />
          {r && (
            <Formula
              tex={
                'F_x=qE_x=' +
                fmt(p.probe * r.ex) +
                '\\,\\mathrm{nN},\\quad F_y=' +
                fmt(p.probe * r.ey) +
                '\\,\\mathrm{nN}'
              }
            />
          )}
          {!!p.contour && (
            <p>
              The purple curve follows equal voltage. Compare its direction with the field arrows.
              If the level is absent, constant everywhere or too close to a point charge to resolve,
              no unique curve appears.
            </p>
          )}
          {!r && <p>Move the probe away from the point charge.</p>}
        </div>
      ),
      recordIssue: r ? undefined : 'The probe coincides with a source.',
      readings: {
        'Potential (V)': r ? fmt(r.v) : 'At source',
        'Field (N/C)': r ? fmt(r.magnitude) : 'At source',
        'Horizontal (N/C)': r ? fmt(r.ex) : '—',
        'Force (nN)': r ? fmt(Math.abs(p.probe) * r.magnitude) : '—',
        'Potential energy (nJ)': r ? fmt(p.probe * r.v) : '—',
        'Vertical (N/C)': r ? fmt(r.ey) : '—',
      },
    }
  },
})
