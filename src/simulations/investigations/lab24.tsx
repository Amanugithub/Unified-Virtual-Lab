import { Chart } from '../../framework/Chart'
import { Handle } from '../../framework/Handle'
import { fmt } from '../../framework/contracts'
import { choice } from '../math'
import { friction } from './mechanics'
import { green, violet, field, investigation, Actions } from './shared'
export default investigation({
  activity: 'ACT-24',
  source: 'Physics 11 §§4.1–4.2',
  notes:
    'Horizontal surface at 9.8 m/s². Static friction matches the applied force up to and including its limit. Kinetic friction is a chosen fraction of that limit. Sliding gives the instantaneous acceleration while moving right. Negative acceleration means slowing down.',
  fields: [
    { ...field('push', 'Push (N)', 24.5, 0, 100, 0.1), sceneStep: 1e-9 },
    field('mass', 'Mass (kg)', 5, 1, 10, 0.1),
    field('mu', 'Static coefficient', 0.5, 0, 1, 0.01),
    { ...field('ratio', 'Kinetic to static ratio', 0.8, 0, 1, 0.01), sceneStep: 1e-10 },
    choice('sliding', 'Initial state', ['At rest', 'Sliding right']),
  ],
  cases: [
    ['At threshold', {}, 'Record the largest push that still holds the block.'],
    [
      'Push harder',
      { push: 25 },
      'Record the acceleration. Switch to sliding and reduce the push.',
    ],
  ],
  metric: 'Acceleration (m/s²)',
  predict: 'Does a small push always start the block moving?',
  conclude: 'Why can the same push produce different accelerations at rest and during sliding?',
  view(p) {
    const { limit, moving, opposing, acceleration } = friction(p)
    const kinetic = limit * p.ratio
    return {
      challenge: {
        goal: 'Make the moving block slow down.',
        hint: 'Start sliding and make the push smaller than kinetic friction.',
        why: 'Net force points against the velocity.',
        met: acceleration < 0,
      },
      scene: (
        <div className="math-view">
          <strong>{moving ? 'Kinetic friction' : 'Static friction'} · drag the push tip</strong>
          <svg
            className="plane"
            viewBox="0 0 440 242"
            role="img"
            aria-label="Applied force points right and friction points left"
          >
            <rect width="440" height="242" rx="18" fill="#eef7f3" />
            <path d="M15 155H425" stroke="#516968" strokeWidth="6" />
            <rect x="164" y="70" width="112" height="82" rx="10" fill="#e9bc78" stroke="#aa6e30" />
            <g textAnchor="middle">
              <text x="220" y="117">
                {fmt(p.mass)} kg
              </text>
              <text x="350" y="57">
                Push {fmt(p.push)} N
              </text>
              <text x="85" y="93">
                Friction {fmt(opposing)} N
              </text>
            </g>
            <path d={'M276 85h' + p.push * 1.42} stroke={green} strokeWidth="6" />
            <Handle
              x={276 + p.push * 1.42}
              y={85}
              label="Push"
              color={green}
              move={(x) => ({ push: (x - 276) / 1.42 })}
            />
            {opposing > 0 && (
              <path
                d={'M164 132h' + -opposing * 1.42 + 'm7 -6l-7 6 7 6'}
                fill="none"
                stroke={violet}
                strokeWidth="4"
              />
            )}
            <text x="24" y="193">
              Static limit · {fmt(limit)} N
            </text>
            <path d="M25 215H415" stroke="#ccdfd7" strokeWidth="10" />
            <path d={'M25 215h' + 3.9 * p.push} stroke={green} strokeWidth="10" />
            <path d={'M' + (25 + 3.9 * limit) + ' 202v26'} stroke="#9b462e" strokeWidth="3" />
          </svg>
          <Actions
            items={[
              [p.sliding ? 'Start at rest' : 'Start sliding', { sliding: 1 - p.sliding }],
              ['Remove push', { push: 0 }],
              ['At static limit', { push: limit, sliding: 0 }],
              ['Balance sliding friction', { push: kinetic, sliding: 1 }],
              ['Wood on wood', { mu: 0.42, ratio: 0.3 / 0.42 }],
              ['Steel on steel', { mu: 0.74, ratio: 0.57 / 0.74 }],
              ['Dry asphalt · rubber', { mu: 0.85, ratio: 0.67 / 0.85 }],
            ]}
          />
          <p>
            Compare the force needed to start moving with the push needed to keep sliding. The dot
            shows your current state.
          </p>
          <Chart
            title="Friction (N)"
            xLabel="Applied force (N)"
            x={[0, 100]}
            y={[0, Math.max(5, limit * 1.15)]}
            lines={[
              {
                name: 'At rest up to the limit',
                points: [
                  [0, 0],
                  [limit, limit],
                ],
                dots: true,
              },
              {
                name: 'Sliding',
                points: [
                  [0, kinetic],
                  [100, kinetic],
                ],
                color: violet,
                dash: '6 4',
              },
            ]}
            marker={[p.push, opposing]}
            marks={[limit]}
            apply={['Set push', (push) => ({ push })]}
          />
        </div>
      ),
      readings: {
        'Static limit (N)': fmt(limit),
        'Friction (N)': fmt(opposing),
        'Normal force (N)': fmt(p.mass * 9.8),
        'Kinetic coefficient': fmt(p.mu * p.ratio),
        'Acceleration (m/s²)': fmt(acceleration),
        Regime: moving ? 'Kinetic' : 'Static',
      },
    }
  },
})
