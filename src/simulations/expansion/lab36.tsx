import { ControlHelp } from '../../framework/ControlHelp'
import { useState } from 'react'
import { investigation, Actions, choice, whole, task, Pick, Formula } from './tools'
import { Rotate, type V } from './Rotate'
import { molecule } from './molecule'
function NameCheck({ answer }: { answer: string }) {
  const [guess, set] = useState(''),
    [reveal, show] = useState(false)
  return (
    <div className="lab-task">
      <ControlHelp
        label="Systematic name"
        text="Type the name that describes the displayed carbon chain and oxygen position, then check your answer."
      />
      <label>
        Name this structure{' '}
        <input
          value={guess}
          onChange={(e) => set(e.target.value)}
          placeholder="Enter the systematic name"
        />
      </label>
      <div className="presets">
        <button onClick={() => show(!reveal)}>{reveal ? 'Hide name' : 'Reveal name'}</button>
      </div>
      {guess.trim().toLowerCase() === answer
        ? 'Correct systematic name.'
        : reveal
          ? answer
          : 'Use the lowest locant. For ethers, name the smaller alkoxy group first.'}
    </div>
  )
}
export default investigation({
  activity: 'ACT-36',
  source: 'Chemistry 11 §§6.2.1–2 and 6.2.6 · alcohols and ethers',
  notes:
    'Neutral saturated unbranched alcohols and straight-chain dialkyl ethers with 2–6 carbons. Idealized tetrahedral geometry, no energy minimization. Attachment positions beyond the available chain use its last site. Names use the lowest locant.',
  fields: [
    whole('carbon', 'Total carbons', 3, 2, 6),
    whole('site', 'Oxygen site', 1, 1, 6),
    choice('ether', 'Oxygen linkage', ['Alcohol', 'Ether']),
    choice('hide', 'Hydrogens', ['Show', 'Hide']),
  ],
  cases: [
    ['Primary alcohol', {}, 'Rotate the molecule and identify which carbon holds the OH group.'],
    ['Secondary alcohol', { site: 2 }, 'Compare molecular formula and connectivity.'],
  ],
  metric: 'Family',
  predict: 'Can moving just one group change the name without changing the formula?',
  conclude: 'Construct an ether isomer and explain which bonds distinguish it.',
  view(p) {
    const m = molecule(p)
    return {
      challenge: task(
        'Build a secondary alcohol with three carbons.',
        'Attach oxygen to the middle carbon.',
        'Its OH-bearing carbon has two carbon neighbours.',
        !p.ether && p.carbon === 3 && m.loc === 2,
      ),
      scene: (
        <div className="math-view">
          <strong>
            Build a carbon skeleton · <Formula tex={'\\ce{' + m.formula + '}'} />
          </strong>
          <div className="presets">
            <Actions
              items={[
                ['Remove carbon', { carbon: Math.max(2, p.carbon - 1) }],
                ['Add carbon', { carbon: Math.min(6, p.carbon + 1) }],
                [p.ether ? 'Attach OH' : 'Insert oxygen', { ether: 1 - p.ether, site: 1 }],
              ]}
            />
          </div>
          <small>{p.ether ? 'Insert O after a carbon' : 'Choose the carbon carrying OH'}</small>
          <div className="presets">
            {Array.from({ length: p.carbon - p.ether }, (_, i) => (
              <Pick
                key={i}
                active={m.position === i + 1}
                label={'C' + (i + 1)}
                values={{ site: i + 1 }}
              />
            ))}
          </div>
          <Rotate label="Ball and stick carbon structure">
            {(project) => {
              const pts = m.atoms.map((a) => project(a.pos.map((v) => v * m.scale) as V))
              return m.atoms
                .flatMap(({ kind, parent }, i) => {
                  if (p.hide && kind === 'H') return []
                  const [x, y, z] = pts[i],
                    r = kind === 'H' ? 8 : 16
                  const parts = [
                    {
                      z,
                      node: (
                        <g key={i} transform={'translate(' + x + ' ' + y + ')'}>
                          <circle
                            r={r}
                            fill={kind === 'C' ? '#367578' : kind === 'O' ? '#e15443' : '#e6eeff'}
                            stroke="#97c6ce"
                          />
                          <circle
                            cx={-r * 0.32}
                            cy={-r * 0.45}
                            r={r * 0.3}
                            fill="white"
                            opacity=".24"
                          />
                          {kind !== 'H' && (
                            <text y="5" textAnchor="middle">
                              {kind}
                            </text>
                          )}
                        </g>
                      ),
                    },
                  ]
                  if (parent >= 0) {
                    const [a, b, c] = pts[parent]
                    parts.push({
                      z: Math.min(c, z) - 0.1,
                      node: (
                        <line
                          key={'b' + i}
                          x1={a}
                          y1={b}
                          x2={x}
                          y2={y}
                          stroke="#c8e0eb"
                          strokeWidth="5"
                        />
                      ),
                    })
                  }
                  return parts
                })
                .sort((a, b) => a.z - b.z)
                .map((o) => o.node)
            }}
          </Rotate>
          <p>
            Teal carbon · red oxygen · white hydrogen. Oxygen site {m.position} from the left in
            front view.
          </p>
          <NameCheck key={m.name} answer={m.name} />
        </div>
      ),
      readings: {
        Formula: m.formula,
        Family: m.family,
        'Oxygen site': String(m.position),
        Bonds: String(m.atoms.length - 1),
      },
      extraCells: { Name: m.name },
    }
  },
})
