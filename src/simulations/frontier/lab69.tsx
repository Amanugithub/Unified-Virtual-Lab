import * as K from '../studio/kit'
import * as M from './chemistry'

function display(p: K.Inputs) {
  const r = M.reaction(p)

  return {
    scene: (
      <div className="math-view">
        <K.Scene label="Dissolved particles consumed at a solid surface">
          <defs>
            <linearGradient id="solution" x2="0" y2="1">
              <stop stopColor="#e7faf4" />
              <stop offset="1" stopColor="#a2d9dc" />
            </linearGradient>
          </defs>
          <rect
            x="22"
            y="12"
            width="396"
            height="210"
            rx="18"
            fill="url(#solution)"
            stroke="#88baba"
            strokeWidth="2"
          />
          {Array.from({ length: Math.round(p.initial * 60) }, (_, i) => {
            const [x, y] = M.particle(i, p.time, p.temp)
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                stroke="#ffffff99"
                strokeWidth="1"
                r="4"
                fill={i < Math.round(60 * r.remaining) ? K.green : K.violet}
              />
            )
          })}
          {Array.from({ length: Math.round(4 * p.area) }, (_, i) => (
            <rect
              key={i}
              x={40 + (i * 360) / (4 * p.area)}
              y="180"
              rx="4"
              width={280 / (4 * p.area)}
              height="26"
              fill={K.orange}
            />
          ))}
        </K.Scene>
        <K.Play name="React" param="time" value={p.time} end={60} step={0.1} />
        <K.Trend
          title="Concentration (M)"
          axis="Time (s)"
          max={Math.min(60, Math.max(p.time, 6 * r.half))}
          value={p.time}
          curves={[
            ['Reactant', (t) => M.reaction(p, t).remaining],
            ['Product', (t) => M.reaction(p, t).product],
          ]}
          set={['Inspect time', 'time']}
        />
        <K.Trend
          title="Initial rate (M/s)"
          axis="Temperature (K)"
          min={280}
          max={350}
          value={p.temp}
          curves={[
            [p.cat ? 'Catalysed' : 'Ordinary', (temp) => M.reaction({ ...p, temp }).rate],
            [
              p.cat ? 'Ordinary' : 'Catalysed',
              (temp) => M.reaction({ ...p, temp, cat: 1 - p.cat }).rate,
            ],
          ]}
          set={['Set temperature', 'temp']}
        />
        <K.Explain title="Compare reaction pathways" tex="k_{\rm cat}/k=\exp(4000/RT)">
          At the chosen temperature the catalysed route is{' '}
          {K.fmt(M.reaction({ ...p, cat: 1 }).k / M.reaction({ ...p, cat: 0 }).k)} times as fast.
          Change temperature to compare the two routes at equal concentration and surface area.
        </K.Explain>
        <K.Explain title="Why particles change colour" tex="C=C_0e^{-kt}">
          The dots sample the predicted amounts. Heating changes the fraction of collisions above
          the barrier. The catalyst changes the barrier itself.
        </K.Explain>
      </div>
    ),
    readings: {
      'Initial rate (M/s)': K.fmt(r.rate),
      'Current rate (M/s)': K.fmt(r.k * r.remaining),
      'Half-time (s)': K.fmt(r.half),
      'Barrier (kJ/mol)': String(r.barrier),
      'Remaining (M)': K.fmt(r.remaining),
    },
    challenge: K.task(
      'Reduce the half-time below two seconds using a catalyst.',
      'Combine a catalyst and increased surface area.',
      'More exposed sites and a lower barrier increase the effective rate constant.',
      !!p.cat && r.half < 2,
    ),
  }
}
const lab = K.investigation({
  activity: 'ACT-69',
  source: 'Chemistry 11 §4.3 · Temperature, catalysts and rate',
  notes:
    'Illustrative first-order disappearance with excess solid at constant exposed area. Reference rate constant 0.05 per second at 300 K. Assumed activation energies of 40 and 36 kJ/mol.',
  fields: [
    K.whole('temp', 'Temperature (K)', 300, 280, 350),
    K.field('area', 'Relative area', 1, 1, 5, 0.25),
    K.field('initial', 'Initial concentration (M)', 1, 0.1, 2, 0.1),
    K.choice('cat', 'Pathway', ['Ordinary', 'Catalysed']),
    { ...K.field('time', 'Elapsed time (s)', 5, 0, 60, 0.1), sceneStep: 0.001 },
  ],
  cases: [
    ['Coarse solid', {}, 'Record the initial rate and the time to consume half the reactant.'],
    ['Powdered solid', { area: 4 }, 'Compare both readings when four times the area is exposed.'],
  ],
  metric: 'Initial rate (M/s)',
  predict: 'What changes when the same solid is powdered?',
  conclude: 'Explain why a catalyst speeds the reaction without changing the starting amount.',
  view: (p) => display(p),
})
export default lab
