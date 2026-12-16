import { useState } from 'react'
import { RotateCcw } from 'lucide-react'

export function FeaturedScene() {
  const [run, replay] = useState(0)
  return (
    <>
      <svg
        key={run}
        className="feature-scene"
        viewBox="0 0 780 320"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <image href="/tower.svg" width="780" height="320" />
        <defs>
          <radialGradient id="preview-ball" cx=".3" cy=".2" r=".8">
            <stop stopColor="#ffc481" />
            <stop offset=".6" stopColor="#ed703c" />
            <stop offset="1" stopColor="#c2471a" />
          </radialGradient>
        </defs>
        <ellipse className="shadow" cx="445" cy="282" rx="16" ry="4" fill="#153632" opacity=".28" />
        <ellipse
          className="impact"
          cx="445"
          cy="282"
          rx="21"
          ry="6"
          stroke="white"
          strokeWidth="2"
          fill="none"
          opacity="0"
        />
        <circle className="ball" cx="445" cy="99" r="14" fill="url(#preview-ball)" />
      </svg>
      <button
        className="replay"
        aria-label="Replay free fall preview"
        onClick={() => replay(run + 1)}
      >
        <RotateCcw size={17} />
      </button>
    </>
  )
}
