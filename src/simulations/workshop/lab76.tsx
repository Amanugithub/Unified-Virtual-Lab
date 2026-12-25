import * as K from './bench'
import * as M from './physics'
export default K.investigation({
  activity: 'ACT-76',
  source: 'Physics 11 §4.3',
  notes:
    'Static point junction and light ropes. The left tension is the value required for equilibrium. The right tension is a trial force. The orange arrow represents net force, not displacement.',
  fields: [
    K.whole('left', 'Left angle (°)', 30, 10, 80),
    K.whole('right', 'Right angle (°)', 30, 10, 80),
    K.whole('weight', 'Load (N)', 60, 10, 120),
    K.field('pull', 'Right pull (N)', 40, 0, 360, 0.1),
  ],
  cases: [
    ['Low anchors', {}, 'Match the right pull to the required value. Inspect the residual.'],
    [
      'High anchors',
      { left: 60, right: 60 },
      'Compare the new tension with that for the lower anchors.',
    ],
  ],
  metric: 'Required right (N)',
  predict: 'What happens to the required right tension when both ropes become steeper?',
  conclude: 'Why do nearly horizontal cables carry large tensions?',
  view(p) {
    const r = M.balance(p),
      a = p.left * M.rad,
      b = p.right * M.rad,
      s = 78 / Math.max(r.y + p.weight, r.L, p.pull, p.weight, r.error)
    const x = 220 - 146 * Math.cos(a),
      y = 158 - 146 * Math.sin(a),
      u = 220 + 146 * Math.cos(b),
      v = 158 - 146 * Math.sin(b)
    return {
      readings: {
        'Required right (N)': K.fmt(r.R),
        'Left tension (N)': K.fmt(r.L),
        'Net horizontal (N)': K.fmt(r.error < 1e-9 ? 0 : r.x),
        'Net vertical (N)': K.fmt(r.error < 1e-9 ? 0 : r.y),
        'Residual (N)': K.fmt(r.error < 1e-9 ? 0 : r.error),
      },
      challenge: K.task(
        'Balance unequal angles to within 0.06 N.',
        'Use a 30° and a 60° cable. Match the right tension to one decimal place.',
        'The residual includes both horizontal and vertical errors.',
        p.left !== p.right && r.error < 0.06,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Scene label="Force balance at a suspended ring" height={290}>
            <path d="M30 158H410M220 12V250" stroke="#92b8b3" strokeDasharray="4 5" />
            <path
              d={'M' + x + ' ' + y + 'L220 158L' + u + ' ' + v + 'M220 158V241'}
              fill="none"
              stroke="#8caaa7"
              strokeWidth="4"
            />
            <rect x="178" y="240" width="84" height="33" rx="8" fill="#224d56" />
            <text x="220" y="262" textAnchor="middle" className="light">
              {p.weight} N
            </text>
            <K.Arrow
              x={220}
              y={158}
              u={220 - r.L * s * Math.cos(a)}
              v={158 - r.L * s * Math.sin(a)}
            />
            <K.Arrow
              x={220}
              y={158}
              u={220 + p.pull * s * Math.cos(b)}
              v={158 - p.pull * s * Math.sin(b)}
              color={K.violet}
            />
            <K.Arrow x={220} y={158} u={220} v={158 + s * p.weight} />
            <K.Arrow x={220} y={158} u={220 + s * r.x} v={158 - s * r.y} color={K.orange} />
            <circle cx="220" cy="158" r="6" fill="white" stroke={K.green} strokeWidth="3" />
            <K.Handle
              label="Left anchor"
              x={x}
              y={y}
              color={K.green}
              move={(i, j) => ({ left: Math.atan2(158 - j, 220 - i) / M.rad })}
            />
            <K.Handle
              label="Right anchor"
              x={u}
              y={v}
              color={K.violet}
              move={(i, j) => ({ right: Math.atan2(158 - j, i - 220) / M.rad })}
            />
          </K.Scene>
          <p>Drag the anchors. The orange resultant vanishes when the three forces close.</p>
          <K.Actions
            items={[
              ['Match right tension', { pull: Math.round(r.R * 10) / 10 }],
              ['Mirror left angle', { right: p.left }],
            ]}
          />
          <K.Scene label="Head to tail force polygon" height={188}>
            <text x="18" y="24">
              Force polygon
            </text>
            <K.Arrow
              x={218}
              y={104}
              u={218 - r.L * s * Math.cos(a)}
              v={104 - r.L * s * Math.sin(a)}
            />
            <K.Arrow
              x={218 - r.L * s * Math.cos(a)}
              y={104 - r.L * s * Math.sin(a)}
              u={218 + s * r.x}
              v={104 - s * (r.y + p.weight)}
              color={K.violet}
            />
            <K.Arrow
              x={218 + s * r.x}
              y={104 - s * (r.y + p.weight)}
              u={218 + s * r.x}
              v={104 - s * r.y}
            />
            <K.Arrow x={218} y={104} u={218 + r.x * s} v={104 - s * r.y} color={K.orange} />
            <circle cx="218" cy="104" r="4" fill="#284655" />
          </K.Scene>
          <p>
            Follow left tension, right tension and weight head to tail. A closed triangle means zero
            acceleration. The object could still move at constant velocity.
          </p>
          <K.Trend
            title="Imbalance (N)"
            axis="Right tension (N)"
            max={360}
            value={p.pull}
            set={['Test tension', 'pull']}
            curves={[['Net force', (pull) => M.balance({ ...p, pull }).error]]}
          />
          <K.Explain
            title="Connect the model"
            tex={'T_R=\\frac{W\\cos\\alpha}{\\sin(\\alpha+\\beta)}'}
          >
            A steeper rope supplies more upward force per newton. In balance the horizontal
            components cancel and the vertical components support the load.
          </K.Explain>
        </div>
      ),
    }
  },
})
