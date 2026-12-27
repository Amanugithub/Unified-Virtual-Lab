import { Diagram } from '../../framework/Diagram'
import { ParameterSlider } from '../../framework/ParameterSlider'
import { ControlHelp } from '../../framework/ControlHelp'
import { fmt, type Definition, type EditorProps } from '../../framework/contracts'
import { Formula } from '../../framework/Math'
import { indicators } from '../ph/model'
import { assay, samples } from './chemistry'
import './explore.css'
const start = { sample: 0, initial: 1.2, delivered: 0, guess: '', checked: false, orange: false }
const parse = (value: string): typeof start => JSON.parse(value)
const measured = (p: typeof start) => {
  const r = assay(p.sample, p.delivered, +p.guess)
  const [indicator, lo, hi, left, right] = indicators[p.orange ? 1 : 5]
  const color = r.ph < lo ? left : r.ph > hi ? right : 'Transition'
  return { ...r, color, indicator, endpoint: r.ph >= lo }
}
function Editor({ value, change }: EditorProps) {
  if (!value)
    return (
      <div className="presets">
        <button onClick={() => change(JSON.stringify(start))}>Identify an unknown</button>
      </div>
    )
  const p = parse(value)
  const update = (v: Partial<typeof start>) =>
    change(JSON.stringify({ ...p, checked: false, ...v }))
  const final = p.initial + p.delivered
  const r = measured(p)
  const ink = {
    Pink: '#df409a',
    Colourless: '#d1ebf9',
    Red: '#dd4647',
    Yellow: '#f1c338',
    Transition: p.orange ? '#e57c28' : '#efaad5',
  }[r.color]
  return (
    <div className="explore-kit">
      <div className="presets">
        <button onClick={() => change('')}>Return to curve</button>
        {samples.map((_, i) => (
          <button
            aria-pressed={p.sample === i}
            key={i}
            onClick={() => update({ ...start, sample: i, initial: 1.2 + 2 * i })}
          >
            Unknown {'ABC'[i]}
          </button>
        ))}
      </div>
      <p>
        Find the concentration of 10.0 mL of HCl with 0.100 mol/L NaOH. Record the starting
        meniscus. Approach the first color change one drop at a time. The curve stays hidden. Use
        Repeat sample to start over.
      </p>
      <div className="presets">
        {['Phenolphthalein', 'Methyl orange'].map((name, i) => (
          <button
            key={name}
            aria-pressed={!!i === p.orange}
            onClick={() => update({ orange: !!i })}
          >
            {name}
          </button>
        ))}
      </div>
      <Diagram
        className="plane"
        viewBox="0 0 400 215"
        role="img"
        aria-label={'Burette and ' + r.color + ' sample'}
      >
        <path d="M62 10V119L69 135L76 119V10" fill="white" stroke="#285759" strokeWidth="2" />
        <path d={'M64 ' + (14 + final * 4) + 'q5 3 10 0V118H64Z'} fill="#269bb6" />
        {[0, 5, 10, 15, 20, 25].map((n) => (
          <g key={n}>
            <path stroke="#285759" d={'M77 ' + (14 + 4 * n) + 'h10'} />
            <text x="91" y={19 + 4 * n}>
              {n}
            </text>
          </g>
        ))}
        <path
          d="M51 143V156L19 199Q17 208 30 208H108Q121 208 119 199L87 156V143"
          fill="white"
          stroke="#285759"
          strokeWidth="3"
        />
        <path
          d={
            'M25 198L' +
            (34 + p.delivered * 0.7) +
            ' ' +
            (186 - p.delivered) +
            'H' +
            (104 - p.delivered * 0.7) +
            'L113 198Q116 204 108 204H30Q22 204 25 198'
          }
          fill={ink}
        />
        <text x="145" y="46">
          Initial · {p.initial.toFixed(2)} mL
        </text>
        <text x="145" y="83">
          Current · {final.toFixed(2)} mL
        </text>
        <text x="145" y="168">
          {r.color}
        </text>
        <text x="145" y="194">
          Sample {'ABC'[p.sample]}
        </text>
      </Diagram>
      <ControlHelp
        label="Dispense NaOH"
        text="Move forward to add base from the burette. Use Repeat sample to start again after overshooting."
      />{' '}
      <label>
        Dispense NaOH (mL)
        <ParameterSlider
          min={0}
          max={25 - p.initial}
          step=".05"
          value={p.delivered}
          onChange={(e) => update({ delivered: Math.max(p.delivered, +e.target.value) })}
        />
      </label>
      <div className="presets">
        {[1, 0.1, 0.05].map((n) => (
          <button
            key={n}
            disabled={final + n > 25 + 1e-9}
            onClick={() => update({ delivered: +(p.delivered + n).toFixed(2) })}
          >
            Dose {n} mL
          </button>
        ))}
        <button onClick={() => update({ delivered: 0, guess: '' })}>Repeat sample</button>
      </div>
      <p>
        Subtract the initial reading from the final reading. <Formula tex="C_a=C_b(V_f-V_i)/V_a" />
      </p>
      <ControlHelp
        label="HCl estimate"
        text="Enter your calculated acid concentration from the delivered base volume and the starting acid volume."
      />{' '}
      <label>
        Your HCl estimate (mol/L)
        <input
          type="number"
          step=".001"
          min="0"
          value={p.guess}
          onChange={(e) => update({ guess: e.target.value })}
        />
      </label>
      <div className="presets">
        <button
          disabled={!(+p.guess > 0 && p.delivered > 0)}
          onClick={() => update({ checked: true })}
        >
          Check estimate
        </button>
      </div>
      {p.checked && (
        <p role="status">
          {!r.endpoint
            ? 'The indicator has not changed yet.'
            : !r.close
              ? 'Past the endpoint. Repeat with smaller steps.'
              : !r.correct
                ? 'Check the difference in burette readings.'
                : 'Within tolerance. The sample contains ' +
                  fmt(samples[p.sample]) +
                  ' mol/L HCl.'}{' '}
          Your readings imply {fmt(r.inferred)} mol/L.
        </p>
      )}
    </div>
  )
}
export const blind: Definition['custom'] = {
  Editor,
  replaces: ['added', 'acid', 'volume', 'base', 'indicator'],
  view(_, value) {
    const p = parse(value),
      r = measured(p)
    return {
      scene: (
        <small>
          The 25 mL burette delivers 0.05 mL drops. Pale blue represents a clear solution. Aim for a
          volume within 0.1 mL of equivalence and an estimate within 0.001 mol/L of the measured
          result. Use a fresh sample after overshooting.
        </small>
      ),
      readings: {
        Sample: 'ABC'[p.sample],
        Indicator: r.indicator,
        'Indicator colour': r.color,
        'Initial (mL)': fmt(p.initial),
        'Final (mL)': fmt(p.initial + p.delivered),
        'Estimate (mol/L)': p.guess || 'Pending',
      },
      extraCells: {
        Check: p.checked
          ? r.endpoint && r.correct && r.close
            ? 'Within tolerance'
            : 'Try again'
          : 'Unchecked',
      },
    }
  },
}
