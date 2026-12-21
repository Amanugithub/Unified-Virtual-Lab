import {
  investigation,
  choice,
  whole,
  field,
  Actions,
  Scene,
  Handle,
  Chart,
  Formula,
  fmt,
  task,
} from './tools'
import { optimum } from './maths'
export default investigation({
  activity: 'ACT-43',
  source: 'Mathematics 12 §2.2 · Figure 2.15 and geometric extensions',
  notes:
    'Rectangle of fixed perimeter, open box from a square sheet with equal corner cuts, or the continuous revenue curve on [0,12]. The size input is restricted to the feasible interval in calculations. The resource input does not affect revenue.',
  fields: [
    { ...field('size', 'Trial x', 10, 0, 60, 0.01), sceneStep: 1e-10 },
    whole('resource', 'Perimeter or sheet side (cm)', 80, 12, 120),
    choice('problem', 'Problem', ['Rectangle', 'Open box', 'Revenue']),
  ],
  cases: [
    ['Square enclosure', { size: 20 }, 'Check the slope at a square with perimeter 80 cm.'],
    ['Open box', { problem: 1, resource: 60 }, 'Compare the slope at a 10 cm cut.'],
  ],
  metric: 'Derivative',
  predict: 'Does every horizontal tangent give the largest possible value?',
  conclude: 'Compare endpoint values, derivative signs and curvature at the stationary point.',
  view(p) {
    const limit = optimum(p),
      x = Math.abs(p.size - limit.at) < 1e-8 ? limit.at : Math.min(p.size, limit.max),
      r = optimum(p, x),
      best = optimum(p, r.at).value,
      u = x / r.max
    return {
      challenge: task(
        'Maximize a rectangle with perimeter 40 cm.',
        'Set 40 cm and use equal sides.',
        'Both sides measure 10 cm.',
        p.problem === 0 && p.resource === 40 && x === 10,
      ),
      scene: (
        <div className="math-view">
          <strong>{['Fixed perimeter', 'Cut and fold', 'Revenue model'][p.problem]}</strong>
          <Formula
            tex={['A=x(' + r.max + '-x)', 'V=x(' + p.resource + '-2x)^2', 'R=6x-0.5x^2'][p.problem]}
          />
          <Scene label="Editable design and feasible interval" height={260}>
            {p.problem === 0 ? (
              <rect
                x={220 - 96 * u}
                y={108 - 96 * (1 - u)}
                width={192 * u}
                height={192 * (1 - u)}
                fill="#9ed6c8"
                stroke="#137063"
                strokeWidth="3"
              />
            ) : p.problem === 1 ? (
              <g transform="translate(130 15)">
                <rect width="180" height="180" fill="#f3c4a1" />
                <path
                  d={
                    'M0 ' +
                    90 * u +
                    'H180V' +
                    (180 - 90 * u) +
                    'H0Z M' +
                    90 * u +
                    ' 0V180H' +
                    (180 - 90 * u) +
                    'V0Z'
                  }
                  fill="#68b9a6"
                />
                <rect
                  x={90 * u}
                  y={90 * u}
                  width={180 * (1 - u)}
                  height={180 * (1 - u)}
                  stroke="#174444"
                  strokeDasharray="5 4"
                  fill="#deefec"
                />
              </g>
            ) : (
              <g>
                {Array.from({ length: 13 }, (_, i) => (
                  <rect
                    key={i}
                    x={37 + i * 29}
                    y={190 - 9 * optimum(p, i).value}
                    width="20"
                    height={9 * optimum(p, i).value}
                    rx="4"
                    fill={Math.round(x) === i ? '#cb5424' : '#2b8b78'}
                  />
                ))}
              </g>
            )}
            <path d="M40 229H400" stroke="#224d45" strokeWidth="4" />
            <Handle
              label="Design"
              x={40 + u * 360}
              y={229}
              move={(a) => ({ size: (r.max * (a - 40)) / 360 })}
            />
          </Scene>
          <p>
            Drag the handle from 0 to {r.max}.{' '}
            {p.size > x ? 'The design stops at the feasible boundary. ' : ''}
            {
              [
                'Sides ' + fmt(x) + ' and ' + fmt(r.max - x) + ' cm',
                'Base side ' + fmt(p.resource - 2 * x) + ' cm · height ' + fmt(x) + ' cm',
                'Price per unit ' + fmt(6 - 0.5 * x) + ' birr',
              ][p.problem]
            }
          </p>
          <Actions
            items={[
              ['Left endpoint', { size: 0 }],
              ['Stationary point', { size: r.at }],
              ['Right endpoint', { size: r.max }],
              ['Book revenue', { problem: 2, size: 6 }],
            ]}
          />
          <Chart
            title={r.name}
            xLabel="Trial x"
            x={[0, r.max]}
            y={[0, best * 1.15]}
            lines={[
              {
                name: 'Objective',
                points: Array.from({ length: 121 }, (_, i) => [
                  (i * r.max) / 120,
                  optimum(p, (i * r.max) / 120).value,
                ]),
              },
              {
                name: 'Tangent',
                color: '#ab5226',
                dash: '6 4',
                points: [
                  [0, r.value - r.derivative * x],
                  [r.max, r.value + r.derivative * (r.max - x)],
                ],
              },
            ]}
            marker={[x, r.value]}
            apply={['Test design', (size) => ({ size })]}
          />
          <details className="lab-task">
            <summary>Check the maximum</summary>
            <Formula
              tex={
                [
                  "A'=" + r.max + '-2x',
                  "V'=(" + p.resource + '-2x)(' + p.resource + '-6x)',
                  "R'=6-x",
                ][p.problem]
              }
            />
            <p>
              The derivative changes from positive to negative at {fmt(r.at)}. Both endpoints give
              zero. The maximum is {fmt(best)}.
            </p>
          </details>
        </div>
      ),
      readings: {
        [r.name]: fmt(r.value),
        Derivative: fmt(r.derivative),
        'Second derivative': fmt(r.second),
        'Feasible x': fmt(x),
        'Gap to maximum': fmt(Math.max(0, best - r.value)),
      },
    }
  },
})
