import { ControlHelp } from '../../framework/ControlHelp'
import { X } from 'lucide-react'
import { Formula } from '../../framework/Math'
import { frame } from '../../framework/viewport'
import { Plane } from '../../framework/Plane'
import { fmt, type Definition, type EditorProps } from '../../framework/contracts'
import { parseFunction, sampleFunction } from './expression'
import './function.css'

function Editor({ value, change, error }: EditorProps) {
  return (
    <div className="function-editor">
      <div className="function-line">
        <span>
          <label htmlFor="expression">
            <Formula tex="f(x)=" />
          </label>
          <ControlHelp
            label="Custom function"
            text="Enter a rule in x to replace the example curve. Use parentheses to group operations. Trigonometric inputs are in radians."
          />
        </span>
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

    return {
      scene: (
        <div className="math-view custom-plot">
          <div className="custom-rule">
            <Formula tex={'f(x)=' + tex} />
          </div>
          <Plane
            apply={['Set probe', (x) => ({ x })]}
            label={'Custom function ' + value}
            xRange={[-7, 7]}
            independent={Math.abs(y) > 20}
            yRange={frame([-6, 6, ...(Number.isFinite(y) && Math.abs(y) <= 1e10 ? [y] : [])])}
            vertical={false}
            trace={(n) => [[n, at(n)]]}
            keys={[
              ['Function', '#125c50'],
              ['Probe', '#b84914', 'dash'],
            ]}
            inspect={(u) => 'x = ' + u + ' · f(x) = ' + read(at(u))}
          >
            {(grid) => {
              const segments = sampleFunction(at, grid.left, grid.right, grid.bottom, grid.top)
              return (
                <>
                  {segments.map((s, i) => (
                    <polyline
                      key={i}
                      points={s.map(grid.point).join(' ')}
                      stroke="#125c50"
                      strokeWidth="2.6"
                      fill="none"
                    />
                  ))}
                  <path
                    stroke="#b84914"
                    strokeDasharray="3 4"
                    d={'M' + grid.x(x) + ' 0V' + grid.height}
                  />
                  {Number.isFinite(y) && y >= grid.bottom && y <= grid.top && (
                    <circle
                      cx={grid.x(x)}
                      cy={grid.y(y)}
                      r="6"
                      fill="#cb5116"
                      stroke="white"
                      strokeWidth="1.5"
                    />
                  )}
                </>
              )
            }}
          </Plane>
          <p>
            {Math.abs(y) > 20 && Number.isFinite(y) ? 'Axes scaled independently. ' : ''}Sampled
            across the visible window. Very narrow features and isolated holes may be missed.
          </p>
        </div>
      ),
      readings: { x: String(x), 'f(x)': read(y) },
      extraCells: { Family: 'Custom', Rule: value },
    }
  },
}
