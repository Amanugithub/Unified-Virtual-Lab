import { X } from 'lucide-react'
import { Formula } from '../../framework/Math'
import { Plane, plane } from '../../framework/Plane'
import { fmt, type Definition, type EditorProps } from '../../framework/contracts'
import { parseFunction, sampleFunction } from './expression'
import './function.css'

const grid = plane(-7, 7)
function Editor({ value, change, error }: EditorProps) {
  return (
    <div className="function-editor">
      <div className="function-line">
        <label htmlFor="expression">
          <Formula tex="f(x)=" />
        </label>
        <input
          id="expression"
          autoComplete="off"
          spellCheck={false}
          aria-label="Custom function"
          aria-invalid={!!error}
          aria-describedby="function-hint"
          value={value}
          maxLength={120}
          placeholder="Enter a function, e.g. 2sin(x)"
          onChange={(e) => change(e.target.value)}
        />
        {value && (
          <button aria-label="Clear custom function" onClick={() => change('')}>
            <X size={18} />
          </button>
        )}
      </div>
      <div className="presets">
        <small>Try</small>
        {['2sin(x)', 'x^3 - 3x', 'sqrt(x + 2)', '1/(x - 1)'].map((s) => (
          <button key={s} aria-label={s} onClick={() => change(s)}>
            <Formula tex={parseFunction(s).tex} />
          </button>
        ))}
      </div>
      <small id="function-hint" className={error ? 'error' : ''}>
        {error ?? 'Use x, pi, e, +, −, *, /, ^ and parentheses. Trig uses radians.'}
      </small>
      <details>
        <summary>Supported functions</summary>sin, cos, tan, asin, acos, atan, sqrt, abs, exp, ln,
        log (base 10), floor, ceil. Multiplication can be implicit, as in 2x.
      </details>
    </div>
  )
}
export const customFunction: NonNullable<Definition['custom']> = {
  Editor,
  replaces: ['family', 'h', 'k'],
  validate(value) {
    try {
      parseFunction(value)
    } catch (error) {
      return (error as Error).message
    }
  },
  view({ x }, value) {
    const { tex, at } = parseFunction(value)
    const y = at(x)
    const read = (n: number) => (Number.isFinite(n) ? fmt(n) : 'Undefined')
    const segments = sampleFunction(at)
    return {
      scene: (
        <div className="math-view custom-plot">
          <div className="custom-rule">
            <Formula tex={'f(x)=' + tex} />
          </div>
          <Plane
            label={'Custom function ' + value}
            grid={grid}
            keys={[
              ['Function', '#125c50'],
              ['Probe', '#b84914', 'dash'],
            ]}
            inspect={(u) => 'x = ' + u + ' · f(x) = ' + read(at(u))}
          >
            {segments.map((s, i) => (
              <polyline
                key={i}
                points={s.map(grid.point).join(' ')}
                stroke="#125c50"
                strokeWidth="2.6"
                fill="none"
              />
            ))}
            <path stroke="#b84914" strokeDasharray="3 4" d={'M' + grid.x(x) + ' 18v320'} />
            {Math.abs(y) <= 7 && (
              <circle
                cx={grid.x(x)}
                cy={grid.y(y)}
                r="6"
                fill="#cb5116"
                stroke="white"
                strokeWidth="1.5"
              />
            )}
          </Plane>
          <p>
            {!segments.length ? 'No curve detected in this window. ' : ''}Sampled from −7 to 7. Very
            narrow features and isolated holes may be missed.
          </p>
        </div>
      ),
      readings: { x: String(x), 'f(x)': read(y) },
      extraCells: { Family: 'Custom', Rule: value },
    }
  },
}
