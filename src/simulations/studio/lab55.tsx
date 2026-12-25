import {
  investigation,
  choice,
  whole,
  Actions,
  Scene,
  Play,
  Trend,
  Formula,
  fmt,
  task,
  Explain,
} from './kit'
import { chain, monomers } from './chemistry'
export default investigation({
  activity: 'ACT-55',
  source: 'Chemistry 12 §§4.1–4.3 · chain-growth polymerisation',
  notes:
    'A single ideal growing chain adds one vinyl monomer per step. End groups, branching, chain transfer and kinetics are excluded. Relative molar mass contributions use rounded monomer masses. The drawing shows up to six recent repeat units.',
  fields: [
    choice(
      'kind',
      'Monomer',
      monomers.map((m) => m.name),
    ),
    whole('feed', 'Monomers offered', 12, 1, 60),
    whole('steps', 'Addition steps', 3, 0, 60),
  ],
  cases: [
    ['Ethene chain', {}, 'Record the mass of three repeat units.'],
    ['Propene chain', { kind: 1 }, 'Identify the side group and compare mass.'],
  ],
  metric: 'Repeat mass (g/mol)',
  predict: 'Which atoms are lost when a double bond opens during addition?',
  conclude:
    'Distinguish chain length, conversion and repeat unit mass. Why is no small molecule released?',
  view(p) {
    const m = chain(p),
      count = Math.min(6, m.used)
    return {
      challenge: task(
        'Convert exactly half of a styrene feed.',
        'Select an even number and take half as many steps.',
        'The phenyl substituent remains attached at every second backbone carbon.',
        p.kind === 3 && m.conversion === 50,
      ),
      scene: (
        <div className="math-view">
          <strong>
            {m.used ? m.polymer : 'Ready to initiate'} · {m.used} units
          </strong>
          <Formula
            tex={
              p.kind === 0
                ? 'n\\,\\ce{CH2=CH2} \\longrightarrow \\left[\\mathrm{CH_2{-}CH_2}\\right]_n'
                : 'n\\,\\ce{CH2=CH-' +
                  m.group +
                  '} \\longrightarrow \\left[\\mathrm{CH_2{-}CH(' +
                  m.group.replace(/(\d+)/g, '_{$1}') +
                  ')}\\right]_n'
            }
          />
          <Scene label="Zigzag backbone with attached substituents" height={192}>
            {count === 0 ? (
              <text x="220" y="100" textAnchor="middle">
                Add a monomer to begin
              </text>
            ) : (
              Array.from({ length: count }, (_, j) => {
                const x = 220 + (j - (count - 1) / 2) * 66 - 15
                return (
                  <g
                    key={m.used - count + j}
                    className={j === count - 1 ? 'chain-head' : undefined}
                  >
                    <path
                      d={
                        'M' +
                        x +
                        ' 122l30 -38v-34M' +
                        (x + 30) +
                        ' 84' +
                        (j === count - 1 ? '' : 'l36 38')
                      }
                      stroke="#236358"
                      strokeWidth="4"
                      fill="none"
                    />
                    {[0, 1].map((i) => (
                      <circle
                        key={i}
                        cx={x + 30 * i}
                        cy={122 - 38 * i}
                        r="11"
                        fill={j === count - 1 ? '#cb5b27' : '#136f64'}
                      />
                    ))}
                    <text x={x + 30} y="38" textAnchor="middle">
                      {m.group}
                    </text>
                    <text x={x + 15} y="163" textAnchor="middle">
                      {m.used - count + j + 1}
                    </text>
                  </g>
                )
              })
            )}
          </Scene>
          <small>
            Each dot represents a backbone carbon. Orange marks the newest unit. Backbone hydrogens
            are omitted.
          </small>
          <Play name="chain" param="steps" value={m.used} end={p.feed} step={1} />
          <Actions
            items={[
              ['Switch to propene', { kind: 1 }],
              ['Try styrene', { kind: 3 }],
              ['Add monomer', { steps: Math.min(p.feed, m.used + 1) }],
              ['Undo addition', { steps: m.used - 1 }],
              ['Use full feed', { steps: p.feed }],
              ['Restart chain', { steps: 0 }],
            ]}
          />
          <details className="lab-task">
            <summary>Follow a radical addition</summary>
            <Formula tex="\mathrm{P^{\bullet}+CH_2{=}CH(R) \longrightarrow P{-}CH_2{-}CH^{\bullet}(R)}" />
            <p>
              The active end of a chain bonds to the incoming monomer. One bond of the double bond
              opens, leaving an unpaired electron on the new end. Another monomer can now add. When
              two radical ends combine, growth at those ends stops.
            </p>
          </details>
          <Trend
            title="Repeat units"
            axis="Addition steps"
            max={p.feed}
            discrete
            value={m.used}
            curves={[
              ['In chain', (s) => s],
              ['In feed', (s) => p.feed - s],
            ]}
            set={['Build to this step', 'steps']}
          />
          <Explain title="Track atoms and mass" tex="M_{chain}\approx nM_{repeat}">
            One double bond supplies a new backbone connection at each step. The substituent is{' '}
            {m.group}. Each addition contributes {m.mass} g/mol. Growth stops when the feed runs
            out. Conversion measures the share consumed.
          </Explain>
        </div>
      ),
      readings: {
        'Repeat mass (g/mol)': fmt(m.mass),
        'Chain contribution (g/mol)': fmt(m.molar),
        'Monomers left': String(m.left),
        'Conversion (%)': fmt(m.conversion),
      },
    }
  },
})
