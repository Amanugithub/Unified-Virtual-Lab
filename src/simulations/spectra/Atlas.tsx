import { Diagram } from '../../framework/Diagram'
import { useState, useContext } from 'react'
import { Edit } from '../../framework/manipulation'
import { fmt } from '../../framework/contracts'
import { lines, series } from './model'
import '../investigations/explore.css'

export function Atlas({ from, to }: { from: number; to: number }) {
  const edit = useContext(Edit)
  const [lower, setLower] = useState(Math.min(4, from, to))
  const [absorb, setAbsorb] = useState(from < to)
  const group = lines(lower)
  const left = group.at(-1)!.wavelength,
    right = group[0].wavelength
  const x = (nm: number) => 32 + (336 * (nm - left)) / (right - left)
  return (
    <div className="explore-kit">
      <strong>Hydrogen line atlas</strong>
      <p>
        Choose a series and a line to move the electron. Reverse the direction and compare the
        wavelengths.
      </p>
      <div className="presets">
        {series.map((name, i) => (
          <button key={name} aria-pressed={lower === i + 1} onClick={() => setLower(i + 1)}>
            {name}
          </button>
        ))}
      </div>
      <div className="presets">
        {['Emit', 'Absorb'].map((name, i) => (
          <button key={name} aria-pressed={absorb === !!i} onClick={() => setAbsorb(!!i)}>
            {name}
          </button>
        ))}
      </div>
      <Diagram
        viewBox="0 0 400 98"
        className="plane"
        role="img"
        aria-label={series[lower - 1] + ' lines in nanometres'}
      >
        <rect width="400" height="62" rx="12" fill={absorb ? '#cbe1e6' : '#132e3c'} />
        {group.map(({ upper, wavelength: w }) => (
          <path
            key={upper}
            d={'M' + x(w) + ' 8v46'}
            strokeWidth={Math.max(from, to) === upper && Math.min(from, to) === lower ? 6 : 3}
            stroke={
              absorb
                ? '#0a2432'
                : w < 380 || w > 750
                  ? '#e1e8ec'
                  : w > 600
                    ? '#ff615c'
                    : w > 460
                      ? '#66e4ef'
                      : '#ba97ff'
            }
          />
        ))}
        <text x="12" y="85">
          {Math.round(left)} nm
        </text>
        <text x="388" y="85" textAnchor="end">
          {Math.round(right)} nm
        </text>
      </Diagram>
      <small>
        Levels up to 6 · each strip has its own wavelength scale. White marks invisible emission
        lines. Dark lines indicate absorption.
      </small>
      <div className="presets">
        {group.map(({ upper, wavelength }) => {
          const levels = absorb ? { from: lower, to: upper } : { from: upper, to: lower }
          return (
            <button
              key={upper}
              aria-pressed={levels.from === from && levels.to === to}
              onClick={() => edit(levels)}
            >
              {levels.from} → {levels.to} · {fmt(wavelength)} nm
            </button>
          )
        })}
      </div>
    </div>
  )
}
