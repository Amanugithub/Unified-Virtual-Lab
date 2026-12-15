import { Link, NavLink, useParams } from 'react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { catalogue } from '../simulations/catalogue'
import { Curriculum } from '../components/Curriculum'

function Back() {
  return (
    <Link className="back" to="/">
      <ArrowLeft size={18} /> Simulation library
    </Link>
  )
}
export function UnknownRoute() {
  return (
    <>
      <Back />
      <h1>Lab not found</h1>
      <p>Check the link or choose a lab from the library.</p>
    </>
  )
}
export function Workspace() {
  const { id, mode } = useParams()
  const lab = catalogue.find((entry) => entry.id === id)
  if (!lab || !(mode === 'explore' || mode === 'experiment')) return <UnknownRoute />
  const featured = id === 'SIM-PH-03'
  return (
    <>
      <Back />
      <div className="workspace-head">
        <div>
          <Curriculum pairs={lab.pairs} />
          <h1>{lab.title}</h1>
        </div>
        {featured && (
          <nav aria-label="Learning mode">
            {['Explore', 'Experiment'].map((name) => (
              <NavLink key={name} to={'/lab/' + id + '/' + name.toLowerCase()}>
                {name}
              </NavLink>
            ))}
          </nav>
        )}
      </div>
      {featured ? (
        <FreeFallPreview guided={mode === 'experiment'} />
      ) : (
        <section className="panel summary">
          <div className="eyebrow">{lab.topic}</div>
          <h2>Learning objective</h2>
          <p>{lab.objective}</p>
          <p>This simulation is in development.</p>
          <Link className="primary" to="/lab/SIM-PH-03/explore">
            Preview Free Fall <ArrowRight size={17} />
          </Link>
        </section>
      )}
    </>
  )
}

function FreeFallPreview({ guided }: { guided: boolean }) {
  return (
    <>
      <p className="notice">
        Workspace preview · The scene and readings are examples. Live controls and recording are not
        available yet.
      </p>
      <div className="workspace">
        <figure className="panel">
          <img src="./valley.svg" alt="A ball suspended beside the drop tower before release." />
          <figcaption>At release · 19.6 m above ground · Starting from rest</figcaption>
        </figure>
        <section className="panel settings">
          {guided ? (
            <>
              <div className="eyebrow">Guided investigation</div>
              <h2>Compare two drops</h2>
              <p>Predict the fall time when the height increases fourfold.</p>
              <ol>
                <li>Release the ball from 4.9 m.</li>
                <li>Repeat from 19.6 m.</li>
                <li>Compare the two fall times.</li>
              </ol>
            </>
          ) : (
            <>
              <div className="eyebrow">Explore</div>
              <h2>Initial conditions</h2>
              <dl>
                <div>
                  <dt>Release height</dt>
                  <dd>19.6 m</dd>
                </div>
                <div>
                  <dt>Initial velocity</dt>
                  <dd>0 m/s</dd>
                </div>
                <div>
                  <dt>Gravity</dt>
                  <dd>9.8 m/s²</dd>
                </div>
              </dl>
              <p>Gravity acts downward. This model ignores air resistance.</p>
            </>
          )}
        </section>
      </div>
      <section className="panel readings">
        <h2>Example observations</h2>
        <table>
          <thead>
            <tr>
              <th>Height</th>
              <th>Fall time</th>
              <th>Impact speed</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>4.9 m</td>
              <td>1 s</td>
              <td>9.8 m/s</td>
            </tr>
            <tr>
              <td>19.6 m</td>
              <td>2 s</td>
              <td>19.6 m/s</td>
            </tr>
          </tbody>
        </table>
      </section>
    </>
  )
}
