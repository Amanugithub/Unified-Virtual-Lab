import * as K from '../workshop/instruments'
import { detector } from './models'
export default K.investigation({
  activity: 'ACT-113',
  source: 'Physics 11 §7.5 · Nuclear radiation, pp. 323–332',
  notes:
    'Fictional point photon source, ideal detector and identical half-value layers. Each layer transmits half the unscattered beam. Distances and time steps are relative units. Deterministic expected counts can be fractional. There is no dose conversion or real shielding recommendation.',
  fields: [
    K.whole('distance', 'Detector distance', 2, 1, 8),
    K.whole('layers', 'Half-value layers', 1, 0, 6),
    K.whole('time', 'Observation steps', 4, 0, 12),
  ],
  cases: [
    ['Near detector', {}, 'Record rate and expected counts.'],
    ['Far detector', { distance: 4 }, 'Keep time and shielding unchanged.'],
  ],
  metric: 'Expected counts',
  predict: 'How many layers match the reduction from doubling distance?',
  conclude: 'Which change reduces the total count while leaving the rate unchanged?',
  view(p) {
    const r = detector(p),
      x = 42 + 46 * p.distance
    return {
      readings: {
        'Expected counts': K.fmt(r.expected),
        'Counts per step': K.fmt(r.rate),
        'Relative rate (%)': K.fmt(r.percent),
        'Shield transmission (%)': K.fmt(100 * 2 ** -p.layers),
      },
      challenge: K.task(
        'Match the rate at distance 4 without shielding, using layers at distance 2. Observe for at least one step.',
        'Find how many halvings give one quarter.',
        'Two layers and a doubling of distance each reduce the count rate by a factor of four.',
        p.distance === 2 && r.rate === 16 && p.time > 0,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Play name="observation" param="time" value={p.time} end={12} step={1} duration={9} />
          <K.Scene
            label="Point source, shielding layers and movable radiation counter"
            height={269}
          >
            <rect x="6" y="6" width="428" height="200" rx="15" fill="#163148" />
            {K.range(8).map((i) => (
              <path key={i} d={'M' + (88 + 46 * i) + ' 161v10'} stroke="#cdedff" strokeWidth="2" />
            ))}
            {K.range(13).map((i) => (
              <path
                key={i}
                d={'M42 100L' + x + ' ' + (100 + ((i - 6) * (x - 42)) / 42)}
                stroke="#ffcf86"
                strokeWidth="2"
                strokeDasharray="4 7"
                strokeDashoffset={-p.time * 3}
                opacity={0.15 + 0.8 * 2 ** -p.layers}
              />
            ))}
            <circle cx="42" cy="100" r="19" fill="#f8ad64" />
            <circle cx="42" cy="100" r="8" fill="#fff4c1" />
            {K.range(p.layers).map((i) => (
              <rect
                key={i}
                x={62 + 2.5 * i}
                y={53}
                width="2"
                height="94"
                rx="3"
                fill="#839acc"
                stroke="#c4dcff"
              />
            ))}
            <rect x={x - 12} y={69} width="24" height="62" rx="7" fill="#56d9ae" stroke="white" />
            <K.Handle
              x={x}
              y={100}
              label="Move detector"
              move={(u) => ({ distance: (u - 42) / 46 })}
            />
            <text className="light" x="220" y="32" textAnchor="middle">
              {K.fmt(r.rate)} counts per step
            </text>
            <text className="light" x="220" y="191" textAnchor="middle">
              Distance {p.distance} · {p.time} steps
            </text>
            <K.Rail name="layers" label="Layers" value={p.layers} min={0} max={6} y={237} />
          </K.Scene>
          <K.Actions
            items={[
              ['Remove shield', { layers: 0 }],
              ['Add layer', { layers: Math.min(6, p.layers + 1) }],
              ['Double distance', { distance: Math.min(8, 2 * p.distance) }],
            ]}
          />
          <K.Note>
            Drag the green detector. The same photons spread across a larger spherical area as
            distance increases. A shield reduces transmission. Shorter observation changes the
            accumulated count.
          </K.Note>
          <K.Trend
            title="Expected counts"
            axis="Relative distance"
            min={1}
            max={8}
            discrete
            value={p.distance}
            set={['Move counter', 'distance']}
            curves={[
              ['With layers', (x) => detector(p, x).expected],
              ['Unshielded', (x) => detector({ ...p, layers: 0 }, x).expected],
            ]}
          />
        </div>
      ),
    }
  },
})
