import {
  investigation,
  whole,
  Actions,
  Rotate,
  Chart,
  fmt,
  task,
  Explain,
  Ball,
  Formula,
  type V,
  type Point,
} from './kit'
import { nucleus } from './physics'
import { elements } from '../expansion/elements'
const data: Point[][] = Array.from({ length: 28 }, (_, i) =>
  Array.from({ length: 37 }, (_, n) => [n, nucleus(i + 1, n)?.per ?? NaN] as Point).filter(
    ([, y]) => Number.isFinite(y),
  ),
)
export default investigation({
  activity: 'ACT-49',
  source: 'Physics 11 Unit 7 · mass defect and nuclear binding energy. NIST isotope masses.',
  notes:
    'Neutral atomic masses in u, using hydrogen atoms for protons to cancel electron masses. Electronic binding corrections neglected. Model positions are schematic. Missing masses are left blank. Binding per nucleon alone cannot predict stability.',
  fields: [whole('z', 'Protons', 2, 1, 28), whole('n', 'Neutrons', 2, 0, 36)],
  cases: [
    ['Helium nucleus', {}, 'Record the energy per nucleon.'],
    ['Oxygen nucleus', { z: 8, n: 8 }, 'Compare the binding for a larger nucleus.'],
  ],
  metric: 'Binding per nucleon (MeV)',
  predict: 'Will the binding energy per particle double if the nucleus doubles?',
  conclude: 'Distinguish total binding from binding per nucleon. Compare neighbouring isotopes.',
  view({ z, n }) {
    const r = nucleus(z, n),
      a = z + n,
      e = elements[z - 1]
    return {
      challenge: task(
        'Build iron-56.',
        'Iron has 26 protons.',
        'Mass number counts protons and neutrons.',
        z === 26 && n === 30,
      ),
      scene: (
        <div className="math-view">
          <strong>
            {e.name} · <Formula tex={'{}^{' + a + '}_{' + z + '}\\mathrm{' + e.symbol + '}'} />
          </strong>
          <Actions
            items={[
              ['Add proton', { z: z + 1 }],
              ['Remove proton', { z: z - 1 }],
              ['Add neutron', { n: n + 1 }],
              ['Remove neutron', { n: n - 1 }],
              ['Carbon-12', { z: 6, n: 6 }],
              ['Iron-56', { z: 26, n: 30 }],
            ]}
          />
          <Rotate label="Protons and neutrons">
            {(project) =>
              Array.from({ length: a }, (_, i) => {
                const h = 1 - (2 * (i + 0.5)) / a,
                  t = i * 2.4,
                  radius = a === 1 ? 0 : Math.min(95, 32 * Math.sqrt(a - 1)),
                  s = radius * Math.sqrt(1 - h * h)
                return {
                  i,
                  pos: project([s * Math.cos(t), radius * h, s * Math.sin(t)] as V),
                  red: Math.floor(((i + 1) * z) / a) > Math.floor((i * z) / a),
                }
              })
                .sort((a, b) => a.pos[2] - b.pos[2])
                .map(({ i, pos, red }) => (
                  <Ball
                    key={i}
                    at={pos}
                    color={red ? '#d35845' : '#357d9d'}
                    label={red ? '+' : 'n'}
                    r={Math.min(46, 164 / Math.sqrt(a))}
                  />
                ))
            }
          </Rotate>
          <p>
            {z} red protons · {n} blue neutrons.{' '}
            {r
              ? 'Compare isotopes on the graph.'
              : 'No measured mass in this dataset. Choose a dot below.'}
          </p>
          <Chart
            title="Binding per nucleon (MeV)"
            xLabel="Neutrons"
            x={[0, 36]}
            y={[-2, 10]}
            discrete
            lines={[{ name: e.symbol, points: data[z - 1], scatter: true }]}
            marker={r ? [n, r.per] : undefined}
            apply={['Change isotope', (n) => ({ n })]}
          />
          <Explain title="Account for the mass" tex="\Delta m=Zm_H+Nm_n-m_{atom}">
            For {e.name} the free constituents have a combined mass of{' '}
            {fmt(z * 1.00782503223 + n * 1.00866491606)} u. A positive difference gives the energy
            required to separate the nucleus. Very short-lived unbound systems may have negative
            values.
          </Explain>
        </div>
      ),
      recordIssue: r ? undefined : 'Choose a measured isotope.',
      readings: {
        'Mass number': String(a),
        'Atomic mass (u)': r ? r.mass.toFixed(8) : 'Unavailable',
        'Defect (u)': r ? fmt(r.defect) : '—',
        'Binding (MeV)': r ? fmt(r.binding) : '—',
        'Binding per nucleon (MeV)': r ? fmt(r.per) : '—',
      },
    }
  },
})
