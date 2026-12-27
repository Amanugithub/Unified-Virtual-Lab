import { SubjectMark } from './SubjectMark'
import { subjects, type Simulation, type Subject } from '../simulations/catalogue'
export function Curriculum({
  pairs,
  illustrated = false,
}: {
  pairs: Simulation['pairs']
  illustrated?: boolean
}) {
  return (
    <div className="pairs">
      {pairs.map((pair) => (
        <span key={pair}>
          <span className={'subject ' + pair[0]}>
            {illustrated && <SubjectMark subject={pair[0] as Subject} />}
            {subjects[pair[0] as Subject]}
          </span>{' '}
          Grade {pair.slice(1)}
        </span>
      ))}
    </div>
  )
}
