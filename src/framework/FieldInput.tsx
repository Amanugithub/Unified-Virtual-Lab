import { Notation } from './Math'
import { useState } from 'react'
import { type Field, type Inputs, validate } from './contracts'

export function FieldInput({
  field: f,
  value,
  edit,
  inputs,
}: {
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
      <label htmlFor={f.key}>
        <Notation text={f.label} />
      </label>
      {f.options ? (
        <select
          id={f.key}
          aria-label={f.label}
          value={value}
          onChange={(e) => change(e.target.value)}
        >
          {f.options.map((label, i) => (
            <option key={label} value={f.min + i * f.step}>
              {label}
            </option>
          ))}
        </select>
      ) : (
        <>
          <input
            id={f.key}
            aria-label={f.label}
            type="number"
            step="any"
            min={f.min}
            max={f.max}
            value={value}
            aria-invalid={!!error}
            aria-describedby={f.key + '-hint'}
            onChange={(e) => change(e.target.value)}
          />
          <input
            type="range"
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
            {error ||
              (f.log ? 'Log scale · ' : '') +
                f.min +
                ' to ' +
                f.max +
                (focus ? ' · Arrow keys to adjust' : '')}
          </small>
        </>
      )}
    </div>
  )
}
