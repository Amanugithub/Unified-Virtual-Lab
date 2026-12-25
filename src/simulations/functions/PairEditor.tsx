import { ControlHelp } from '../../framework/ControlHelp'
import type { EditorProps } from '../../framework/contracts'
export function PairEditor({ value, change, error, initial }: EditorProps & { initial: string[] }) {
  if (!value)
    return (
      <div className="presets">
        <button onClick={() => change(JSON.stringify(initial))}>Write two functions</button>
      </div>
    )
  const texts: string[] = JSON.parse(value)
  return (
    <div className="lab-task">
      {['f(x)', 'g(x)'].map((label, i) => (
        <div key={i}>
          <ControlHelp
            label={label}
            text="Enter a rule in x. The chosen operation combines these rules or passes one output into the other rule."
          />
          <label>
            {label}{' '}
            <input
              maxLength={100}
              value={texts[i]}
              onChange={(e) =>
                change(JSON.stringify(texts.map((s, j) => (j === i ? e.target.value : s))))
              }
            />
          </label>
        </div>
      ))}
      <p>
        {error ||
          'Use x, parentheses, powers, sqrt, abs and trigonometric functions in radians. Choose the operation under Parameters.'}
      </p>
      <div className="presets">
        <button onClick={() => change('')}>Return to examples</button>
      </div>
    </div>
  )
}
