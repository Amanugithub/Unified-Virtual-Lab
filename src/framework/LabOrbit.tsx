import { Notation } from './Math'
import { evidence, type Row, type Definition, type Target } from './contracts'
import { Check, ChevronDown, Lightbulb, X } from 'lucide-react'
import { memo, useEffect, useRef, useState, type ComponentProps } from 'react'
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
          <LabOrbit mood={ready ? 'inspired' : missed ? 'puzzled' : 'thinking'} />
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

export function Challenge({
  challenge,
  invalid,
  recordIssue,
  recorded,
}: {
  challenge: NonNullable<ReturnType<Definition['view']>['challenge']>
  invalid: boolean
  recordIssue?: string
  recorded: number
}) {
  const [open, setOpen] = useState(false)
  const [hint, setHint] = useState(false)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const challengeCard = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    function dismiss(event: Event) {
      const card = challengeCard.current
      if (card?.open && event.target instanceof Node && !card.contains(event.target)) {
        card.open = false
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [])
  const solved = challenge.met && !invalid && !recordIssue
  function reaction() {
    if (solved) return 'celebrating'
    if (invalid || recordIssue) return 'curious'
    if (open) return hint ? 'inspired' : 'determined'
    if (recorded) return recorded === 1 ? 'starstruck' : 'proud'
    return hover || focus ? 'winking' : 'curious'
  }
  return (
    <details
      className="lab-challenge"
      ref={challengeCard}
      onToggle={(e) => setOpen(e.currentTarget.open)}
      data-solved={!!solved}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && event.currentTarget.open) {
          event.currentTarget.open = false
          event.currentTarget.querySelector('summary')?.focus()
        }
      }}
    >
      <summary
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') setHover(true)
        }}
        onPointerLeave={() => setHover(false)}
        onFocus={(e) => setFocus(e.currentTarget.matches(':focus-visible'))}
        onBlur={() => setFocus(false)}
      >
        <span className="challenge-art" aria-hidden="true">
          <LabOrbit mood={reaction()} />
        </span>
        <span className="challenge-label" role="status">
          {solved ? (
            <>
              <Check size={16} aria-hidden="true" />
              Solved
            </>
          ) : (
            'Try a challenge'
          )}
        </span>
        <X className="challenge-close" size={18} aria-hidden="true" />
      </summary>
      <div className="challenge-body">
        <strong>{challenge.goal}</strong>
        <details onToggle={(e) => setHint(e.currentTarget.open)}>
          <summary>
            <span className="challenge-toggle">
              <Lightbulb size={17} aria-hidden="true" />
              {solved ? 'Explain' : 'Hint'}
              <ChevronDown size={16} aria-hidden="true" />
            </span>
          </summary>
          <div className="challenge-answer" role="status">
            {invalid
              ? 'Correct the highlighted inputs to check your result. '
              : recordIssue
                ? recordIssue + ' '
                : ''}
            {solved ? challenge.why : challenge.hint}
          </div>
        </details>
      </div>
    </details>
  )
}
