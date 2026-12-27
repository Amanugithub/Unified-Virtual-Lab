import { useEffect, useId, useRef, useState } from 'react'

// Matching path commands let the eyes and brows ease between poses.
const relaxed = 'M-33 -54Q-16 -71 2 -61M57 -60Q74 -64 85 -48'
const lifted = 'M-29 -64Q-16 -80 1 -72M46 -72Q65 -81 79 -65'
const expressions = {
  idle: { eyes: 'M-4 -24Q-4 -8 -4 9M66 -24Q66 -8 66 9', brows: relaxed, width: 20 },
  curious: {
    eyes: 'M-4 -17Q-4 -5 -4 9M66 -30Q66 -10 66 9',
    brows: 'M-32 -58Q-20 -42 0 -49M48 -60Q65 -81 85 -60',
    width: 20,
  },
  closed: {
    eyes: 'M-20 -10Q-4 4 12 -10M50 -10Q66 4 82 -10',
    brows: 'M-24 -44Q-8 -52 5 -44M51 -44Q66 -52 80 -44',
    width: 10,
  },
  thinking: {
    eyes: 'M-20 -9Q-4 -9 12 -9M50 -9Q66 -9 82 -9',
    brows: 'M-28 -49Q-13 -44 2 -39M51 -39Q65 -44 79 -49',
    width: 12,
  },
  surprised: {
    eyes: 'M-4 -17Q-4 -9 -4 0M66 -17Q66 -9 66 0',
    brows: lifted,
    width: 36,
  },
  celebrating: {
    eyes: 'M-23 -2Q-4 -41 15 -2M47 -2Q66 -41 85 -2',
    brows: relaxed,
    width: 12,
  },
  winking: {
    eyes: 'M-4 -23Q-4 -9 -4 7M46 -3Q64 -23 85 -6',
    brows: 'M-30 -54Q-15 -76 3 -62M47 -48Q63 -39 81 -46',
    width: 16,
  },
  determined: {
    eyes: 'M-4 -9Q-4 0 -4 9M66 -9Q66 0 66 9',
    brows: 'M-32 -53Q-15 -36 10 -35M50 -35Q72 -35 88 -52',
    width: 21,
  },
  puzzled: {
    eyes: 'M-20 -6Q-4 -16 12 -6M66 -23Q66 -8 66 6',
    brows: 'M-32 -42Q-14 -32 3 -44M46 -62Q64 -81 83 -66',
    width: 16,
  },
  proud: {
    eyes: 'M-24 -20Q-4 -5 16 -20M46 -20Q66 -5 86 -20',
    brows: relaxed,
    width: 12,
  },
  inspired: {
    eyes: 'M-4 -29Q-4 -17 -4 -5M66 -29Q66 -17 66 -5',
    brows: lifted,
    width: 24,
  },
  starstruck: { eyes: '', brows: lifted, width: 0 },
  affectionate: { eyes: '', brows: relaxed, width: 0 },
}
type Mood = keyof typeof expressions

function Accent({ mood }: { mood: Mood }) {
  if (mood === 'celebrating')
    return (
      <path
        d="M306 45l10 -21 M322 49l20 -13 M357 63l19 -6 M64 147l-16 -17 M44 165l-21 -6"
        stroke="#ff936f"
        strokeWidth="9"
        strokeLinecap="round"
      />
    )
  if (mood === 'puzzled')
    return (
      <path
        d="M54 71C47 43 94 40 85 67Q83 74 74 80L75 88M79 107v1"
        stroke="#ff936f"
        strokeWidth="11"
        strokeLinecap="round"
      />
    )
  if (mood === 'thinking')
    return (
      <g fill="#58dcae">
        <circle cx="83" cy="99" r="6" />
        <circle cx="66" cy="79" r="9" />
        <circle cx="42" cy="51" r="13" />
      </g>
    )
  if (mood === 'inspired' || mood === 'starstruck' || mood === 'winking')
    return (
      <g className="orbit-glint">
        <path d="M68 41Q70 69 94 72Q70 75 68 103Q65 75 41 72Q65 69 68 41" fill="#ff936f" />
        <path d="M38 88Q39 102 52 104Q39 106 38 120Q36 106 24 104Q36 102 38 88" fill="#49c69f" />
      </g>
    )
  return null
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
  const { eyes, brows, width } = expressions[mood]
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
      <ellipse className="orbit-shadow" cx="200" cy="289" rx="115" ry="13" fill={paint('shadow')} />
      <g className="orbit-float">
        <g className="orbit-reaction">
          <g transform="translate(200 146) rotate(-18)">
            <ellipse rx="175" ry="45" stroke="#49c69f" strokeWidth="10" />
            <circle r="121" fill={paint('planet')} />
            <circle r="121" fill={paint('rim')} />
            <g ref={face} className="orbit-face" stroke="#9fffd5" strokeLinecap="round">
              <g className="orbit-eyes" strokeWidth={width}>
                {eyes ? (
                  <path d={eyes} />
                ) : (
                  [-4, 66].map((x) => (
                    <path
                      key={x}
                      transform={'translate(' + x + ' -9)'}
                      stroke="none"
                      fill={mood === 'starstruck' ? '#bcffe2' : '#ff9877'}
                      d={
                        mood === 'starstruck'
                          ? 'M0 -33Q3 -4 29 0Q3 4 0 33Q-3 4 -29 0Q-3 -4 0 -33'
                          : 'M0 23C-56 -12 -13 -38 0 -16C13 -38 56 -12 0 23'
                      }
                    />
                  ))
                )}
              </g>
              {(mood === 'proud' || mood === 'winking' || mood === 'affectionate') && (
                <path d="M-43 11h16M87 11h16" stroke="#ff9877" strokeWidth="11" />
              )}
              {interactive && (
                <g className="orbit-spirals" strokeWidth="5">
                  {[-4, 66].map((x) => (
                    <g key={x} transform={'translate(' + x + ' -9)'}>
                      <path d="M0 0C-1 -6 8 -6 8 1S-5 14 -12 4S-8 -18 5 -18S29 -2 18 14" />
                    </g>
                  ))}
                </g>
              )}
              <path strokeWidth="8" d={brows} />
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
        <Accent mood={mood} />
      </g>
    </svg>
  )
}
