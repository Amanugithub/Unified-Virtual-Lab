import { Minus, Plus, Scan, Hand, Maximize2, Minimize2 } from 'lucide-react'
import type { ReactNode } from 'react'
export function GraphTools({
  zoom,
  pan,
  enablePan,
  fit,
  expanded,
  expand,
  children,
  atMin,
  atMax,
}: {
  zoom: (factor: number) => void
  pan: boolean
  enablePan: (on: boolean) => void
  fit: () => void
  expanded: boolean
  expand: (on: boolean) => void
  children?: ReactNode
  atMin?: boolean
  atMax?: boolean
}) {
  return (
    <div className="graph-tools">
      <button
        type="button"
        aria-label="Zoom out"
        title="Zoom out"
        disabled={atMin}
        onClick={() => zoom(1.5)}
      >
        <Minus />
      </button>
      <button
        type="button"
        aria-label="Zoom in"
        title="Zoom in · Ctrl or ⌘ + scroll at a point"
        disabled={atMax}
        onClick={() => zoom(1 / 1.5)}
      >
        <Plus />
      </button>
      <button
        type="button"
        aria-label="Pan graph"
        title="Pan graph · drag or use arrow keys"
        aria-pressed={pan}
        onClick={() => enablePan(!pan)}
      >
        <Hand />
      </button>
      {children}
      <button
        type="button"
        title="Fit graph"
        onClick={() => {
          fit()
          enablePan(false)
        }}
      >
        <Scan />
        Fit
      </button>
      <button
        type="button"
        title={expanded ? 'Collapse graph' : 'Expand graph'}
        aria-label={expanded ? 'Collapse graph' : 'Expand graph'}
        onClick={() => expand(!expanded)}
      >
        {expanded ? <Minimize2 /> : <Maximize2 />}
      </button>
    </div>
  )
}
