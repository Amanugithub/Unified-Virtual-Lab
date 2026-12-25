import * as K from '../studio/kit'
import './orbital.css'
import * as M from './chemistry'

import { useContext } from 'react'
import { Edit } from '../../framework/manipulation'
function Spin({ index, mask }: { index: number; mask: number }) {
  const edit = useContext(Edit),
    bit = 1 << index,
    active = !!(mask & bit)
  return (
    <button
      aria-label={'Orbital ' + (1 + Math.floor(index / 2)) + (index % 2 ? ' down' : ' up')}
      aria-pressed={active}
      onClick={() => edit({ manual: 1, mask: mask ^ bit })}
    >
      {index % 2 ? '↓' : '↑'}
    </button>
  )
}
function display(p: K.Inputs) {
  const r = M.molecule(p),
    outside = r.target > 16,
    labels = [
      '\\sigma_{2s}',
      '\\sigma^*_{2s}',
      ...(p.atom < 3 ? ['\\pi_{2p}', '\\sigma_{2p}'] : ['\\sigma_{2p}', '\\pi_{2p}']),
      '\\pi^*_{2p}',
      '\\sigma^*_{2p}',
    ]

  return {
    scene: (
      <div className="math-view">
        <p>
          Energy increases upward. Fill from the bottom. Select a spin to add or remove it. Each box
          holds two opposite spins.
        </p>
        <div className="orbital-diagram">
          {r.groups
            .map((ids, j) => (
              <div className="orbital-level" data-starred={labels[j].includes('*')} key={j}>
                <K.Formula tex={labels[j]} />
                {ids.map((i) => (
                  <span className="spin-pair" key={i}>
                    {[0, 1].map((bit) => (
                      <Spin key={bit} index={2 * i + bit} mask={r.mask} />
                    ))}
                  </span>
                ))}
              </div>
            ))
            .reverse()}
        </div>
        <K.Actions
          items={[
            ['Start empty', { manual: 1, mask: 0 }],
            ['Show ground filling', { manual: 0 }],
          ]}
        />
        <p>
          {outside
            ? 'This ion needs orbitals beyond this diagram.'
            : r.valid
              ? 'Ground filling · ' + (r.unpaired ? 'paramagnetic' : 'diamagnetic')
              : r.electrons !== r.target
                ? 'Aim for ' + r.target + ' valence electrons.'
                : 'Fill lower levels first. In equal-energy orbitals place parallel spins singly before pairing.'}
        </p>
        <K.Explain
          title="Count bonding and antibonding electrons"
          tex={'BO=(' + (r.electrons - r.anti) + '-' + r.anti + ')/2'}
        >
          Starred levels subtract from bonding. A zero bond order indicates no net bond in this
          model.
        </K.Explain>
      </div>
    ),
    readings: {
      'Bond order': outside ? 'Beyond model' : K.fmt(r.bond),
      'Placed / needed': r.electrons + ' / ' + r.target,
      'Unpaired spins': String(r.unpaired),
      Configuration: outside ? 'Beyond model' : r.valid ? 'Ground' : 'Trial',
    },
    challenge: K.task(
      'Build the superoxide ion in a ground configuration.',
      'Add one electron to the oxygen pair.',
      'A third antibonding pi electron leaves one unpaired spin and lowers bond order by one half.',
      p.atom === 3 && p.charge === -1 && r.valid,
    ),
  }
}
const lab = K.investigation({
  activity: 'ACT-68',
  source: 'Chemistry 11 §2.5.2 · Bond order and magnetic behaviour',
  notes:
    'Valence 2s and 2p only. Ordering follows the neutral pair. Formal configurations do not establish chemical stability. More than 16 electrons requires higher levels.',
  fields: [
    K.whole('charge', 'Ionic charge', 0, -2, 2),
    { ...K.choice('atom', 'Element pair', ['B₂', 'C₂', 'N₂', 'O₂', 'F₂', 'Ne₂']), initial: 2 },
    K.choice('manual', 'Practice mode', ['Automatic', 'Build by hand']),
    { ...K.whole('mask', 'Orbital occupancy', 0, 0, 65535), visibleWhen: () => false },
  ],
  cases: [
    [
      'Nitrogen pair',
      {},
      'Count electrons on the starred levels. Record bond order and unpaired spins.',
    ],
    [
      'Oxygen pair',
      { atom: 3 },
      'Locate the two new electrons. Why do they occupy separate orbitals?',
    ],
  ],
  metric: 'Bond order',
  predict: 'Which molecule has unpaired electrons despite an even total?',
  conclude: 'Compare the effect of adding electrons to antibonding levels.',
  view: (p) => display(p),
})
export default lab
