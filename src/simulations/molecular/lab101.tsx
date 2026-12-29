import * as K from '../workshop/instruments'
import { Pick } from '../expansion/tools'
import { configure, elements } from './models'
import './orbitals.css'
export default K.investigation({
  activity: 'ACT-101',
  source: 'Chemistry 11 §1.7 · Electron configuration, pp. 41–47',
  notes:
    'Neutral atoms from hydrogen to calcium. Each spin slot holds at most one electron. Equivalent orbitals may be permuted and the common spin direction may be reversed. Manual edits stay in place when you change the nucleus.',
  fields: [
    K.whole('z', 'Atomic number', 7, 1, 20),
    { ...K.whole('mask', 'Orbital pattern', -1, -1, 1048575), visibleWhen: () => false },
  ],
  cases: [
    ['Nitrogen atom', {}, 'Count single arrows in the p boxes.'],
    ['Oxygen atom', { z: 8 }, 'Locate the first paired p orbital.'],
  ],
  predict: 'Does every new electron increase the number of unpaired spins?',
  metric: 'Unpaired electrons',
  conclude: 'Why does the fourth electron in a p subshell have to pair?',
  view(p) {
    const r = configure(p.z, p.mask),
      mask = p.mask < 0 ? r.ground : p.mask
    const occupied = r.rows.filter((row) => row.filled)
    const feedback = {
      'Check electron count':
        'Match the total electron count to the atomic number for a neutral atom.',
      'Check Aufbau':
        'Start with the lowest energy box. Fill each subshell before moving to the next.',
      'Check Hund': 'Give each equivalent orbital one parallel spin before pairing.',
      'Ground state':
        'The lowest subshells are filled first and single spins within each subshell are parallel.',
    }[r.state]
    return {
      readings: {
        Element: elements[p.z - 1],
        Electrons: String(r.placed),
        Configuration: occupied.map((row) => row.name + '⁰¹²³⁴⁵⁶'[row.filled]).join(' ') || 'Empty',
        'Unpaired electrons': String(r.unpaired),
        Check: r.state,
      },
      challenge: K.task(
        'Build the neutral carbon ground state by hand.',
        'Choose carbon and clear the boxes. Put the final two electrons in different 2p boxes with matching spins.',
        'Carbon has two parallel unpaired electrons in its ground state.',
        p.z === 6 && p.mask >= 0 && r.state === 'Ground state',
      ),
      scene: (
        <div className="math-view workshop">
          <K.Scale name="z" label="Nucleus Z" value={p.z} min={1} max={20} />
          <K.Actions
            items={[
              ['Build carbon', { z: 6, mask: 0 }],
              ['Clear boxes', { mask: 0 }],
              ['Auto-fill', { mask: -1 }],
            ]}
          />
          <div className="orbital-board">
            <strong>
              {elements[p.z - 1]} · {r.placed} / {p.z} electrons · {p.mask < 0 ? 'Auto' : 'Manual'}
            </strong>
            {r.rows.map((row) => (
              <div key={row.name} className="orbital-row">
                <K.Formula tex={row.name + '^{' + row.filled + '}'} />
                {row.boxes.map(({ bits, shift }, index) => (
                  <div
                    key={shift}
                    className="spin-box"
                    role="group"
                    aria-label={row.name + ' orbital ' + (index + 1)}
                  >
                    {[0, 1].map((i) => (
                      <Pick
                        key={i}
                        label={i ? '↓' : '↑'}
                        values={{ mask: mask ^ (1 << (shift + i)) }}
                        active={!!(bits & (1 << i))}
                      />
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <K.Note>
            <strong>{r.state}.</strong> {feedback} Tap an arrow to add or remove an electron. Pauli
            allows only opposite spins in one box.
          </K.Note>
        </div>
      ),
    }
  },
})
