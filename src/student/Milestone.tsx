import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import type { Sessions } from '../framework/contracts'
import { progress, type Award } from './progress'
import type { StudentStore } from './store'
import { Medal } from './Medal'

// Only compare evidence after a recording, guide transition or conclusion edit.
// The workspace map is updated in the lab's layout effect before this runs.
export function Milestone({
  sessions,
  student,
  recorded,
  complete,
  reflected,
}: {
  sessions: Sessions
  student: StudentStore | null
  recorded: number
  complete: boolean
  reflected: boolean
}) {
  const last = useRef<Award[] | undefined>(undefined)
  const [earned, announce] = useState<Award[]>([])
  useEffect(() => {
    const current = progress(sessions, student?.entries).earned
    if (last.current) {
      const previous = last.current
      const added = current.filter((a) => !previous.some((old) => old.id === a.id))
      if (added.length || current.length < previous.length) announce(added)
    }
    last.current = current
  }, [sessions, student, recorded, complete, reflected])
  useEffect(() => {
    if (!earned.length) return
    const timeout = setTimeout(() => announce([]), 3400)
    return () => clearTimeout(timeout)
  }, [earned])
  return (
    <>
      {!!recorded && (
        <Link className="discovery-credit" to="/discoveries">
          View my discoveries <ArrowUpRight size={15} />
        </Link>
      )}
      {earned.length > 0 && (
        <div className="earned-pop" role="status" key={earned[0].id}>
          <Medal id={earned[0].id} earned />
          <span>
            <small>{earned.length === 1 ? 'Badge earned' : earned.length + ' badges earned'}</small>
            <b>{earned.map((a) => a.title).join(' · ')}</b>
          </span>
        </div>
      )}
    </>
  )
}
