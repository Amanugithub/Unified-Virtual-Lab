import { ControlHelp } from '../../framework/ControlHelp'
import { parameterHelp } from '../../framework/parameterHelp'
import { useContext, useState } from 'react'
import { Edit } from '../../framework/manipulation'
import { filling } from './orbitals'
import { Formula } from './tools'
export function Occupancy({ n, l, mask }: { n: number; l: number; mask: number }) {
  const update = useContext(Edit)
  const [blocked, block] = useState<{ i: number; mask: number } | null>(null)
  const f = filling(l, mask)
  function apply(v: number) {
    block(null)
    update({ occupancy: v })
  }
  return (
    <section className="lab-task">
      <strong>
        Fill the subshell · <Formula tex={n + 'spd'[l] + '^{' + f.electrons + '}'} />
      </strong>
      <ControlHelp label="Subshell spin pattern" text={parameterHelp['ACT-37'].occupancy} />
      <p>
        Select a spin in any orbital to add an electron. Remove one with the button below its box.
      </p>
      <div className="spin-grid">
        {f.values.map((v, i) => (
          <div key={i}>
            <small>{i - l}</small>
            <div>
              {[0, 1].map((j) => (
                <button
                  key={j}
                  aria-label={'Add spin ' + (j ? 'down' : 'up') + ' in orbital ' + (i - l)}
                  aria-pressed={!!(v & (1 << j))}
                  onClick={() =>
                    v & (1 << j) ? block({ i, mask }) : apply(mask | (1 << (i * 2 + j)))
                  }
                >
                  {j ? '↓' : '↑'}
                </button>
              ))}
            </div>
            <button
              aria-label={'Remove electron in orbital ' + (i - l)}
              disabled={!v}
              onClick={() => apply(mask & ~(1 << (2 * i + (v >= 2 ? 1 : 0))))}
            >
              −
            </button>
          </div>
        ))}
      </div>
      <p role="status">
        {blocked?.mask === mask
          ? 'Pauli exclusion · that spin is already present in orbital ' + (blocked.i - l) + '.'
          : f.early
            ? 'Hund’s rule · occupy the empty orbitals before pairing.'
            : !f.parallel
              ? 'Align the single spins to maximize the total spin.'
              : f.electrons
                ? 'Consistent with Hund’s rule. Unpaired electrons · ' + f.unpaired
                : 'An empty box can accept either spin.'}
      </p>
      <div className="presets">
        <button onClick={() => apply(f.ground)}>Arrange lowest energy</button>
        <button onClick={() => apply(0)}>Clear boxes</button>
      </div>
      <small>
        These boxes describe the subshell. The cloud above shows one spatial orbital. Boxes outside
        the selected subshell are hidden.
      </small>
    </section>
  )
}
