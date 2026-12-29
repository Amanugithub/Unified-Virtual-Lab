import * as K from './board'
import { discharge, sources } from './models'
export default K.investigation({
  activity: 'ACT-95',
  source: 'Chemistry 12 §2.5 · Activity 2.12 and Figure 2.16',
  notes:
    'Illustrative cells under constant current. Open-circuit voltage falls linearly with charge used for alkaline (1.55 to 1 V) and NiMH (1.35 to 1.1 V). Fuel cells use 1 V and a finite feed per cell with excess oxygen. Series cells share current. Internal resistances are 0.16, 0.06 and 0.12 Ω respectively. Full utilisation, abrupt exhaustion, no recovery or temperature effects.',
  fields: [
    K.choice(
      'kind',
      'Cell type',
      sources.map((s) => s.name),
    ),
    K.whole('cells', 'Series cells', 2, 1, 6),
    K.field('amps', 'Current demand (A)', 0.5, 0.1, 2, 0.1),
    {
      ...K.field('capacity', 'Capacity per cell (Ah)', 2, 0.5, 3, 0.1),
      visibleWhen: (p) => p.kind !== 2,
    },
    {
      ...K.whole('hydrogen', 'Hydrogen per cell (mmol)', 40, 10, 55),
      visibleWhen: (p) => p.kind === 2,
    },
    K.field('hours', 'Elapsed hours', 1, 0, 30, 0.01),
  ],
  cases: [
    ['Two cells', {}, 'Record pack voltage and predicted runtime.'],
    ['Four cells', { cells: 4 }, 'Compare the same discharge current with twice as many cells.'],
  ],
  metric: 'Runtime (h)',
  predict: 'Will connecting more identical cells in series extend runtime at a fixed current?',
  conclude:
    'Compare voltage, delivered energy and runtime. How does a fuel cell replenish its reactants?',
  view(p) {
    const r = discharge(p),
      fuel = p.kind === 2
    const end = Math.min(30, Math.max(p.hours, 1.1 * r.runtime))
    const points: K.Point[] = [
      [0, discharge(p, 0).volts],
      [r.runtime, r.finalVoltage],
      [r.runtime, 0],
      [end, 0],
    ]
    return {
      readings: {
        'Pack voltage (V)': K.fmt(r.volts),
        'Power (W)': K.fmt(r.power),
        'Runtime (h)': K.fmt(r.runtime),
        'Delivered (Wh)': K.fmt(r.energy),
        'Remaining (%)': K.fmt(r.remaining),
        ...(fuel
          ? {
              'H₂ used per cell (mmol)': K.fmt(r.consumed),
              'O₂ used per cell (mmol)': K.fmt(r.consumed / 2),
            }
          : {}),
      },
      challenge: K.task(
        'Run a hydrogen stack for at least four hours while delivering at least 2 W at hour four.',
        'Use six cells, 50 mmol per cell and 0.5 A. Inspect hour four.',
        'Series cells raise voltage. A larger fuel supply extends operating time.',
        fuel && p.hours === 4 && r.power >= 2,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Play
            name="discharge"
            param="hours"
            value={p.hours}
            step={0.01}
            end={Math.min(30, Math.ceil(r.runtime * 100) / 100)}
            duration={10}
          />
          <K.Board
            label={
              sources[p.kind].name +
              ' series pack with ' +
              K.fmt(r.remaining) +
              ' percent remaining. Drag the current control.'
            }
          >
            <K.Wire d="M332 94H382V33H54V94H108" on={!r.empty} />
            <rect x="170" y="18" width="100" height="30" rx="8" fill="#225069" />
            <text className="light" x="220" y="38" textAnchor="middle">
              {K.fmt(r.power)} W
            </text>
            <K.Label x={92} y={79}>
              −
            </K.Label>
            <K.Label x={348} y={79}>
              +
            </K.Label>
            {fuel ? (
              <g>
                <rect x="108" y="62" width="224" height="70" rx="12" fill="#22495c" />
                <rect x="115" y="69" width={0.73 * r.remaining} height="56" rx="6" fill="#217e8f" />
                <rect x="252" y="69" width="73" height="56" rx="6" fill="#87476c" />
                <path d="M190 65V128M250 65V128" stroke="#ffc672" strokeWidth="8" />
                {['H₂', 'H⁺ →', 'O₂'].map((s, i) => (
                  <text key={s} className="light" x={150 + 70 * i} y="102" textAnchor="middle">
                    {s}
                  </text>
                ))}
                <K.Label x={220} y={151}>
                  One cell · {p.cells} in series
                </K.Label>
              </g>
            ) : (
              <>
                {K.range(p.cells).map((i) => {
                  const w = 224 / p.cells,
                    x = 108 + i * w
                  return (
                    <g key={i}>
                      <rect x={x} y="63" width={w - 5} height="65" rx="7" fill="#33475a" />
                      <rect x={x + w - 6} y="82" width="6" height="24" fill="#dd9655" />
                      <rect
                        x={x + 4}
                        y={124 - 0.57 * r.remaining}
                        width={w - 13}
                        height={0.57 * r.remaining}
                        rx="4"
                        fill={p.kind ? '#8062bb' : '#138568'}
                      />
                      <text className="light" x={x + w / 2 - 2} y="100" textAnchor="middle">
                        {i + 1}
                      </text>
                    </g>
                  )
                })}
                <K.Label x={220} y={151}>
                  {p.kind ? 'Secondary · rechargeable' : 'Primary · single use'}
                </K.Label>
              </>
            )}
            <K.Label x={220} y={176}>
              {K.fmt(r.remaining)}% remaining
            </K.Label>
            <K.Rail name="amps" label="Load A" min={0.1} max={2} value={p.amps} y={205} />
          </K.Board>
          <K.Actions
            items={[
              ['Fresh supply', { hours: 0 }],
              ['Inspect hour four', { hours: 4 }],
              ['Try fuel cell', { kind: 2, hours: 0 }],
              [
                p.amps > 1 ? 'Halve current' : 'Double current',
                { amps: p.amps > 1 ? p.amps / 2 : p.amps * 2 },
              ],
            ]}
          />
          <K.Readout>
            <strong>
              {r.empty ? 'Supply exhausted' : sources[p.kind].name + ' · ' + K.fmt(r.volts) + ' V'}
              .{' '}
            </strong>
            {fuel
              ? 'Hydrogen releases electrons at the anode. Protons cross the membrane and combine with oxygen and electrons to form water. The wire shows conventional current.'
              : p.kind
                ? 'A rechargeable cell can reverse its discharge chemistry with an external energy source. This graph shows discharge only.'
                : 'The primary cell stores a finite quantity of reactants. Track its voltage as the load draws charge.'}
          </K.Readout>
          <K.Chart
            title="Terminal voltage (V)"
            xLabel="Time (h)"
            x={[0, end]}
            y={[-0.1, p.cells * 1.7]}
            lines={[{ name: 'Pack under load', points }]}
            marker={[p.hours, r.volts]}
            apply={['Inspect hour', (hours) => ({ hours })]}
          />
          {fuel && (
            <>
              <K.Explain title="Anode · hydrogen oxidation" tex="\ce{2H2 -> 4H+ + 4e-}">
                Two hydrogen molecules release four electrons into the external circuit. Electrons
                travel in the opposite direction to conventional current.
              </K.Explain>
              <K.Explain title="Cathode · oxygen reduction" tex="\ce{O2 + 4H+ + 4e- -> 2H2O}">
                Oxygen receives electrons and combines with protons arriving through the membrane.
                Add both half-reactions to cancel the electrons and protons.
              </K.Explain>
              <K.Formula tex="\ce{2H2 + O2 -> 2H2O}" />
              <K.Meter
                items={[
                  ['H₂ used (mmol)', r.consumed],
                  ['O₂ used (mmol)', r.consumed / 2],
                  ['H₂O made (mmol)', r.consumed],
                ]}
              />
            </>
          )}
          <K.Explain title="Where does the energy go?" tex="V=N(E-Ir)">
            Each cell loses some voltage to internal resistance. Power is the pack voltage times the
            current. Delivered energy is the area under the power curve. The fuel meter shows
            amounts per cell.
          </K.Explain>
        </div>
      ),
    }
  },
})
