import { useId } from 'react'
import {
  Atom,
  FlaskConical,
  Shapes,
  Telescope,
  ScanSearch,
  Footprints,
  Feather,
  Orbit,
  Compass,
  Route,
  Microscope,
  Lightbulb,
  Award as Ribbon,
  Flame,
  Trophy,
} from 'lucide-react'
import type { Subject } from '../simulations/catalogue'
import type { Award } from './progress'
import './medal.css'

const icons = {
  P: Atom,
  C: FlaskConical,
  M: Shapes,
  first: Telescope,
  compare: ScanSearch,
  guide: Footprints,
  reflect: Feather,
  three: Orbit,
  five: Compass,
  path: Route,
  ten: Microscope,
  answer: Lightbulb,
  master: Ribbon,
  practice: Flame,
  expert: Trophy,
}
const shapes = {
  P: 'M50 5A40 40 0 1 1 49.99 5Z',
  C: 'M45 5Q50 2 55 5L84 22Q89 25 89 31V60Q89 66 84 69L55 86Q50 89 45 86L16 69Q11 66 11 60V31Q11 25 16 22Z',
  M: 'M50 4Q69 4 89 17V43Q89 72 50 89Q11 72 11 43V17Q31 4 50 4Z',
}
const palette: Record<Award['id'] | Subject, Subject> = {
  P: 'P',
  C: 'C',
  M: 'M',
  first: 'P',
  compare: 'M',
  guide: 'C',
  reflect: 'C',
  three: 'P',
  five: 'M',
  path: 'M',
  ten: 'C',
  answer: 'P',
  master: 'P',
  practice: 'C',
  expert: 'M',
}
export function Medal({
  id,
  earned,
  rank = 0,
}: {
  id: keyof typeof icons
  earned: boolean
  rank?: number
}) {
  const name = useId()
  const Icon = icons[id]
  const tone = palette[id]
  const shape = shapes[tone]
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className={'medal tone-' + tone}
      data-earned={earned}
    >
      <defs>
        <linearGradient id={name} x2=".55" y2="1">
          <stop stopColor="var(--bright)" />
          <stop offset="1" stopColor="var(--deep)" />
        </linearGradient>
      </defs>
      <g className="coin">
        <path d="M25 63L16 98L32 91L44 99L50 72L56 99L68 91L84 98L75 63" fill="var(--deep)" />
        <path d="M33 70L26 94M67 70L74 94" stroke="var(--bright)" strokeWidth="4" />
        <path d={shape} transform="translate(0 3)" fill="var(--deep)" />
        <path d={shape} fill={'url(#' + name + ')'} stroke="var(--deep)" strokeWidth="1.4" />
        <path
          d={shape}
          transform="translate(6 5.4) scale(.88)"
          fill="none"
          stroke="white"
          strokeOpacity=".65"
          strokeWidth="1.6"
        />
        <circle cx="50" cy="45" r="26" fill="var(--deep)" fillOpacity=".7" />
        <Icon x={33} y={28} width={34} height={34} stroke="white" strokeWidth={1.9} />
        <path
          d="M23 19Q45 2 70 17"
          fill="none"
          stroke="white"
          strokeOpacity=".52"
          strokeLinecap="round"
          strokeWidth="3"
        />
        {Array.from({ length: rank }, (_, i) => (
          <path
            key={i}
            d="M0 -5L1.6 -1.7L5 -1.5L2 1L3 4.5L0 2.6L-3 4.5L-2 1L-5 -1.5L-1.6 -1.7Z"
            fill="white"
            stroke="var(--deep)"
            transform={'translate(' + (50 + 11 * (i - (rank - 1) / 2)) + ' 74)'}
          />
        ))}
      </g>
      {earned && (
        <path
          className="twinkle"
          fill="var(--bright)"
          stroke="var(--deep)"
          d="M83 2Q84 13 95 14Q84 15 83 26Q82 15 71 14Q82 13 83 2ZM10 46Q11 53 18 54Q11 55 10 62Q9 55 2 54Q9 53 10 46Z"
        />
      )}
    </svg>
  )
}
