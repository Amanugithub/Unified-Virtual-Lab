import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { Orbit } from '../student/Orbit'
import { useSummary } from '../student/useSummary'
import { labRoute } from '../student/progress'
import type { Sessions } from '../framework/contracts'
import { usePractice } from './CoachSession'
import { recommend } from './recommend'
export function NextLab({ sessions }: { sessions: Sessions }) {
  const { book } = usePractice()
  const { data } = useSummary()
  const pick = recommend(book, sessions, data)
  if (!pick) return null
  return (
    <Link
      className="coach-pick"
      to={labRoute(pick.lab.id, pick.guided)}
      state={{ practice: !!pick.practice }}
    >
      <span className="coach-avatar">
        <Orbit mood="inspired" />
      </span>
      <span>
        <small>Orbit’s pick</small>
        <b>{pick.lab.title}</b>
        <span>{pick.reason}</span>
      </span>
      <ArrowRight size={19} aria-hidden="true" />
    </Link>
  )
}
