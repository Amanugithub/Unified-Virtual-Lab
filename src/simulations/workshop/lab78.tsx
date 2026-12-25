import * as K from './bench'
import * as M from './physics'
export default K.investigation({
  activity: 'ACT-78',
  source: 'Physics 12 §4.3',
  notes:
    'Ideal closed magnetic circuit with a single fixed air gap. Uniform flux, constant relative permeability and no saturation or fringing. Lift indicates initial attraction only.',
  fields: [
    K.field('radius', 'Wire probe radius (cm)', 4, 1, 10, 0.1),
    K.field('current', 'Current (A)', 1, -2, 2, 0.01),
    K.whole('turns', 'Turns', 200, 50, 400),
    K.choice('core', 'Core', ['Air', 'Composite', 'Iron model']),
    K.whole('length', 'Core path (cm)', 20, 10, 40),
    K.field('gap', 'Air gap (mm)', 3, 1, 10, 0.1),
    K.whole('area', 'Pole area (cm²)', 4, 1, 10),
    K.whole('load', 'Mass (g)', 100, 10, 1000),
  ],
  cases: [
    ['Air coil', {}, 'Record the pull and check the load.'],
    ['Iron core', { core: 2 }, 'Test the same load with a more permeable core.'],
  ],
  metric: 'Pull (N)',
  predict: 'How does inserting the iron model change the pull?',
  conclude: 'Why does increasing the air gap weaken the lift?',
  view(p) {
    const r = M.coil(p),
      n = Math.round(p.turns / 10),
      y = 132 + p.gap * 5
    return {
      readings: {
        'Wire field (µT)': K.fmt(M.wire(p.current, p.radius)),
        Turns: K.fmt(p.turns),
        'Pull (N)': K.fmt(r.force),
        'Field (mT)': K.fmt(1000 * r.B),
        'Capacity (g)': K.fmt(r.capacity),
        Plate: r.lifts ? 'Lift possible' : 'Stays down',
      },
      challenge: K.task(
        'Lift at least 100 g with reversed current.',
        'Try an iron core, small gap and negative current.',
        'Both pole orientations attract the plate.',
        p.current < 0 && r.lifts && p.load >= 100,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Scene label="Coil and load across a variable gap" height={248}>
            <path
              d={'M246 ' + (y + 11) + 'H140V28H300V128'}
              stroke={['#b6d7de', '#718fa2', '#354967'][p.core]}
              strokeWidth="28"
              fill="none"
              strokeLinejoin="round"
            />
            {K.range(n).map((i) => (
              <path
                key={i}
                d={'M112 ' + (44 + (i * 68) / n) + 'q28 13 56 0'}
                stroke="#c65a27"
                fill="none"
                strokeWidth={Math.min(5, 55 / n)}
              />
            ))}
            <text x="50" y="74">
              {p.turns}
            </text>
            <text x="294" y="99">
              {p.current === 0 ? '–' : p.current > 0 ? 'N' : 'S'}
            </text>
            <rect x="246" y={y} width="108" height="23" rx="5" fill="#314954" />
            <text x="300" y={y + 17} textAnchor="middle" className="light">
              {p.load} g
            </text>
            <K.Arrow
              x={320}
              y={y}
              u={320}
              v={y - Math.min(60, (35 * r.force) / (p.load * 0.00981))}
            />
            <K.Handle label="Plate gap" x={354} y={y} move={(_, v) => ({ gap: (v - 132) / 5 })} />
            <K.Rail label="Turns" name="turns" value={p.turns} min={50} max={400} y={221} />
          </K.Scene>
          <p>
            Drag the plate to set the gap. Each drawn loop represents about ten turns. Green shows
            attraction, capped for display.
          </p>
          <p className="bench-note">
            {r.lifts
              ? 'The plate can rise. Close the gap to see the force increase.'
              : 'Increase the current magnitude or reduce the gap to lift the plate.'}{' '}
            Weight · {K.fmt(0.00981 * p.load)} N
          </p>
          <K.Actions
            items={[
              ['Reverse current', { current: -p.current }],
              ['Open switch', { current: 0 }],
              ['Close gap', { gap: 1 }],
            ]}
          />
          {r.lifts && p.gap > 1 && (
            <K.Play
              name="Lift plate"
              param="gap"
              start={1}
              end={10}
              value={p.gap}
              step={-0.1}
              duration={4}
            />
          )}
          <K.Explain title="Compare a straight wire" tex="B=\mu_0 I/(2\pi r)">
            Viewed end-on, positive current comes out of the page. Curl the fingers of your right
            hand around the wire with your thumb along the current.
          </K.Explain>
          <K.Scene label="Circular field around a straight wire" height={208}>
            {[2, 4, 6, 8, 10].map((rad) => (
              <g key={rad}>
                <circle
                  cx="131"
                  cy="104"
                  r={rad * 9}
                  fill="none"
                  stroke="#6d9f9c"
                  opacity={p.current === 0 ? 0 : 0.8}
                />
                {p.current !== 0 && (
                  <K.Arrow
                    x={131}
                    y={104 - 9 * rad}
                    u={131 - 14 * Math.sign(p.current)}
                    v={104 - 9 * rad}
                  />
                )}
              </g>
            ))}
            <circle cx="131" cy="104" r="9" fill="#223f58" />
            <text className="light" x="131" y="109" textAnchor="middle">
              {p.current === 0 ? '' : p.current > 0 ? '•' : '×'}
            </text>
            <K.Handle
              label="Wire probe"
              x={131 + p.radius * 9}
              y={104}
              move={(x) => ({ radius: (x - 131) / 9 })}
            />
            <text x="246" y="80">
              At {p.radius} cm
            </text>
            <text x="246" y="107">
              {K.fmt(Math.abs(M.wire(p.current, p.radius)))} µT
            </text>
            <text x="246" y="134">
              {p.current === 0 ? 'Field off' : p.current > 0 ? 'Anticlockwise' : 'Clockwise'}
            </text>
          </K.Scene>
          <K.Trend
            title="Force (N)"
            axis="Current (A)"
            min={-2}
            max={2}
            value={p.current}
            set={['Set current', 'current']}
            curves={[
              ['Pull', (i) => M.coil(p, i).force],
              ['Weight', () => p.load * 0.00981],
            ]}
          />
          <K.Explain
            title="Connect the model"
            tex={'B=\\frac{\\mu_0 NI}{l/\\mu_r+g},\\quad F=\\frac{B^2 A}{2\\mu_0}'}
          >
            For a fixed gap the core reduces reluctance. Reversing current changes polarity while
            the force depends on field squared.
          </K.Explain>
        </div>
      ),
    }
  },
})
