import { ParameterSlider } from '../../framework/ParameterSlider'
import { ControlHelp } from '../../framework/ControlHelp'
import { type Definition, type EditorProps, fmt } from '../../framework/contracts'
import { Formula } from '../../framework/Math'
import { Chart } from '../../framework/Chart'
import { dimer } from '../investigations/chemistry'
import '../investigations/explore.css'
const start = { volume: 1, temperature: 300, dose: 0 }
const parse = (value: string): typeof start => JSON.parse(value)
function Editor({ value, change }: EditorProps) {
  if (!value)
    return (
      <div className="presets">
        <button onClick={() => change(JSON.stringify(start))}>Explore gas equilibrium</button>
      </div>
    )
  const p = parse(value)
  const update = (v: Partial<typeof start>) => change(JSON.stringify({ ...p, ...v }))
  return (
    <div className="explore-kit">
      <div className="presets">
        <button onClick={() => change('')}>Return to rate experiment</button>
        <button onClick={() => update(start)}>Restore balance</button>
      </div>
      <h3>Two particles become one</h3>
      <Formula tex="\\ce{2A(g) <=> A2(g)}" />
      <p>
        Start with 1 mol of each gas at 300 K in 1 L. Try a single change, then combine changes.
        Predict which side the exothermic forward reaction will favor.
      </p>
      <div className="presets">
        <button onClick={() => update({ volume: 0.5 })}>Compress to half</button>
        <button onClick={() => update({ temperature: 360 })}>Heat to 360 K</button>
        <button onClick={() => update({ dose: 1 })}>Add one mole</button>
      </div>
      {(
        [
          ['volume', 'Vessel volume', 'L', 0.5, 4, 0.05],
          ['temperature', 'Temperature', 'K', 250, 400, 1],
          ['dose', 'Extra monomer', 'mol', 0, 3, 0.1],
        ] as const
      ).map(([key, label, unit, min, max, step]) => (
        <div key={key}>
          <ControlHelp
            label={label}
            text={
              {
                volume:
                  'Compress or expand the gas to change pressure and shift the balance between species.',
                temperature: 'Change the equilibrium constant by heating or cooling the mixture.',
                dose: 'Add this amount of reactant before the system returns to equilibrium.',
              }[key]
            }
          />
          <label>
            {label} · {p[key]} {unit}
            <ParameterSlider
              min={min}
              max={max}
              step={step}
              value={p[key]}
              onChange={(e) => update({ [key]: +e.target.value })}
            />
          </label>
        </div>
      ))}
      <small>
        Each trial starts from the original balance. This ideal gas example uses illustrative
        constants, with a forward enthalpy of −24 kJ/mol. Pressure follows from volume, temperature
        and total gas amount.
      </small>
    </div>
  )
}
export const gasShift: Definition['custom'] = {
  Editor,
  replaces: ['a', 'b'],
  view(_, value) {
    const { volume, temperature, dose } = parse(value)
    const r = dimer(volume, temperature, dose)
    const curve = Array.from({ length: 71 }, (_, i): [number, number] => {
      const v = 0.5 + i * 0.05
      return [v, v * dimer(v, temperature, dose).paired]
    })
    return {
      scene: (
        <div className="math-view">
          <strong>{r.direction}</strong>
          <p>
            <Formula tex="Q_c=[A_2]/[A]^2" /> · Compare the reaction quotient immediately after the
            change with the new equilibrium constant.
          </p>
          <Formula
            tex={
              'Q_c=' +
              fmt(r.q) +
              (r.direction === 'Balanced' ? '=' : r.q < r.k ? '<' : '>') +
              'K_c=' +
              fmt(r.k)
            }
          />
          <p>
            Monomer · {fmt(r.a * volume)} → {fmt(r.free * volume)} mol
            <br />
            Dimer · 1 → {fmt(r.paired * volume)} mol
          </p>
          <p>
            Pressure · {fmt(r.before)} → {fmt(r.pressure)} kPa
          </p>
          <Chart
            title="Equilibrium dimer (mol)"
            xLabel="Volume (L)"
            x={[0.5, 4]}
            y={[0, (3 + dose) / 2]}
            lines={[{ name: 'Dimer at this temperature', points: curve }]}
            marker={[volume, volume * r.paired]}
          />
          <p>
            Compression favors fewer gas molecules. Heating favors dissociation. A catalyst alone
            leaves the final composition unchanged.
          </p>
        </div>
      ),
      readings: {
        Shift: r.direction,
        'Monomer (mol)': fmt(r.free * volume),
        'Dimer (mol)': fmt(r.paired * volume),
        'Pressure (kPa)': fmt(r.pressure),
      },
      extraCells: {
        'Volume (L)': fmt(volume),
        'Temperature (K)': fmt(temperature),
        'Extra A (mol)': fmt(dose),
        Qc: fmt(r.q),
        Kc: fmt(r.k),
      },
    }
  },
}
