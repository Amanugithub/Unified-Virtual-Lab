import {
  investigation,
  field,
  choice,
  Scene,
  Actions,
  Trend,
  fmt,
  task,
  Explain,
  Bars,
  green,
  violet,
} from './kit'
import { carriers } from './physics'
export default investigation({
  activity: 'ACT-50',
  source: 'Physics 12 §§5.1–5.2 · semiconductors and diodes',
  notes:
    'Compare two linked ideas. The first model uses a fully ionised silicon sample at 300 K with carrier densities relative to intrinsic density. The second is a separate ideal junction with adjustable saturation current, independent of the sample. No reverse breakdown or series resistance.',
  fields: [
    choice('type', 'Dopant', ['Donor · phosphorus', 'Acceptor · boron']),
    field('doping', 'Dopant density / intrinsic', 10, 0, 100, 1),
    field('bias', 'P voltage relative to N (V)', 0, -0.8, 0.65, 0.01),
    field('saturation', 'Saturation current (nA)', 1, 0.1, 10, 0.1),
    field('ideality', 'Ideality factor', 1.5, 1, 2, 0.05),
  ],
  cases: [
    ['Donor sample', {}, 'Compare electron and hole densities.'],
    ['Acceptor sample', { type: 1 }, 'Exchange the dopant at the same density.'],
  ],
  metric: 'Electrons / intrinsic',
  predict: 'Does adding a donor create more holes or more free electrons?',
  conclude: 'What happens to the minority carriers? Compare forward and reverse junction currents.',
  view(p) {
    const r = carriers(p),
      w = 35 - 34 * p.bias
    return {
      challenge: task(
        'Make holes the majority and forward bias the junction.',
        'Use acceptors and raise the P terminal above N.',
        'An acceptor leaves a mobile hole. Forward bias narrows the barrier.',
        !!p.type && p.doping > 0 && p.bias > 0,
      ),
      scene: (
        <div className="math-view">
          <strong>
            {!p.doping ? 'Intrinsic silicon' : p.type ? 'P-type sample' : 'N-type sample'}
          </strong>
          <Scene label="Silicon lattice with substitutional dopant and mobile carrier" height={172}>
            {Array.from({ length: 15 }, (_, i) => {
              const x = 64 + (i % 5) * 78,
                y = 30 + Math.floor(i / 5) * 55,
                active = i === 7 && p.doping > 0
              return (
                <g key={i}>
                  <path
                    d={'M' + x + ' ' + y + (i % 5 !== 4 ? 'h78h-78' : '') + (i < 10 ? 'v55' : '')}
                    stroke="#8caea8"
                    strokeWidth="4"
                  />
                  <circle cx={x} cy={y} r="18" fill={active ? violet : green} />
                  <text x={x} y={y + 5} textAnchor="middle" className="light">
                    {active ? (p.type ? 'B' : 'P') : 'Si'}
                  </text>
                </g>
              )
            })}
            {!!p.doping && (
              <g>
                <circle
                  cx="259"
                  cy="84"
                  r="11"
                  fill={p.type ? 'white' : '#f4b779'}
                  stroke={violet}
                />
                <text x="259" y="89" textAnchor="middle">
                  {p.type ? '+' : '−'}
                </text>
              </g>
            )}
          </Scene>
          <Actions
            items={[
              ['Pure silicon', { doping: 0 }],
              ['Add donors', { type: 0, doping: 20 }],
              ['Add acceptors', { type: 1, doping: 20 }],
            ]}
          />
          <Bars
            items={[
              ['Electrons / intrinsic', r.electrons],
              ['Holes / intrinsic', r.holes],
            ]}
          />
          <strong>
            Separate diode ·{' '}
            {p.bias === 0 ? 'equilibrium' : p.bias > 0 ? 'forward bias' : 'reverse bias'}
          </strong>
          <Scene label="Junction with a schematic depletion region" height={104}>
            <rect x="20" y="18" width="200" height="66" fill="#dbcdf7" />
            <rect x="220" y="18" width="200" height="66" fill="#b4e2d4" />
            <rect x={220 - w} y="18" width={2 * w} height="66" fill="#ffe7af" />
            <text x="36" y="56">
              P · holes
            </text>
            <text x="298" y="56">
              N · electrons
            </text>
            <text x="220" y="56" textAnchor="middle">
              − +
            </text>
          </Scene>
          <Actions
            items={[
              ['Forward bias', { bias: 0.55 }],
              ['Reverse bias', { bias: -0.55 }],
              ['Zero bias', { bias: 0 }],
            ]}
          />
          <Trend
            title="Diode current (mA)"
            axis="Junction voltage (V)"
            min={-0.8}
            max={0.65}
            value={p.bias}
            curves={[['Ideal diode', (v) => carriers(p, v).current]]}
            set={['Set bias', 'bias']}
          />
          <Explain title="Why the two models differ" tex="np=n_i^2">
            The lattice shows one representative dopant. The amber band shows the depletion region
            qualitatively. A reverse current can be too small to see on the graph. At this bias the
            current is {fmt(r.current * 1e6)} nA.
          </Explain>
        </div>
      ),
      readings: {
        'Electrons / intrinsic': fmt(r.electrons),
        'Holes / intrinsic': fmt(r.holes),
        Majority: !p.doping ? 'Equal' : p.type ? 'Holes' : 'Electrons',
        'Current (mA)': fmt(r.current),
      },
    }
  },
})
