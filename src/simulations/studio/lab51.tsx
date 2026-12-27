import {
  investigation,
  whole,
  choice,
  Actions,
  Rotate,
  Formula,
  fmt,
  task,
  Explain,
  Ball,
  type V,
  Scene,
} from './kit'
import { species, geometry } from './chemistry'
export default investigation({
  activity: 'ACT-51',
  source: 'Chemistry 11 §2.3 · Lewis structures and VSEPR',
  notes:
    'Ten neutral molecules with identical outer atoms. Build the central electron domains. Terminal lone pairs are supplied automatically. The 3D model uses representative bond angles and schematic lone pair directions. PCl₅ is molecular in the gas phase. Sulfur dioxide uses a simplified expanded-valence Lewis representation. SF₄ angles use ideal directions to compare lone pair sites.',
  fields: [
    choice(
      'kind',
      'Target',
      species.map((m) => m.formula),
    ),
    whole('bonds', 'Attached atoms', 4, 1, 6),
    whole('pairs', 'Central lone pairs', 0, 0, 3),
    choice('order', 'Bond type', ['Single', 'Double']),
    {
      ...choice('axial', 'SF₄ lone pair', ['Equatorial', 'Axial trial']),
      visibleWhen: (p) => p.kind === 7,
    },
    choice('show', '3D display', ['All domains', 'Atoms only']),
  ],
  cases: [
    ['Methane', {}, 'Count four bonding regions.'],
    [
      'Water model',
      { kind: 2, bonds: 2, pairs: 2 },
      'Compare the angle when two domains are lone pairs.',
    ],
  ],
  metric: 'Bond angle (°)',
  predict: 'Do four central electron domains always give four bonded atoms?',
  conclude: 'Explain the change from methane to ammonia to water. Why is carbon dioxide linear?',
  view(p) {
    const m = geometry(p.kind, !!p.axial),
      valid = p.bonds === m.bonds && p.pairs === m.lone && p.order + 1 === m.order
    const used = 2 * (p.bonds * (p.order + 1 + m.outerPairs) + p.pairs)
    return {
      challenge: task(
        'Build linear carbon dioxide.',
        'Two oxygens need double bonds.',
        'Each multiple bond counts as one domain.',
        valid && p.kind === 3,
      ),
      scene: (
        <div className="math-view">
          <strong>
            Build <Formula tex={'\\ce{' + m.formula + '}'} /> · {used} of {m.electrons} electrons
            placed
          </strong>
          <Scene label="Lewis diagram with terminal lone pairs" height={260}>
            {Array.from({ length: p.bonds }, (_, j) => {
              const t = (j * 2 * Math.PI) / p.bonds,
                dx = Math.cos(t),
                dy = Math.sin(t)
              return (
                <g key={j}>
                  <g transform={'translate(220 130) rotate(' + (t * 180) / Math.PI + ')'}>
                    {Array.from({ length: p.order + 1 }, (_, k) => (
                      <path
                        key={k}
                        d={'M24 ' + (k * 6 - 3 * p.order) + 'H76'}
                        stroke="#15746b"
                        strokeWidth="3"
                      />
                    ))}
                    {Array.from({ length: m.outerPairs }, (_, k) => (
                      <g key={k} transform={'translate(92 0) rotate(' + [90, -90, 0][k] + ')'}>
                        <circle cx="17" cy="-3" r="2.5" />
                        <circle cx="17" cy="3" r="2.5" />
                      </g>
                    ))}
                  </g>
                  <text x={220 + 92 * dx} y={135 + 92 * dy} textAnchor="middle">
                    {m.outer}
                  </text>
                </g>
              )
            })}
            <text x="220" y="135" textAnchor="middle">
              {m.center}
            </text>
            {Array.from({ length: p.pairs }, (_, i) => (
              <g
                key={i}
                transform={
                  'translate(220 130) rotate(' +
                  ((i + 0.5) * 360) / Math.max(p.pairs, p.bonds) +
                  ')'
                }
              >
                <circle cx="17" cy="-3" r="2.5" />
                <circle cx="17" cy="3" r="2.5" />
              </g>
            ))}
          </Scene>
          <Actions
            items={[
              ['Attach atom', { bonds: p.bonds + 1 }],
              ['Detach atom', { bonds: p.bonds - 1 }],
              ['Add lone pair', { pairs: p.pairs + 1 }],
              ['Remove pair', { pairs: p.pairs - 1 }],
              [p.order ? 'Single bonds' : 'Double bonds', { order: 1 - p.order }],
              ['Sulfur dioxide', { kind: 9, bonds: 2, pairs: 1, order: 1 }],
              ['Compare SF₄ sites', { kind: 7, bonds: 4, pairs: 1, order: 0, axial: 0, show: 0 }],
              ['Square planar', { kind: 8, bonds: 4, pairs: 2, order: 0, show: 0 }],
              ['Check model answer', { bonds: m.bonds, pairs: m.lone, order: m.order - 1 }],
            ]}
          />
          {valid ? (
            <>
              <strong>
                {m.shape} · {m.angle}°{' '}
                {p.kind >= 5 && p.kind <= 7 ? 'between axial and equatorial bonds' : ''}
              </strong>
              <p>
                {m.arrangement} arrangement · {m.bonds} bonded atoms and {m.lone} central lone
                pairs.
              </p>
              {p.kind === 7 && (
                <>
                  <Actions
                    items={[
                      [
                        p.axial ? 'Move to equator' : 'Move to axis',
                        { axial: 1 - p.axial, show: 0 },
                      ],
                    ]}
                  />
                  <p>
                    The gold pair has {m.contacts[0]} neighbours at 90°.{' '}
                    {p.axial
                      ? 'The remaining bond is opposite it at 180°.'
                      : 'The other two bonds are 120° away.'}{' '}
                    {p.axial
                      ? 'This hypothetical position brings the lone pair close to three bonds.'
                      : 'Fewer close contacts favour the equatorial site and the observed seesaw shape.'}
                  </p>
                </>
              )}
              {p.kind === 8 && (
                <p>Two opposite lone pairs leave four fluorine atoms in one plane.</p>
              )}
              {p.kind === 9 && (
                <p>
                  Each S–O direction counts once. The two actual bonds are equivalent. The double
                  bonds here are one Lewis convention.
                </p>
              )}
              <Rotate label="Molecular geometry" initialYaw={0}>
                {(project) => {
                  const pts = m.points
                    .map((v, i) => ({
                      pos: project(v.map((x) => x * (i < m.bonds ? 104 : 68)) as V),
                      i,
                    }))
                    .filter((a) => a.i < m.bonds || !p.show)
                  return (
                    <>
                      {pts.map(({ pos, i }) => (
                        <path
                          key={i}
                          d={'M220 160L' + pos[0] + ' ' + pos[1]}
                          stroke={i < m.bonds ? '#cfe4eb' : '#ffcd74'}
                          strokeWidth={i < m.bonds ? 7 : 3}
                          strokeDasharray={i < m.bonds ? undefined : '4 4'}
                        />
                      ))}
                      {[...pts, { pos: project([0, 0, 0]), i: -1 }]
                        .sort((a, b) => a.pos[2] - b.pos[2])
                        .map(({ pos, i }) => (
                          <Ball
                            key={i}
                            at={pos}
                            color={i === -1 ? '#19786f' : i < m.bonds ? '#6757ad' : '#af6519'}
                            label={i === -1 ? m.center : i < m.bonds ? m.outer : '••'}
                            r={i === -1 ? 24 : 18}
                          />
                        ))}
                    </>
                  )
                }}
              </Rotate>
            </>
          ) : (
            <p>
              {p.bonds !== m.bonds
                ? 'Match the number of attached atoms to the formula.'
                : p.order + 1 !== m.order
                  ? 'Reconsider bond order at each outer atom.'
                  : 'Check the remaining electrons on the central atom.'}
            </p>
          )}
          <Explain title="Count electron domains">
            Each bond direction counts once regardless of bond order. Gold pairs repel other
            domains. Boron can have six electrons around it. Phosphorus and sulfur in these examples
            have expanded valence shells.
          </Explain>
        </div>
      ),
      recordIssue: valid ? undefined : 'Complete the Lewis diagram.',
      readings: {
        'Domain arrangement': valid ? m.arrangement : '—',
        '90° neighbours per lone pair': valid && p.kind === 7 ? String(m.contacts[0]) : '—',
        Shape: valid ? m.shape : 'Check structure',
        'Bond angle (°)': valid ? fmt(m.angle) : '—',
        Domains: String(p.bonds + p.pairs),
        'Valence electrons': String(m.electrons),
      },
    }
  },
})
