import { ParameterSlider } from './ParameterSlider'
import { ControlHelp } from './ControlHelp'
import { parameterHelp } from './parameterHelp'
import { Dropdown } from './Dropdown'
import { Notation } from './Math'
import { useState } from 'react'
import { type Field, type Inputs, validate } from './contracts'

export function FieldInput({
  field: f,
  activity,
  value,
  edit,
  inputs,
}: {
  activity: string
  field: Field
  value: string
  edit: (key: string, value: string) => void
  inputs: Inputs
}) {
  const error = validate(f, value)
  const [focus, setFocus] = useState(false)
  const min = f.log ? Math.log10(f.min) : f.min
  const max = f.log ? Math.log10(f.max) : f.max
  // Keep the thumb on an in-range draft (including an excluded zero) so
  // keyboard users can continue through it. The model still uses valid inputs.
  const draft = Number(value)
  const cursor = value.trim() && draft >= f.min && draft <= f.max ? draft : inputs[f.key]
  const change = (v: string) => edit(f.key, v)
  return (
    <div className="field">
      <div className="field-name">
        <label htmlFor={f.key}>
          <Notation text={f.label} />
        </label>
        <ControlHelp
          label={f.label}
          text={
            parameterHelp[activity]?.[f.key] ??
            'Change this input to explore its effect on the readings.'
          }
        />
      </div>
      {f.options ? (
        <Dropdown
          id={f.key}
          label={f.label}
          value={value}
          onChange={change}
          options={f.options.map((label, i) => ({ label, value: String(f.min + i * f.step) }))}
        />
      ) : (
        <>
          <input
            id={f.key}
            aria-label={f.label}
            type="number"
            step="any"
            min={f.min}
            max={f.max}
            value={
              f.displayNumber && value === String(draft) && !error ? f.displayNumber(draft) : value
            }
            aria-invalid={!!error}
            aria-describedby={f.key + '-hint'}
            onChange={(e) => change(e.target.value)}
          />
          <ParameterSlider
            logarithmic={f.log}
            aria-label={f.label + ' slider'}
            min={min}
            max={max}
            step={f.step}
            value={f.log ? Math.log10(cursor) : cursor}
            aria-valuetext={String(cursor)}
            aria-invalid={!!error}
            aria-describedby={f.key + '-hint'}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            onChange={(e) => change(f.log ? String(10 ** Number(e.target.value)) : e.target.value)}
          />
          <small
            id={f.key + '-hint'}
            className={error ? 'error' : ''}
            role={error ? 'alert' : undefined}
          >
            {error || (
              <>
                <span>{f.min}</span>
                <span>
                  {[f.log && 'Log scale', focus && 'Arrow keys to adjust']
                    .filter(Boolean)
                    .join(' · ')}
                </span>
                <span>{f.max}</span>
              </>
            )}
          </small>
        </>
      )}
    </div>
  )
}
