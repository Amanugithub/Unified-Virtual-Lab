import { createContext, useContext, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

const ControlsTarget = createContext<HTMLDivElement | null>(null)

// Scenes own their playback state. Only the controls move to the start of the scene.
export function PlaybackStage({ children }: { children: ReactNode }) {
  const [target, attach] = useState<HTMLDivElement | null>(null)
  return (
    <div className="playback-stage">
      <div className="playback-dock" ref={attach} />
      <ControlsTarget.Provider value={target}>{children}</ControlsTarget.Provider>
    </div>
  )
}

export function PlaybackControls({ children, inline }: { children: ReactNode; inline?: boolean }) {
  const target = useContext(ControlsTarget)
  const controls = <div className="presets">{children}</div>
  return target && !inline ? createPortal(controls, target) : controls
}
