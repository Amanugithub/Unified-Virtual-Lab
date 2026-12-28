import { useEffect, useRef, useState } from 'react'
import { Sun, Moon } from 'lucide-react'
import word from './brand/Mukera-labs.svg'
import reverse from './brand/Mukera-labs-reverse.svg'

export function Brand() {
  const eyes = useRef<SVGSVGElement>(null)
  useEffect(() => {
    const node = eyes.current!
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!reduced) return
    let frame = 0
    function reset() {
      cancelAnimationFrame(frame)
      node.style.removeProperty('--look')
    }
    function follow(e: PointerEvent) {
      if (reduced.matches || e.pointerType === 'touch') return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const box = node.getBoundingClientRect()
        if (box.bottom <= 0) return
        const x = e.clientX - box.left - box.width / 2,
          y = e.clientY - box.top - box.height / 2
        const d = Math.max(65, Math.hypot(x, y))
        node.style.setProperty(
          '--look',
          'translate(' + (4.6 * x) / d + 'px,' + (5.7 * y) / d + 'px)',
        )
      })
    }
    window.addEventListener('pointermove', follow)
    window.addEventListener('blur', reset)
    document.documentElement.addEventListener('pointerleave', reset)
    reduced.addEventListener('change', reset)
    return () => {
      reset()
      window.removeEventListener('pointermove', follow)
      window.removeEventListener('blur', reset)
      document.documentElement.removeEventListener('pointerleave', reset)
      reduced.removeEventListener('change', reset)
    }
  }, [])
  return (
    <>
      <svg ref={eyes} className="curious-eyes" viewBox="0 0 64 64" aria-hidden="true">
        <g transform="rotate(-10 32 32)">
          {[16, 48].map((x) => (
            <g key={x} transform={'translate(' + x + ' ' + (x === 16 ? 34 : 30) + ')'}>
              <rect x="-14" y="-20" width="28" height="40" rx="14" />
              <g className="gaze">
                <ellipse rx="6.2" ry="9" />
              </g>
            </g>
          ))}
        </g>
        <path d="M34 4Q42 0 50 4" fill="none" strokeWidth="4.5" strokeLinecap="round" />
      </svg>
      <span className="wordmark">
        <img src={word} alt="" draggable={false} />
        <img src={reverse} alt="" draggable={false} />
      </span>
    </>
  )
}

const key = 'mukera.theme'
// When storage is blocked, preserve a manual choice across header remounts.
let temporaryMode: boolean | undefined
export function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.mode === 'dark')
  useEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)')
    function sync() {
      if (temporaryMode !== undefined) return
      let saved
      try {
        saved = localStorage.getItem(key)
      } catch {
        // The device setting still works without browser storage.
      }
      setDark(saved === 'dark' || (saved !== 'light' && !!media?.matches))
    }
    function changed(event: StorageEvent) {
      if (!event.key || event.key === key) sync()
    }
    media?.addEventListener('change', sync)
    window.addEventListener('storage', changed)
    return () => {
      media?.removeEventListener('change', sync)
      window.removeEventListener('storage', changed)
    }
  }, [])
  useEffect(() => {
    document.documentElement.dataset.mode = dark ? 'dark' : 'light'
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', dark ? '#0d191c' : '#f8faf9')
  }, [dark])
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Dark mode"
      aria-pressed={dark}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => {
        setDark(!dark)
        try {
          localStorage.setItem(key, dark ? 'light' : 'dark')
          temporaryMode = undefined
        } catch {
          temporaryMode = !dark
        }
      }}
    >
      {dark ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  )
}
