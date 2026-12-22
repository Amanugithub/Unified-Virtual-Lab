import {
  investigation,
  Scene,
  Actions,
  whole,
  field,
  choice,
  Chart,
  Play,
  Handle,
  task,
  fmt,
} from './tools'
import { induction } from './physics'
export default investigation({
  activity: 'ACT-32',
  source: 'Physics 12 §§4.4–4.6 · Faraday and Lenz',
  notes:
    'A moving bar magnet produces an illustrative Gaussian flux profile of width 4 cm. Positive travel is to the right. EMF follows the signed derivative of flux linkage. Resistive load only. Playback advances in 0.2 second steps at about four times real speed.',
  fields: [
    { ...field('position', 'Magnet centre (cm)', -4, -12, 12, 0.1), sceneStep: 1e-9 },
    whole('turns', 'Coil turns', 100, 10, 300),
    field('speed', 'Signed speed (cm/s)', 4, -10, 10, 0.5),
    field('flux', 'Peak flux (mWb)', 2, 1, 6, 0.1),
    field('resistance', 'Load (Ω)', 5, 1, 20, 0.5),
    choice('flip', 'Polarity', ['North leading right', 'South leading right']),
    choice('open', 'Circuit', ['Closed', 'Open']),
  ],
  cases: [
    ['Slow pass', {}, 'Read the emf 4 cm before the centre.'],
    ['Fast pass', { speed: 8 }, 'Compare the emf at the same position.'],
  ],
  metric: 'EMF (V)',
  predict: 'At the centre, is induced emf greatest or zero?',
  conclude: 'Explain how reversing the magnet or reversing travel changes the current.',
  view(p) {
    const r = induction(p),
      x = 220 + 12 * p.position
    const peak = Math.max(0.01, Math.abs(induction(p, 4).emf) * 1.2)
    return {
      challenge: task(
        'Induce a voltage with 200 turns.',
        'Set the turns, then move away from the centre with nonzero speed.',
        'Each turn contributes to the change in flux linkage.',
        p.turns === 200 && Math.abs(r.emf) > 1e-6,
      ),
      scene: (
        <div className="math-view">
          <strong>Move the magnet through the winding</strong>
          <Scene label="Bar magnet, winding and centre-zero current meter" height={190}>
            <path
              d={
                p.open
                  ? 'M155 130H32V23H180 M260 23H304L336 6 M346 23H408V130H285'
                  : 'M155 130H32V23H180 M260 23H408V130H285'
              }
              stroke="#5c8585"
              fill="none"
              strokeWidth="3"
            />
            <path d="M183 44a37 37 0 0 1 74 0" stroke="#214f57" strokeWidth="2" fill="none" />
            <path
              d="M220 44V14"
              transform={'rotate(' + (70 * r.current * p.resistance) / peak + ' 220 44)'}
              stroke="#cf5528"
              strokeWidth="4"
            />
            <text x="220" y="65" textAnchor="middle">
              {fmt(r.current * 1000)} mA
            </text>
            <g transform={'translate(' + x + ' 100)'}>
              <rect x="-48" width="96" height="36" rx="6" fill={p.flip ? '#c34836' : '#315a93'} />
              <rect width="48" height="36" fill={p.flip ? '#315a93' : '#c34836'} />
              <text className="light" x="-32" y="23">
                {p.flip ? 'N' : 'S'}
              </text>
              <text className="light" x="20" y="23">
                {p.flip ? 'S' : 'N'}
              </text>
            </g>
            {Array.from({ length: Math.round(p.turns / 25) + 3 }, (_, i) => (
              <ellipse
                key={i}
                cx={155 + (i * 130) / (Math.round(p.turns / 25) + 2)}
                cy={118}
                rx={10}
                ry={42}
                fill="none"
                stroke="#a66328"
                strokeWidth="3"
                opacity=".78"
              />
            ))}
            <Handle label="Magnet" x={x} y={118} move={(x) => ({ position: (x - 220) / 12 })} />
          </Scene>
          <Play
            key={p.speed}
            name="pass"
            param="position"
            value={p.position}
            start={-12}
            end={12}
            step={p.speed * 0.2}
          />
          <Actions
            items={[
              ['Centre magnet', { position: 0 }],
              ['Flip magnet', { flip: 1 - p.flip }],
              ['Reverse travel', { speed: -p.speed }],
              [p.open ? 'Connect load' : 'Break circuit', { open: 1 - p.open }],
            ]}
          />
          <p>
            Dragging samples the chosen speed at each position. Peak flux occurs at the centre.
            Watch the voltage change sign.
          </p>
          <Chart
            title="EMF (V)"
            xLabel="Position (cm)"
            x={[-12, 12]}
            y={[-peak, peak]}
            marker={[p.position, r.emf]}
            lines={[
              {
                name: 'Induced voltage',
                points: Array.from({ length: 121 }, (_, i) => [
                  i / 5 - 12,
                  induction(p, i / 5 - 12).emf,
                ]),
              },
            ]}
            apply={['Move magnet', (position) => ({ position })]}
          />
        </div>
      ),
      readings: {
        Turns: String(p.turns),
        'Flux (mWb)': fmt(r.flux * 1000),
        'EMF (V)': fmt(r.emf),
        'Current (mA)': fmt(1000 * r.current),
      },
    }
  },
})
