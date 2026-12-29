import * as K from '../workshop/instruments'
import { nuclear } from './models'
export default K.investigation({
  activity: 'ACT-112',
  source: 'Physics 11 §7.4 · Activity 7.9, pp. 316–322',
  notes:
    'Schematic proton and neutron capture and its reverse. Red is a proton and blue is a neutron. The rounded mass difference is 0.002388 u. Q is the rest-energy change available to products, shared with recoil. Photon energy thresholds and reaction probabilities are outside this model. Playback shows one representative event.',
  fields: [
    K.choice('reverse', 'Direction', ['Capture', 'Breakup']),
    K.whole('events', 'Event count', 2, 1, 20),
    K.whole('stage', 'Animation position (%)', 0, 0, 100),
    K.choice('answer', 'Product prediction', [
      'Choose products',
      'Deuteron and photon',
      'Proton and neutron',
      'Two neutrons',
    ]),
  ],
  cases: [
    ['Capture energy', {}, 'Record the sign of the energy balance.'],
    ['Reverse reaction', { reverse: 1 }, 'Keep the event count fixed.'],
  ],
  metric: 'Total Q (MeV)',
  predict: 'Does reversing the reaction change the magnitude of the mass difference?',
  conclude:
    'Where does energy go when the proton and neutron bind? Why must the reverse process receive energy?',
  view(p) {
    const r = nuclear(p),
      t = (p.reverse ? 100 - p.stage : p.stage) / 100
    const gap = 18 + 110 * Math.max(0, 1 - 2 * t),
      wave = 220 + 152 * Math.max(0, 2 * t - 1)
    return {
      readings: {
        'Total Q (MeV)': K.fmt(r.total),
        'Q per event (MeV)': K.fmt(r.q),
        'Mass difference (u)': K.fmt(r.delta),
        'Energy balance (J)': K.fmt(r.joules),
        Nucleons: '2 → 2',
        'Charge (e)': '1 → 1',
        'Product check': !p.answer ? 'Choose products' : r.correct ? 'Balanced' : 'Try again',
      },
      challenge: K.task(
        'Predict the products of breakup and play the reverse reaction to the end.',
        'A photon supplies energy to free both nucleons. Preserve charge and nucleon number.',
        'A deuteron contains one proton and one neutron. Splitting it requires energy.',
        !!p.reverse && r.correct && p.stage === 100,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Play name="reaction" param="stage" value={p.stage} end={100} step={1} duration={5} />
          <K.Scene
            label="A proton and a neutron combine or separate as a photon leaves or arrives"
            height={258}
          >
            <rect x="5" y="5" width="430" height="193" rx="18" fill="#162c48" />
            <text className="light" textAnchor="middle" x="220" y="34">
              {p.reverse ? 'Breakup · energy in' : 'Capture · energy out'}
            </text>
            {t >= 0.5 && (
              <>
                <ellipse cx="220" cy="102" rx="52" ry="37" fill="#99f3de" opacity=".22" />
                <path
                  d="M-22 0q5 -18 11 0t11 0t11 0t11 0"
                  stroke="#ffd37d"
                  fill="none"
                  strokeWidth="3"
                  transform={'translate(' + wave + ' 65)'}
                />
              </>
            )}
            <K.Ball at={[220 - gap, 102, 0]} r={19} color="#d45949" label="p" />
            <K.Ball at={[220 + gap, 102, 0]} r={19} color="#497cd4" label="n" />
            <text className="light" textAnchor="middle" x="220" y="175">
              {t >= 0.5 ? 'Deuteron and photon' : 'Proton and neutron'}
            </text>
            <K.Rail name="events" label="Events" value={p.events} min={1} max={20} y={228} />
          </K.Scene>
          <div className="bench-eq">
            <K.Formula
              tex={
                p.reverse
                  ? '{}^{2}_{1}\\mathrm H+\\gamma \\to p+n'
                  : 'p+n \\to {}^{2}_{1}\\mathrm H+\\gamma'
              }
            />
          </div>
          <K.Actions
            items={[
              ['Reverse reaction direction', { reverse: 1 - p.reverse, stage: 0, answer: 0 }],
              ['Show products', { stage: 100 }],
            ]}
          />
          <K.Note>
            Predict the products.{' '}
            {p.answer === 3
              ? 'Two neutrons conserve nucleon number but lose one positive charge.'
              : !p.answer
                ? 'Count charge and nucleons, then follow the yellow photon.'
                : r.correct
                  ? 'Correct. Photon energy changes the binding of the two nucleons.'
                  : 'Those are the starting particles. Follow the direction of the arrow.'}
          </K.Note>
          <K.Actions
            items={[
              ['Bound pair + photon', { answer: 1 }],
              ['Free proton + neutron', { answer: 2 }],
              ['Neutron pair', { answer: 3 }],
            ]}
          />
          <K.Trend
            title="Total Q (MeV)"
            axis="Event count"
            min={1}
            max={20}
            discrete
            value={p.events}
            set={['Set event count', 'events']}
            curves={[
              ['Selected direction', (x) => x * r.q],
              ['Opposite direction', (x) => -x * r.q],
            ]}
          />
        </div>
      ),
    }
  },
})
