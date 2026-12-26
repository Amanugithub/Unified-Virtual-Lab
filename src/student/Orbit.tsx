import { useEffect, useId, useRef, useState } from 'react'

type Mood = 'idle' | 'curious' | 'closed' | 'thinking' | 'surprised' | 'celebrating'

const eyes: Record<Mood, string> = {
  idle: 'M-4 -24Q-4 -8 -4 9M66 -24Q66 -8 66 9',
  curious: 'M-4 -19Q-4 -5 -4 9M66 -29Q66 -10 66 9',
  closed: 'M-20 -10Q-4 2 12 -10 M50 -10Q66 2 82 -10',
  thinking: 'M-16 -9Q-4 -9 8 -9 M54 -9Q66 -9 78 -9',
  surprised: 'M-4 -28Q-4 -10 -4 9M66 -28Q66 -10 66 9',
  celebrating: 'M-23 -4Q-4 -39 15 -4 M47 -4Q66 -39 85 -4',
}

export function Orbit({
  mood = 'idle',
  interactive = false,
  lookAt,
}: {
  mood?: Mood
  interactive?: boolean
  lookAt?: HTMLInputElement | null
}) {
  const [dizzy, setDizzy] = useState(false)
  const spinning = dizzy && mood === 'idle'
  const face = useRef<SVGGElement>(null)
  useEffect(() => {
    const node = face.current
    if (!interactive || !node) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let previous: { x: number; y: number; time: number } | undefined
    let travel = 0
    let recovery = 0
    let cooldownUntil = 0
    function reset() {
      clearTimeout(recovery)
      recovery = 0
      travel = 0
      previous = undefined
      cancelAnimationFrame(frame)
      node?.removeAttribute('style')
    }
    function gaze(x: number, y: number) {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        // Convert the target to Orbit's tilted coordinate system.
        const matrix =
          node?.parentElement instanceof SVGGraphicsElement
            ? node.parentElement.getScreenCTM()
            : null
        if (!matrix) return
        const point = new DOMPoint(x, y).matrixTransform(matrix.inverse())
        const distance = Math.max(150, Math.hypot(point.x, point.y))
        node?.style.setProperty(
          'transform',
          'translate(' +
            ((point.x / distance) * 34 - 30) +
            'px,' +
            (point.y / distance) * 17 +
            'px)',
        )
      })
    }
    function follow(event: PointerEvent) {
      if (reduce.matches || mood !== 'idle' || event.pointerType === 'touch') return
      const { clientX: x, clientY: y, timeStamp: time } = event
      const last = previous
      previous = { x, y, time }
      if (recovery) return
      if (last && time >= cooldownUntil) {
        // Track bursts of movement. A single pointer jump or a slow sweep won't trigger it.
        const elapsed = time - last.time
        const distance = Math.min(320, Math.hypot(x - last.x, y - last.y))
        travel = elapsed > 180 ? 0 : Math.max(0, travel + distance - 1.2 * elapsed)
        if (travel >= 600) {
          travel = 0
          cancelAnimationFrame(frame)
          node?.style.removeProperty('transform')
          setDizzy(true)
          cooldownUntil = time + 3800
          recovery = window.setTimeout(() => {
            recovery = 0
            setDizzy(false)
            if (previous) gaze(previous.x, previous.y)
          }, 1550)
          return
        }
      }
      gaze(x, y)
    }
    function leave() {
      previous = undefined
      travel = 0
      if (!recovery && mood === 'idle') reset()
    }
    function focus() {
      reset()
      setDizzy(false)
      if (lookAt && mood === 'curious' && !reduce.matches) {
        const box = lookAt.getBoundingClientRect()
        gaze(box.left + box.width / 2, box.top + box.height / 2)
      }
    }
    focus()
    reduce.addEventListener('change', focus)
    window.addEventListener('resize', focus)
    document.addEventListener('pointermove', follow)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      reset()
      reduce.removeEventListener('change', focus)
      window.removeEventListener('resize', focus)
      document.removeEventListener('pointermove', follow)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [interactive, mood, lookAt])
  const id = useId()
  const paint = (name: string) => 'url(#' + id + name + ')'
  return (
    <svg
      className="orbit-art"
      data-mood={spinning ? 'dizzy' : mood}
      aria-hidden="true"
      viewBox="0 0 400 310"
      fill="none"
    >
      <defs>
        <radialGradient id={id + 'planet'} cx=".62" cy=".65" r=".72" fx=".64" fy=".72">
          <stop stopColor="#002b2c" />
          <stop offset=".58" stopColor="#004741" />
          <stop offset=".83" stopColor="#09695c" />
          <stop offset=".96" stopColor="#4acaaa" />
          <stop offset="1" stopColor="#a2ffe2" />
        </radialGradient>
        <radialGradient id={id + 'rim'} cx=".46" cy=".4" r=".61">
          <stop offset=".78" stopColor="#32aa98" stopOpacity="0" />
          <stop offset="1" stopColor="#5ce5c2" stopOpacity=".68" />
        </radialGradient>
        <linearGradient id={id + 'ring'}>
          <stop stopColor="#62e0b3" />
          <stop offset=".38" stopColor="#bbffe1" />
          <stop offset="1" stopColor="#58dcae" />
        </linearGradient>
        <radialGradient id={id + 'bead'} cx=".3" cy=".22" r=".77">
          <stop stopColor="#ffe2c6" />
          <stop offset=".56" stopColor="#ff9877" />
          <stop offset="1" stopColor="#ec694c" />
        </radialGradient>
        <radialGradient id={id + 'shadow'}>
          <stop stopColor="#002d27" stopOpacity=".28" />
          <stop offset="1" stopColor="#006052" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="289" rx="115" ry="13" fill={paint('shadow')} />
      <g className="orbit-float">
        <g className="orbit-reaction">
          <g transform="translate(200 146) rotate(-18)">
            <ellipse rx="175" ry="45" stroke="#49c69f" strokeWidth="10" />
            <circle r="121" fill={paint('planet')} />
            <circle r="121" fill={paint('rim')} />
            <g ref={face} className="orbit-face" stroke="#9fffd5" strokeLinecap="round">
              <g
                className="orbit-eyes"
                strokeWidth={
                  mood === 'surprised' ? 27 : mood === 'idle' || mood === 'curious' ? 20 : 10
                }
              >
                <path d={eyes[mood]} />
              </g>
              {interactive && (
                <g className="orbit-spirals" strokeWidth="5">
                  {[-4, 66].map((x) => (
                    <g key={x} transform={'translate(' + x + ' -9)'}>
                      <path d="M0 0C-1 -6 8 -6 8 1S-5 14 -12 4S-8 -18 5 -18S29 -2 18 14" />
                    </g>
                  ))}
                </g>
              )}
              <path
                strokeWidth="7"
                d={
                  mood === 'curious'
                    ? 'M-32 -64Q-20 -49 0 -56 M48 -60Q65 -81 85 -60'
                    : mood === 'surprised'
                      ? 'M-29 -64Q-16 -80 1 -72 M46 -72Q65 -81 79 -65'
                      : mood === 'thinking'
                        ? 'M-28 -49Q-13 -44 2 -39 M51 -39Q65 -44 79 -49'
                        : mood === 'closed'
                          ? 'M-24 -44Q-8 -52 5 -44 M51 -44Q66 -52 80 -44'
                          : 'M-33 -54Q-16 -71 2 -61 M57 -60Q74 -64 85 -48'
                }
              />
            </g>
            <path
              d="M-175 0A175 45 0 0 0 175 0"
              stroke={paint('ring')}
              strokeWidth="13"
              strokeLinecap="round"
            />
            <circle cx="147" cy="-24.4" r="18" fill={paint('bead')} />
          </g>
        </g>
        {mood === 'celebrating' && (
          <path
            className="orbit-sparks"
            d="M326 54l10 -21 M344 64l20 -13 M352 83l23 -2 M65 150l-15 -12 M55 167l-22 -3"
            stroke="#ff936f"
            strokeWidth="9"
            strokeLinecap="round"
          />
        )}
      </g>
    </svg>
  )
}
