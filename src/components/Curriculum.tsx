import { subjects, type Simulation, type Subject } from '../simulations/catalogue'
export function Curriculum({ pairs }: { pairs: Simulation['pairs'] }) {
  return (
    <div className="pairs">
      {pairs.map((pair) => (
        <span key={pair}>
          <span className={'subject ' + pair[0]}>{subjects[pair[0] as Subject]}</span> Grade{' '}
          {pair.slice(1)}
        </span>
      ))}
    </div>
  )
}
