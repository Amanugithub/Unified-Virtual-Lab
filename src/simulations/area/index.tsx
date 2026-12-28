import { TrialSet } from '../TrialSet'
import { Handle } from '../../framework/Handle'
import { texNumber, Formula } from '../../framework/Math'
import { Plane } from '../../framework/Plane'
import { fmt, type Definition } from '../../framework/contracts'
import { choice, fixed, target, whole } from '../math'
import { curves, rules, integrate } from './model'

const above = { curve: 0, a: 0, b: 2, count: 4, rule: 0 }
const below = { ...above, curve: 1 }

export default {
  id: 'SIM-M12-15',
  activity: 'ACT-16',
  version: '1',
  source: 'Mathematics 12 §2.3 · Activities 2.18 and 2.20, Example 2',
  notes:
    'Signed accumulation follows the direction from a to b. Geometric area adds the magnitudes of regions split at roots. Exact values use polynomial antiderivatives. Rectangles are equally wide. Left and right refer to positions on the x-axis even when the bounds are reversed.',
  fields: [
    choice('curve', 'Function', curves),
    { key: 'a', label: 'Start a', min: -2, max: 2, step: 0.1, initial: 0 },
    { key: 'b', label: 'End b', min: -2, max: 2, step: 0.1, initial: 2 },
    whole('count', 'Rectangles', 4, 1, 64),
    choice('rule', 'Sample point', rules),
  ],
  presets: [
    fixed('Above axis', above),
    fixed('Below axis', below),
    fixed('Crossing zero', { ...above, a: -2, curve: 2, count: 8 }),
    { label: 'Reverse bounds', apply: (p) => ({ ...p, a: p.b, b: p.a }) },
  ],
  view(p) {
    const { boxes, f, sum, area, integral, error, width, cuts } = integrate(p)
    const bottom = p.curve === 0 ? 0 : p.curve === 1 ? -4 : -1
    return {
      challenge: {
        goal: 'Make a negative integral with positive geometric area.',
        hint: 'Move the end before the start on a positive curve, or try a negative curve.',
        why: 'The signed result tracks orientation and sign. Area counts magnitudes.',
        met: integral < 0 && area > 0,
      },
      scene: (
        <div className="math-view">
          <div className="settings-head">
            <strong>
              <Formula tex={'f(x)=' + ['x^2', '-x^2', 'x^2-1'][p.curve]} />
            </strong>
            <span>
              <Formula tex={texNumber(fmt(p.a)) + '\\to ' + texNumber(fmt(p.b))} />
            </span>
          </div>
          <Plane
            label={
              rules[p.rule] +
              ' rectangles from ' +
              p.a +
              ' to ' +
              p.b +
              '. Signed sum ' +
              fmt(sum) +
              '. Exact integral ' +
              fmt(integral) +
              '. Area ' +
              fmt(area) +
              ' square units.'
            }
            keys={[
              ['Curve', '#10564c'],
              ['Above zero', '#48aa96'],
              ['Below zero', '#d58051'],
              ['Rectangles', '#6850a4'],
            ]}
            xRange={[-2.18, 2.18]}
            yRange={[bottom - 0.42, bottom + 4.6]}
            xLabel="x"
            yLabel="f(x)"
            vertical={false}
            animation="Build sum"
            steps={88}
            inspect={(x) => {
              const i = width ? Math.min(boxes.length - 1, Math.floor((x - cuts[0]) / width)) : -1
              return (
                'x = ' +
                fmt(x) +
                ' · f(x) = ' +
                fmt(f(x)) +
                (i >= 0 && x <= cuts[cuts.length - 1]
                  ? ' · Rectangle ' + (i + 1) + ' height ' + fmt(boxes[i].height)
                  : '')
              )
            }}
          >
            {({ x, y, bottom: low, top }, t) => {
              // A quadratic Bézier represents each parabola segment exactly.
              function arc(l: number, r: number) {
                const mid = (l + r) / 2
                return (
                  'Q' +
                  x(mid) +
                  ' ' +
                  y(2 * f(mid) - (f(l) + f(r)) / 2) +
                  ' ' +
                  x(r) +
                  ' ' +
                  y(f(r))
                )
              }
              return (
                <>
                  {cuts.slice(1).map((r, i) => {
                    const l = cuts[i]
                    return (
                      <path
                        key={i}
                        d={'M' + x(l) + ' ' + y(0) + 'V' + y(f(l)) + arc(l, r) + 'V' + y(0) + 'Z'}
                        fill={
                          f((l + r) / 2) < 0
                            ? 'var(--night-orange-wash, #efbea2)'
                            : 'var(--night-mint-wash, #a0ddd1)'
                        }
                      />
                    )
                  })}
                  {boxes.map(({ left, height, x: u }, i) => (
                    <g
                      key={i}
                      opacity={Math.max(
                        0,
                        Math.min(1, t * boxes.length - (p.a <= p.b ? i : boxes.length - 1 - i)),
                      )}
                    >
                      <rect
                        x={x(left)}
                        y={Math.min(y(0), y(height))}
                        width={x(width) - x(0)}
                        height={Math.abs(y(height) - y(0))}
                        fill="#6b56bd"
                        fillOpacity=".09"
                        stroke="#6850a4"
                      />
                      <circle
                        className="sample-point"
                        cx={x(u)}
                        cy={y(height)}
                        r={boxes.length > 32 ? 2 : 3.5}
                        fill="#57449c"
                      />
                    </g>
                  ))}
                  <path
                    d={'M' + x(-2) + ' ' + y(0) + 'H' + x(2)}
                    stroke="#35534e"
                    strokeWidth="1.6"
                  />
                  <path
                    d={'M' + x(-2) + ' ' + y(f(-2)) + arc(-2, 2)}
                    fill="none"
                    stroke="#10564c"
                    strokeWidth="2.8"
                  />
                  {[p.a, p.b].map((v, i) => (
                    <g key={i}>
                      <path
                        d={'M' + x(v) + ' ' + y(top) + 'V' + y(low)}
                        stroke="#35534e"
                        strokeDasharray="4 4"
                      />
                      <foreignObject x={x(v) - 18} y={y(top) + 2} width="36" height="26">
                        <div style={{ textAlign: 'center' }}>
                          {Math.abs(p.b - p.a) < 0.23 ? (
                            i ? null : (
                              <Formula tex="a,b" />
                            )
                          ) : (
                            <Formula tex={i ? 'b' : 'a'} />
                          )}
                        </div>
                      </foreignObject>
                    </g>
                  ))}
                  <Handle
                    x={x(p.a)}
                    y={y(low) - 16}
                    label="Start"
                    move={(u) => ({ a: (u - x(0)) / (x(1) - x(0)) })}
                    color="#6150b7"
                  />
                  <Handle
                    x={x(p.b)}
                    y={y(top) + 34}
                    label="End"
                    move={(u) => ({ b: (u - x(0)) / (x(1) - x(0)) })}
                  />
                </>
              )
            }}
          </Plane>
          <small>Drag the purple start and orange end past each other to reverse direction.</small>
          <strong>
            {rules[p.rule]} sum · {fmt(sum)}
          </strong>
          <p>
            {p.a === p.b
              ? 'The interval has zero width.'
              : p.a > p.b
                ? 'Moving right to left reverses the sign of the sum and integral.'
                : 'Purple dots mark the sampled heights. Shading follows the exact curve.'}
          </p>
          <p>
            Each rectangle has width {fmt(width)}. The absolute error is {fmt(error)}.
          </p>
          <TrialSet
            title="Compare sampling rules"
            question="Keep the number of rectangles fixed. Which rule minimizes the absolute error on this interval?"
            trials={rules.map((name, rule) => [name + ' estimate', { rule }])}
            read={(values) => {
              const r = integrate({ ...p, ...values })
              return fmt(r.sum) + ' · error ' + fmt(Math.abs(r.error))
            }}
          />
        </div>
      ),
      readings: {
        'Signed integral': fmt(integral),
        'Area (square units)': fmt(area),
        'Rectangle sum': fmt(sum),
        'Absolute error': fmt(error),
      },
    }
  },
  guide: {
    title: 'Does area have a sign?',
    predict: 'What changes when you reflect a curve across the x-axis?',
    steps: [
      'Select Above axis. Record the integral and area from 0 to 2.',
      'Select Below axis and record the same readings. Compare the signs.',
      'Reverse the bounds. Then try Crossing zero and increase the rectangle count. Compare the sum with the integral.',
    ],
    conclude: 'Why can an integral be negative even though the geometric area is positive?',
    targets: [
      target('Above axis', { curve: 0, a: 0, b: 2 }, 'Signed integral'),
      target('Below axis', { curve: 1, a: 0, b: 2 }, 'Signed integral'),
    ],
  },
} satisfies Definition
