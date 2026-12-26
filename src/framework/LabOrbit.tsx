import { Notation } from './Math'
import { evidence, type Row, type Definition, type Target } from './contracts'
import { memo, useState, type ComponentProps } from 'react'
import { Orbit } from '../student/Orbit'

// Keep the artwork independent of the simulation's frame updates.
export const LabOrbit = memo(function LabOrbit({
  mood,
}: Pick<ComponentProps<typeof Orbit>, 'mood'>) {
  return (
    <span className="lab-orbit">
      <Orbit mood={mood} />
    </span>
  )
})

export function AnswerOrbit({ correct }: { correct: boolean }) {
  return <LabOrbit mood={correct ? 'celebrating' : 'thinking'} />
}

export function GuideHint({
  def,
  targets,
  pending,
  missed,
  observation,
  blocked,
}: {
  def: Definition
  targets: ReturnType<typeof evidence>
  pending: Target
  missed: boolean
  observation: () => Row
  blocked?: string
}) {
  const [open, setOpen] = useState(false)
  function preview() {
    // Replay only the credited rows. No trial is recorded by looking at a hint.
    const current = observation()
    const earned = targets.flatMap((t) => (t.row ? [t.row] : []))
    return evidence(def, [...earned, current], current.attempt).find((t) => t.row === current)
      ?.target
  }
  const ready = open && !blocked ? preview() : undefined
  const next = ready ?? pending
  const preset = def.presets.some((p) => p.label === next.label)
  return (
    <details className="orbit-help" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>Ask Orbit for a hint</summary>
      {open && (
        <div className="orbit-note">
          <LabOrbit mood={ready ? 'curious' : 'thinking'} />
          <span>
            <b>
              <Notation text={next.label} />
            </b>
            <br />
            {blocked ||
              (ready ? (
                'This reading is ready. Select Record observation to save it.'
              ) : (
                <>
                  {missed && 'Your last guide trial didn’t add a new observation. '}
                  {preset
                    ? 'Try the preset with this name, then check the reading.'
                    : 'Adjust the setup to match this target, then record a new reading.'}
                </>
              ))}
          </span>
        </div>
      )}
    </details>
  )
}
