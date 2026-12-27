import { useState, type ComponentProps } from 'react'
import { ZoomIn, Minimize2 } from 'lucide-react'

// Fixed-coordinate apparatus need a readable scale even in a narrow lab column.
export function Diagram(props: ComponentProps<'svg'>) {
  const [large, enlarge] = useState(false)
  return (
    <div className="diagram">
      <div className={'diagram-scroll' + (large ? ' enlarged' : '')}>
        <svg {...props} />
      </div>
      <button
        type="button"
        className="diagram-size"
        aria-pressed={large}
        onClick={() => enlarge(!large)}
      >
        {large ? <Minimize2 size={16} /> : <ZoomIn size={16} />}
        {large ? 'Fit diagram' : 'Enlarge diagram'}
      </button>
    </div>
  )
}
