import * as K from '../workshop/instruments'
import { hybrid } from './models'
export default K.investigation({
  activity: 'ACT-102',
  source: 'Chemistry 11 §2.5.1 · Hybridization',
  notes:
    'Ideal equivalent hybrid directions at carbon in ethyne, ethene and methane. The large lobes are schematic. Small back lobes and electron density contours are omitted. The purple p orbitals can overlap sideways with those of another atom.',
  fields: [
    K.whole('mix', 'Extra p orbitals beyond one', 1, 0, 2),
    K.choice('show', 'Remaining p orbitals', ['Show', 'Hide']),
  ],
  cases: [
    ['Planar carbon', {}, 'Rotate until all three lobes appear edge on.'],
    ['Tetrahedral carbon', { mix: 2 }, 'Inspect the fourth direction from several angles.'],
  ],
  metric: 'Ideal angle (°)',
  predict: 'Which arrangement leaves two p orbitals for sideways overlap?',
  conclude: 'Why can carbon in ethene form one pi bond while carbon in ethyne forms two?',
  view(p) {
    const r = hybrid(p),
      axes: K.V[] = [
        [0, 0, 1],
        [0, 1, 0],
      ]
    const shape = ['Linear', 'Trigonal planar', 'Tetrahedral'][p.mix]
    return {
      readings: {
        Geometry: shape,
        'Ideal angle (°)': K.fmt(r.angle),
        's character (%)': K.fmt(r.percent),
        'Hybrid orbitals': String(r.count),
        'Unused p orbitals': String(r.pi),
      },
      challenge: K.task(
        'Show two unhybridized p orbitals and a straight pair of hybrids.',
        'Mix just one p orbital with the s orbital and turn on the purple lobes.',
        'The other two p orbitals are perpendicular to each other and to the sp axis.',
        !p.mix && !p.show,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Rotate label="Carbon hybrid lobes in green and unused p orbitals in purple">
            {(project) => {
              const lobes = [
                ...r.directions.map((v) => ({ v, color: '#39dfad' })),
                ...axes
                  .slice(0, p.show ? 0 : r.pi)
                  .flatMap((v) =>
                    [v, v.map((x) => -x) as K.V].map((v) => ({ v, color: '#b699ff' })),
                  ),
              ]
              return (
                <>
                  {lobes
                    .map(({ v, color }) => ({ at: project(v.map((x) => 118 * x) as K.V), color }))
                    .sort((a, b) => a.at[2] - b.at[2])
                    .map(({ at: [x, y, z], color }, i) => {
                      const len = Math.hypot(x - 220, y - 160)
                      return (
                        <g
                          key={i}
                          transform={
                            'translate(220 160) rotate(' +
                            (Math.atan2(y - 160, x - 220) * 180) / Math.PI +
                            ')'
                          }
                          opacity={0.76 + z / 590}
                        >
                          <ellipse
                            cx={len * 0.57}
                            cy="0"
                            rx={Math.hypot(len * 0.43, 22)}
                            ry="24"
                            fill={color}
                            stroke="#ecfffa"
                          />
                          <path d={'M0 0H' + len} stroke="#eefeff" strokeDasharray="4 5" />
                        </g>
                      )
                    })}
                  <K.Ball at={[220, 160, 0]} r={16} color="#344663" label="C" />
                </>
              )
            }}
          </K.Rotate>
          <K.Actions
            items={[
              ['Ethyne', { mix: 0 }],
              ['Ethene', { mix: 1 }],
              ['Methane', { mix: 2 }],
              [p.show ? 'Show p lobes' : 'Hide p lobes', { show: 1 - p.show }],
            ]}
          />
          <K.Scale name="mix" label="Extra p" min={0} max={2} value={p.mix} />
          <K.Note>
            <K.Formula tex={['sp', 'sp^2', 'sp^3'][p.mix]} /> · {shape} · {K.fmt(r.angle)}°. One s
            orbital and {p.mix + 1} p {p.mix ? 'orbitals' : 'orbital'} form {r.count} green hybrids
            for sigma bonds.{' '}
            {r.pi
              ? r.pi +
                ' purple p ' +
                (r.pi === 1 ? 'orbital remains' : 'orbitals remain') +
                ' for pi bonding.'
              : 'All three p orbitals participate.'}
          </K.Note>
          <K.Meter
            items={[
              ['s share (%)', r.percent],
              ['p share (%)', 100 - r.percent],
            ]}
          />
        </div>
      ),
    }
  },
})
