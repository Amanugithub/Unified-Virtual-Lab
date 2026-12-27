import { TrialSet } from '../TrialSet'
import { fmt } from '../../framework/contracts'
import { HydraulicPress } from './HydraulicPress'
import { whole } from '../math'
import { press } from './mechanics'
import { field, investigation, Actions } from './shared'
export default investigation({
  activity: 'ACT-26',
  source: 'Physics 12 §3.2 · Activities 3.3–3.4 and Example 3.8',
  notes:
    'Incompressible liquid. Ignore friction, piston weights and height differences in hydrostatic pressure. Piston widths scale with diameter. Both strokes share one distance scale which adjusts to the area ratio.',
  fields: [
    field('force', 'Input force (N)', 100, 0, 500, 0.1),
    whole('a', 'Input area (cm²)', 10, 5, 2000),
    whole('b', 'Output area (cm²)', 10, 5, 2000),
    field('stroke', 'Input stroke (cm)', 4, 0, 1000, 0.1),
  ],
  cases: [
    ['Equal pistons', {}, 'Record the output force and travel.'],
    ['Wide output', { b: 40 }, 'Record both readings. Reverse the pistons to test your rule.'],
  ],
  metric: 'Output force (N)',
  predict: 'Can a larger piston multiply both force and distance?',
  conclude: 'Use the two strokes to show why the output work equals the input work.',
  view(p) {
    const r = press(p)
    return {
      challenge: {
        goal: 'Triple the force with a nonzero stroke and load.',
        hint: 'The ratio of areas sets the force multiplier.',
        why: 'The output moves one third as far.',
        met: p.force > 0 && p.stroke > 0 && r.gain === 3,
      },
      scene: (
        <div className="math-view">
          <HydraulicPress key={p.a + '-' + p.b} inputs={p} />
          <Actions
            items={[
              ['Reverse pistons', { a: p.b, b: p.a }],
              ['10 cm stroke', { stroke: 10 }],
              ['Car lift · Example 3.8', { a: 20, b: 2000, force: 176.4, stroke: 1000 }],
              ['Return', { stroke: 0 }],
            ]}
          />
          <details>
            <summary>Lift a 1,800 kg car</summary>
            <p>
              Example 3.8 uses a 20 cm² input and a 2,000 cm² output. At 9.8 m/s² the combined load
              is 17,640 N. How far must the small piston travel to lift the car by 10 cm?
            </p>
            <p>
              With these areas, balance requires {fmt(17640 / r.gain)} N and the required stroke is{' '}
              {fmt(10 * r.gain)} cm. The diagram rescales for long travel.
            </p>
          </details>
          <TrialSet
            title="Compare equal input work"
            question="Keep the force, stroke and input area. How does changing output area trade travel for force?"
            trials={[5, 10, 20, 40].map((b) => [b + ' cm² output', { b }])}
            read={(values) => {
              const s = press({ ...p, ...values })
              return fmt(s.output) + ' N × ' + fmt(s.distance) + ' cm · ' + fmt(s.work) + ' J'
            }}
          />
        </div>
      ),
      readings: {
        'Output force (N)': fmt(r.output),
        'Output travel (cm)': fmt(r.distance),
        'Pressure (kPa)': fmt(r.pressure),
        'Work (J)': fmt(r.work),
        'Force multiplier': fmt(r.gain),
      },
    }
  },
})
