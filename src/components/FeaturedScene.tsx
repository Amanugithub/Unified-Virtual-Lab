import { lazy, Suspense, useEffect, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import { Link } from 'react-router'
import { catalogue } from '../simulations/catalogue'
import './featured.css'

// A missing illustration must never prevent opening a lab.
const FeatureArt = lazy(() => import('./FeatureArt').catch(() => ({ default: () => <></> })))

const features = [
  ['SIM-PH-03', 'How does release height affect the time it takes a ball to fall?', 'tower'],
  ['SIM-CH12-02', 'Can a colour tell you how acidic a solution is?', 'garden'],
  ['SIM-M-17', 'Take two paths in a different order. Where do you end up?', 'islands'],
  ['SIM-PH12-08', 'Why does a distant planet take longer to circle its star?', 'night'],
  ['SIM-CH-20', 'Can the same atoms build two different molecules?', 'studio'],
  ['SIM-M-08', 'What happens to a circle when you tilt the cut through a cone?', 'blueprint'],
  ['SIM-PH12-17', 'Why does a submerged object feel lighter?', 'harbour'],
  ['SIM-CH-04', 'Why does hydrogen glow in just a few colours?', 'spectra'],
  ['SIM-M-24', 'Can two different triangles fit the same measurements?', 'summit'],
  ['SIM-PH-05', 'What keeps a moving object on a circular path?', 'fair'],
  ['SIM-CH-14', 'How many unit cells share a corner atom?', 'lattice'],
  ['SIM-M-14', 'How do two columns turn a square into a parallelogram?', 'mosaic'],
  ['SIM-PH12-04', 'Can two different launch angles land the ball in the same spot?', 'sunset'],
  ['SIM-CH12-07', 'How much base will neutralise the acid in this flask?', 'flask'],
  ['SIM-M-16', 'What happens to a point when you multiply it by i?', 'polar'],
  ['SIM-PH12-21', 'How does a compass needle turn as you move it around a magnet?', 'compass'],
  ['SIM-CH12-24', 'Why does soap struggle to lather in hard water?', 'foam'],
  ['SIM-M-13', 'Are you more likely to roll a seven or a six with two dice?', 'dice'],
] as const

// Keep the selection through filters and lab visits. Advance on the next page load.
const key = 'uvl.lastFeature'
let current: number | undefined
function initialFeature() {
  if (current !== undefined) return current
  try {
    const last = localStorage.getItem(key)
    return (features.findIndex(([id]) => id === last) + 1) % features.length
  } catch {
    return Math.floor(Math.random() * features.length)
  }
}

export function FeaturedScene() {
  const [index, setIndex] = useState(initialFeature)
  const [run, replay] = useState(0)
  const [id, question, theme] = features[index]
  const lab = catalogue.find((entry) => entry.id === id)!
  useEffect(() => {
    current = index
    try {
      localStorage.setItem(key, id)
    } catch {
      // Navigation still works when storage is disabled.
    }
  }, [index, id])
  return (
    <section className="feature" aria-label="Featured lab" data-theme={theme}>
      {theme !== 'tower' ? (
        <div className="banner-art">
          <svg key={id + run} viewBox="0 0 400 320" aria-hidden="true">
            <Suspense fallback={null}>
              <FeatureArt theme={theme} />
            </Suspense>
          </svg>
        </div>
      ) : (
        <Tower key={run} />
      )}
      <div aria-live="polite" aria-atomic="true">
        <h2>{lab.title}</h2>
        <p>{question}</p>
      </div>
      <Link className="primary" to={'/lab/' + id + '/explore'}>
        Open lab <ArrowRight size={17} />
      </Link>
      <div className="feature-controls">
        <button
          aria-label="Previous featured lab"
          onClick={() => setIndex((index + features.length - 1) % features.length)}
        >
          <ChevronLeft size={18} />
        </button>
        <button
          className="replay"
          aria-label={'Replay ' + lab.title.toLowerCase() + ' preview'}
          onClick={() => replay(run + 1)}
        >
          <RotateCcw size={16} />
        </button>
        <button
          aria-label="Next featured lab"
          onClick={() => setIndex((index + 1) % features.length)}
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  )
}

function Tower() {
  return (
    <svg className="feature-scene" viewBox="0 0 780 320" aria-hidden="true">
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
  )
}
