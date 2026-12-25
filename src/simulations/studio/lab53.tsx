import {
  investigation,
  choice,
  field,
  Rotate,
  Trend,
  Ball,
  Actions,
  fmt,
  task,
  Explain,
  type V,
} from './kit'
import { crystal } from './chemistry'
export default investigation({
  activity: 'ACT-53',
  source: 'Chemistry 11 Unit 2 · crystalline solids, Figure 2.29. Cubic packing extension.',
  notes:
    'Conventional cubic cells. Spheres mark lattice sites schematically. Packing fractions assume touching identical hard spheres for elemental structures only. The slider separates layers for inspection.',
  fields: [
    choice('kind', 'Unit cell', ['Simple cubic', 'Body-centred', 'Face-centred', 'NaCl', 'CsCl']),
    field('side', 'Cell side (nm)', 0.4, 0.2, 1, 0.01),
    field('explode', 'Layer separation', 0, 0, 1, 0.05),
    choice('slice', 'Visible layer', ['All', 'Bottom', 'Middle', 'Top']),
  ],
  cases: [
    ['Body centre', { kind: 1 }, 'Count corner fractions and the central site.'],
    ['Face centres', { kind: 2 }, 'Add the six half contributions.'],
  ],
  metric: 'Particles per cell',
  predict: 'How many particles belong to a cell with eight corners?',
  conclude: 'Why is CsCl different from a body-centred elemental lattice?',
  view(p) {
    const sites = crystal(p.kind),
      shown = sites.filter((s) => !p.slice || s.pos[1] === p.slice - 2),
      total = sites.reduce((s, a) => s + a.share, 0),
      ionic = p.kind >= 3
    const packing = [Math.PI / 6, (Math.sqrt(3) * Math.PI) / 8, (Math.SQRT2 * Math.PI) / 6][p.kind]
    return {
      challenge: task(
        'Find the ionic cell with four formula units.',
        'Compare NaCl with CsCl.',
        'Four positive and four negative ions belong to the NaCl cell.',
        p.kind === 3,
      ),
      scene: (
        <div className="math-view">
          <strong>{shown.length} visible sites · rotate to inspect the layers</strong>
          <Rotate label="Shared corners, faces and interior sites">
            {(project) => {
              const at = (v: V) => project([v[0] * 66, v[1] * (66 + 37 * p.explode), v[2] * 66])
              return (
                <>
                  {sites
                    .slice()
                    .filter((s) => s.share === 0.125)
                    .map(({ pos }, j) =>
                      pos.map(
                        (x, i) =>
                          x === 1 && (
                            <path
                              key={j + '-' + i}
                              d={
                                'M' +
                                at(pos).slice(0, 2).join(' ') +
                                'L' +
                                at(pos.map((v, k) => (k === i ? -1 : v)) as V)
                                  .slice(0, 2)
                                  .join(' ')
                              }
                              stroke="#8bc4d6"
                              strokeWidth="2"
                            />
                          ),
                      ),
                    )}
                  {shown
                    .map((s) => ({ ...s, pt: at(s.pos) }))
                    .sort((a, b) => a.pt[2] - b.pt[2])
                    .map(({ species, pt, share }, i) => (
                      <Ball
                        key={i}
                        at={pt}
                        label={
                          ionic
                            ? species
                              ? p.kind === 3
                                ? 'Na⁺'
                                : 'Cs⁺'
                              : 'Cl⁻'
                            : share === 1
                              ? '1'
                              : '1/' + 1 / share
                        }
                        r={17}
                        color={
                          ionic
                            ? species
                              ? '#9c5823'
                              : '#21786d'
                            : share === 0.125
                              ? '#346694'
                              : '#925587'
                        }
                      />
                    ))}
                </>
              )
            }}
          </Rotate>
          <Actions
            items={[
              ['Separate layers', { explode: 1 }],
              ['Middle plane', { slice: 2 }],
              ['Whole cell', { slice: 0, explode: 0 }],
              ['Rock salt', { kind: 3, slice: 0 }],
              ['Caesium chloride', { kind: 4, slice: 0 }],
            ]}
          />
          <p>
            Visible contribution · {fmt(shown.reduce((s, a) => s + a.share, 0))} particles. Readings
            always describe the entire cell.
          </p>
          <Trend
            title="Particles per nm³"
            axis="Cell side (nm)"
            min={0.2}
            max={1}
            value={p.side}
            curves={[['Full cell', (a) => total / a ** 3]]}
            set={['Change cell side', 'side']}
          />
          <p>
            Drag the density point. The 3D view fits the cell to the screen. Doubling its side
            multiplies the physical volume by eight.
          </p>
          <Explain title="Count shared sites" tex="N=N_c/8+N_e/4+N_f/2+N_i">
            {[0.125, 0.25, 0.5, 1]
              .map(
                (f, i) =>
                  sites.filter((a) => a.share === f).length +
                  ' ' +
                  ['corners', 'edge centres', 'face centres', 'interior'][i],
              )
              .join(' · ')}
            . Each corner is shared among eight cells. Coordination counts nearest neighbours in the
            repeating solid.
          </Explain>
        </div>
      ),
      readings: {
        'Particles per cell': fmt(total),
        Coordination: String([6, 8, 12, 6, 8][p.kind]),
        'Formula units': ionic ? String(total / 2) : '—',
        'Packing (%)': ionic ? 'Ion sizes needed' : fmt(100 * packing),
        'Particles per nm³': fmt(total / p.side ** 3),
      },
    }
  },
})
