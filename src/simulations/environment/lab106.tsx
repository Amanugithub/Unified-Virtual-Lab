import * as K from '../workshop/instruments'
import { condensation } from './models'
export default K.investigation({
  activity: 'ACT-106',
  source: 'Chemistry 12 §4.2 · Experiment 4.1, pp. 220–223',
  notes:
    'Idealized single-chain assembly. Six diacids alternate with six diamines or diols. This diacid route releases water. Acid chloride routes have a different by-product. Rounded atomic masses. Real step growth also joins short chains.',
  fields: [
    K.choice('kind', 'Monomer pair', [
      'Adipic acid + diamine',
      'Terephthalic acid + ethylene glycol',
    ]),
    K.whole('links', 'Completed links', 5, 0, 11),
  ],
  cases: [
    ['Short chain', {}, 'Count linked units and water molecules.'],
    ['Complete chain', { links: 11 }, 'Compare the mass of the chain with the initial mass.'],
  ],
  metric: 'Water molecules',
  predict: 'How many water molecules form when twelve separate molecules join into one chain?',
  conclude: 'Why is the molar mass of the finished chain slightly larger than six repeat units?',
  view(p) {
    const r = condensation(p)
    return {
      readings: {
        'Product family': p.kind ? 'PET' : 'Nylon 6,6',
        'Linked monomers': String(p.links + 1),
        'Water molecules': String(p.links),
        'Chain mass (g/mol)': String(r.chain),
        'Repeat unit (g/mol)': String(r.repeat),
        'Unused feed (g/mol of batches)': String(r.free),
      },
      challenge: K.task(
        'Build a PET chain with ten monomers.',
        'Choose the diol route and leave two molecules unlinked.',
        'Nine ester links release nine molecules of water.',
        !!p.kind && p.links === 9,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Play
            name="chain growth"
            param="links"
            value={p.links}
            end={11}
            step={1}
            duration={9}
          />
          <div className="bench-eq">
            <K.Formula
              tex={
                p.kind ? '\\ce{-COOH + HO- -> -COO- + H2O}' : '\\ce{-COOH + H2N- -> -CONH- + H2O}'
              }
            />
          </div>
          <K.Scene height={277} label="Alternating monomers and the water released at each link">
            <K.Text x={220} y={25}>
              {p.kind ? 'PET · ester links' : 'Nylon 6,6 · amide links'}
            </K.Text>
            {K.range(12).map((i) => {
              const x = i < 6 ? 45 + 70 * i : 395 - 70 * (i - 6),
                y = i < 6 ? 65 : 135
              return (
                <g
                  key={i}
                  transform={'translate(' + x + ' ' + y + ')'}
                  opacity={i <= p.links ? 1 : 0.38}
                >
                  {i > 0 && i <= p.links && (
                    <path
                      d={i === 6 ? 'M0 -18V-52' : i > 6 ? 'M26 0H44' : 'M-26 0H-44'}
                      stroke="#cf853a"
                      strokeWidth="6"
                    />
                  )}
                  <rect
                    x="-26"
                    y="-18"
                    width="52"
                    height="36"
                    rx={i % 2 ? 18 : 6}
                    fill={i % 2 ? '#6650ad' : '#11665e'}
                  />
                  <text textAnchor="middle" className="light" y="5">
                    {i % 2 ? (p.kind ? 'Diol' : 'NH₂') : 'Acid'}
                  </text>
                </g>
              )
            })}
            <K.Text x={58} y={201}>
              Water
            </K.Text>
            {K.range(11).map((i) => (
              <g
                key={i}
                transform={'translate(' + (107 + i * 29) + ' 196)'}
                opacity={i < p.links ? 1 : 0.14}
              >
                <circle r="9" fill="#d25c48" />
                {[-7, 7].map((x) => (
                  <circle key={x} cx={x} cy="-6" r="5" fill="white" stroke="#7298b8" />
                ))}
              </g>
            ))}
            <K.Rail name="links" label="Links" value={p.links} min={0} max={11} y={246} />
          </K.Scene>
          <K.Actions
            items={[
              ['Add link', { links: Math.min(11, p.links + 1) }],
              ['Undo link', { links: Math.max(0, p.links - 1) }],
              ['Nylon 6,6', { kind: 0 }],
              ['PET', { kind: 1 }],
            ]}
          />
          <K.Note>
            Follow the chain across the top, then back along the lower row.{' '}
            {p.links === 11
              ? 'Two end groups remain. Six repeat units plus the mass of one water molecule give the final chain mass.'
              : 'Each new link uses two end groups and releases one water molecule.'}
          </K.Note>
          <K.Bars
            items={[
              ['Chain (g per mol of batches)', r.chain],
              ['Released water', r.water],
              ['Unused feed', r.free],
            ]}
            ceiling={r.chain + r.water + r.free}
          />
          <div className="bench-eq">
            <K.Formula
              tex={
                r.chain +
                '+' +
                r.water +
                '+' +
                r.free +
                '=' +
                (r.chain + r.water + r.free) +
                '\\;\\mathrm{g}'
              }
            />
          </div>
        </div>
      ),
    }
  },
})
