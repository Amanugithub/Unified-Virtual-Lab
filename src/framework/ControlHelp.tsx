import { useId, useRef, useLayoutEffect, useState } from 'react'
import { CircleHelp, SlidersHorizontal } from 'lucide-react'
import './controlHelp.css'

export function ControlHelp({ label, text }: { label: string; text: string }) {
  const id = useId()
  const trigger = useRef<HTMLButtonElement>(null)
  const tip = useRef<HTMLSpanElement>(null)
  const [open, show] = useState(false)
  useLayoutEffect(() => {
    const button = trigger.current,
      el = tip.current
    if (!open || !button || !el) return
    const place = () => {
      const rect = button.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > innerHeight) {
        el.hidePopover()
        return
      }
      el.style.left =
        Math.max(10, Math.min(innerWidth - el.offsetWidth - 12, rect.left - 18)) + 'px'
      const below =
        rect.bottom + el.offsetHeight + 22 < innerHeight || rect.top < innerHeight - rect.bottom
      const y = below ? rect.bottom + 10 : rect.top - el.offsetHeight - 10
      el.style.top = Math.max(10, Math.min(y, innerHeight - el.offsetHeight - 10)) + 'px'
      el.dataset.side = below ? 'below' : 'above'
      el.style.setProperty(
        '--pin',
        Math.max(
          20,
          Math.min(el.offsetWidth - 20, rect.left + rect.width / 2 - parseFloat(el.style.left)),
        ) + 'px',
      )
    }
    place()
    window.addEventListener('resize', place)
    window.addEventListener('scroll', place, true)
    return () => {
      window.removeEventListener('resize', place)
      window.removeEventListener('scroll', place, true)
    }
  }, [open])
  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="control-help"
        popoverTarget={id}
        title={'About ' + label}
        aria-expanded={open}
      >
        <CircleHelp size={16} aria-hidden="true" />
      </button>
      <span
        ref={tip}
        className="parameter-tip"
        id={id}
        popover="auto"
        role="note"
        onToggle={(e) => show(e.currentTarget.matches(':popover-open'))}
      >
        {open && (
          <>
            <strong>
              <SlidersHorizontal size={16} aria-hidden="true" />
              {label}
            </strong>
            <span className="tip-copy">{text}</span>
          </>
        )}
      </span>
    </>
  )
}
