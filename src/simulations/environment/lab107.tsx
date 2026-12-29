import * as K from '../workshop/instruments'
import { polymer } from './models'
export default K.investigation({
  activity: 'ACT-107',
  source: 'Chemistry 12 §§4.1, 4.3 · Figures 4.1–4.10, pp. 214–215, 224–232',
  notes:
    'Illustrative spring analogy in relative units. Branching reduces the packing index, heat softens the model and cross-links restrict stretching. These indices are teaching choices, not measurements of specific polymers. Deformation is reversible. Melting and failure are excluded.',
  fields: [
    K.whole('branch', 'Branching index', 40, 0, 100),
    K.whole('cross', 'Cross-link index', 0, 0, 100),
    K.whole('heat', 'Heating index', 40, 0, 100),
    K.whole('load', 'Pull (relative units)', 64, 0, 100),
  ],
  cases: [
    ['Loose chains', {}, 'Measure strain under the applied pull.'],
    ['Linked network', { cross: 40 }, 'Compare the stretch at the same pull.'],
  ],
  metric: 'Strain (%)',
  predict: 'Which structure stretches farther under the same pull?',
  conclude: 'How could you isolate the effect of branching from the effect of cross-links?',
  view(p) {
    const r = polymer(p),
      end = 220 + 1.8 * r.strain
    const point = (i: number, j: number) => [
      40 + ((end - 40) * i) / 16,
      62 + j * 38 + Math.sin(i * 1.8 + j * 2) * 9 * (1 - r.strain / 120),
    ]
    return {
      readings: {
        Structure: r.structure,
        'Packing index': K.fmt(r.packing),
        'Relative stiffness': K.fmt(r.stiffness),
        'Strain (%)': K.fmt(r.strain),
      },
      challenge: K.task(
        'Keep strain below 15% at maximum pull and heating.',
        'Try adding bridges between less branched chains.',
        'The dense network limits chain motion even as heating reduces stiffness.',
        p.heat === 100 && p.load === 100 && r.strain < 15,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Play name="stretch test" param="load" value={p.load} end={100} step={1} duration={7} />
          <K.Scene label="Polymer chains between fixed and draggable jaws" height={266}>
            <K.Text x={220} y={26}>
              {r.structure} · {K.fmt(r.strain)}% strain
            </K.Text>
            <path d="M220 42V202" stroke="#8599ab" strokeDasharray="5 4" />
            {K.range(Math.round(p.cross * 0.15)).map((i) => {
              const col = 2 + (((i * 7) % 15) % 13),
                row = i % 3
              return (
                <line
                  key={i}
                  x1={point(col, row)[0]}
                  y1={point(col, row)[1]}
                  x2={point(col, row + 1)[0]}
                  y2={point(col, row + 1)[1]}
                  stroke="#d37b39"
                  strokeWidth="4"
                />
              )
            })}
            {K.range(4).map((j) => (
              <g
                key={j}
                stroke={j % 2 ? '#8a70d5' : '#269c89'}
                strokeWidth="4"
                strokeLinecap="round"
              >
                <polyline
                  points={K.range(17)
                    .map((i) => point(i, j).join(','))
                    .join(' ')}
                  fill="none"
                />
                {K.range(17).map((i) => {
                  const [x, y] = point(i, j)
                  return (
                    <g key={i}>
                      <circle cx={x} cy={y} r="2" fill="white" />
                      {i > 0 && i < 16 && (i * 37 + j * 19) % 100 < p.branch && (
                        <path d={'M' + x + ' ' + y + 'l7 ' + (i % 2 ? 13 : -13)} />
                      )}
                    </g>
                  )
                })}
              </g>
            ))}
            {[40, end].map((x) => (
              <rect key={x} x={x - 7} y="40" width="14" height="162" rx="6" fill="#45687b" />
            ))}
            <K.Handle
              label="Stretch jaw"
              x={end}
              y={120}
              move={(x) => ({ load: ((x - 220) * 4 * r.stiffness) / 1.8 })}
            />
            <K.Rail name="load" label="Pull" value={p.load} min={0} max={100} y={237} />
          </K.Scene>
          <K.Actions
            items={[
              ['Linear', { branch: 0, cross: 0 }],
              ['Branched', { branch: 85, cross: 0 }],
              ['Lightly linked', { cross: 15 }],
              ['Dense bridges', { cross: 90 }],
              ['Release', { load: 0 }],
            ]}
          />
          <K.Note>
            Drag the right jaw. The dashed line marks its unloaded position.{' '}
            {p.cross
              ? 'Orange bridges join separate chains. A lightly linked elastomer can flex, while a dense thermoset network resists reshaping.'
              : 'Unlinked thermoplastic chains can slide when heated. Branches on a single chain interfere with close packing.'}
          </K.Note>
          <K.Trend
            title="Strain (%)"
            axis="Pull (relative units)"
            max={100}
            value={p.load}
            set={['Apply pull', 'load']}
            curves={[
              ['Current sample', (x) => polymer(p, x).strain],
              ['Without bridges', (x) => polymer({ ...p, cross: 0 }, x).strain],
            ]}
          />
        </div>
      ),
    }
  },
})
