import * as K from '../workshop/instruments'
import { pair, molecules } from './models'
function Molecule({ kind }: { kind: number }) {
  const water = kind === 2
  return (
    <>
      <circle r="17" fill={water ? '#d65950' : kind ? '#228672' : '#46567e'} />
      {(water ? [0, 104.5] : kind ? [0] : [0, 90, 180, 270]).map((angle) => (
        <g key={angle} transform={'rotate(' + angle + ')'}>
          <path d="M13 0H23" stroke="#91a8af" strokeWidth="4" />
          <circle cx="23" r="8" fill="#fafcff" stroke="#91a8af" />
        </g>
      ))}
      <text className="light" y="5" textAnchor="middle">
        {['C', 'Cl', 'O'][kind]}
      </text>
    </>
  )
}
export default K.investigation({
  activity: 'ACT-103',
  source: 'Chemistry 11 §2.3.2 · Intermolecular forces, pp. 107–111',
  notes:
    'Illustrative reduced units. All pairs include dispersion. A directional term strengthens attraction for polar examples. The coefficients illustrate trends only. The icons represent molecules in projection. The model cannot predict measured boiling points.',
  fields: [
    K.choice(
      'kind',
      'Molecule',
      molecules.map((m) => m.name),
    ),
    K.field('distance', 'Relative separation', 1.3, 0.75, 2.4, 0.001),
    K.whole('angle', 'Misalignment (°)', 0, 0, 180),
  ],
  cases: [
    ['Nonpolar pair', {}, 'Measure the well depth for methane.'],
    ['Polar pair', { kind: 1 }, 'Compare the well depth for aligned hydrogen chloride.'],
  ],
  metric: 'Well depth',
  predict: 'Which orientation makes the attractive well deepest?',
  conclude: 'How could stronger attractions affect the energy needed to boil a liquid?',
  view(p) {
    const r = pair(p),
      m = molecules[p.kind],
      x = 62 + 129 * p.distance,
      len = 40 * Math.tanh(r.force / 3)
    return {
      readings: {
        'Leading interaction': m.kind,
        'Well depth': K.fmt(r.well),
        Potential: K.fmt(r.potential),
        'Radial force': K.fmt(r.force),
        'Minimum separation': K.fmt(r.minimum),
      },
      challenge: K.task(
        'Find the energy minimum of two aligned water molecules.',
        'Choose water and set misalignment to zero. Drag until the orange arrows vanish.',
        'At the minimum, attractive and repulsive forces balance.',
        p.kind === 2 && !p.angle && Math.abs(p.distance - r.minimum) < 0.002,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Scene label="A pair of molecules with opposing force arrows" height={207}>
            <path d={'M62 89H' + x} stroke={K.violet} strokeDasharray="3 4" strokeWidth="3" />
            <g transform="translate(62 89)">
              <Molecule kind={p.kind} />
            </g>
            <g transform={'translate(' + x + ' 89) rotate(' + p.angle + ')'}>
              <Molecule kind={p.kind} />
            </g>
            <K.Arrow x={62} y={40} u={62 - len} v={40} color={K.orange} />
            <K.Arrow x={x} y={40} u={x + len} v={40} color={K.orange} />
            <path d={'M' + x + ' 125V150'} stroke={K.violet} />
            <K.Handle
              x={x}
              y={145}
              label="Move molecule"
              move={(u) => ({ distance: (u - 62) / 129 })}
            />
            <K.Text x={220} y={186}>
              {Math.abs(p.distance - r.minimum) < 0.00051
                ? 'Near balance'
                : r.force > 0
                  ? 'Repulsion'
                  : 'Attraction'}{' '}
              · {m.kind}
            </K.Text>
          </K.Scene>
          <K.Pick name="kind" items={molecules.map((m) => m.name)} />
          <K.Actions
            items={[
              ['Find minimum', { distance: Math.round(r.minimum * 1000) / 1000 }],
              ['Flip partner', { angle: 180 - p.angle }],
            ]}
          />
          <K.Note>
            <K.Formula tex={'\\ce{' + m.formula + '}'} /> ·{' '}
            {p.kind
              ? 'Rotate the partner to weaken the directional attraction. Dispersion remains.'
              : 'Methane has no permanent dipole. Changing orientation leaves this simplified potential unchanged.'}{' '}
            Orange arrows show force direction with compressed lengths.
          </K.Note>
          <K.Trend
            title="Potential (relative units)"
            axis="Relative separation"
            min={0.75}
            max={2.4}
            value={p.distance}
            set={['Set separation', 'distance']}
            curves={[
              ['Current pair', (x) => pair(p, x).potential],
              ['Dispersion alone', (x) => pair({ ...p, kind: 0 }, x).potential],
            ]}
          />
        </div>
      ),
    }
  },
})
