import * as K from './bench'
import * as M from './maths'
export default K.investigation({
  activity: 'ACT-90',
  source: 'Mathematics 12 §§4.1–4.2',
  notes:
    'Production consumes two hours and one stock unit for A, the reverse for B. Continuous batches or whole units. Transport is a balanced two-by-two network with 100 units. Negative flows are infeasible.',
  fields: [
    K.choice('mode', 'Workshop', ['Production', 'Transport']),
    { ...K.field('x', 'Product A', 2, 0, 20, 0.01), sceneStep: 1e-10, visibleWhen: (p) => !p.mode },
    { ...K.field('y', 'Product B', 3, 0, 20, 0.01), sceneStep: 1e-10, visibleWhen: (p) => !p.mode },
    { ...K.whole('hours', 'Hours available', 12, 3, 30), visibleWhen: (p) => !p.mode },
    { ...K.whole('stock', 'Stock available', 12, 3, 30), visibleWhen: (p) => !p.mode },
    { ...K.whole('a', 'Profit A (birr)', 5, 1, 15), visibleWhen: (p) => !p.mode },
    { ...K.whole('b', 'Profit B (birr)', 4, 1, 15), visibleWhen: (p) => !p.mode },
    {
      ...K.choice('whole', 'Batch rule', ['Divisible', 'Whole only']),
      visibleWhen: (p) => !p.mode,
    },
    { ...K.whole('ship', 'North to East', 20, 0, 100), visibleWhen: (p) => !!p.mode },
    { ...K.whole('north', 'North supply', 60, 10, 90), visibleWhen: (p) => !!p.mode },
    { ...K.whole('east', 'East demand', 50, 10, 90), visibleWhen: (p) => !!p.mode },
    { ...K.whole('ne', 'North to East rate', 4, 1, 12), visibleWhen: (p) => !!p.mode },
    { ...K.whole('nw', 'North to West rate', 2, 1, 12), visibleWhen: (p) => !!p.mode },
    { ...K.whole('se', 'South to East rate', 3, 1, 12), visibleWhen: (p) => !!p.mode },
    { ...K.whole('sw', 'South to West rate', 5, 1, 12), visibleWhen: (p) => !!p.mode },
  ],
  cases: [
    ['Base capacity', {}, 'Drag the trial to compare feasible corners.'],
    ['Extra labour', { hours: 18 }, 'Find which resource limits the new optimum.'],
  ],
  metric: 'Best profit (birr)',
  predict: 'How does the maximum profit change with six additional labour hours?',
  conclude: 'Why can spare hours have no value when stock is exhausted?',
  view(p) {
    const r = M.plan(p),
      f = M.freight(p),
      span = Math.max(p.hours, p.stock, p.x, p.y) + 1
    return {
      readings: {
        ...(p.mode
          ? {
              'North to East': K.fmt(p.ship),
              'North to West': K.fmt(f.loads[1]),
              'South to East': K.fmt(f.loads[2]),
              'South to West': K.fmt(f.loads[3]),
              'Cost (birr)': f.valid ? K.fmt(f.total) : 'Infeasible',
              'Minimum cost (birr)': K.fmt(f.min),
            }
          : {
              'Best profit (birr)': K.fmt(r.optimal),
              'Trial profit (birr)': r.valid ? K.fmt(r.score) : 'Infeasible',
              'Continuous bound': K.fmt(r.continuous),
              'Hours left': K.fmt(p.hours - 2 * p.x - p.y),
              'Stock left': K.fmt(p.stock - p.x - 2 * p.y),
              'Best A': K.fmt(r.best[0]),
              'Best B': K.fmt(r.best[1]),
            }),
      },
      challenge: K.task(
        'Find the minimum-cost feasible route with unequal endpoint costs.',
        'Keep all four shipments nonnegative and compare the ends of the feasible interval.',
        'All demands are met and moving one more unit along the free lane cannot improve cost.',
        !!p.mode && f.valid && f.slope !== 0 && f.total === f.min,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Pick name="mode" items={['Plan production', 'Route shipments']} />
          {!p.mode ? (
            <>
              <p>
                A uses 2 hours and 1 stock unit. B uses 1 hour and 2 stock units. Drag the plan
                inside the shaded region.
              </p>
              <K.Plane
                label="Production constraints"
                xLabel="A"
                yLabel="B"
                xRange={[-1, span]}
                yRange={[-1, span]}
                keys={[
                  ['Hours', K.green],
                  ['Stock', K.violet],
                  ['Equal profit', K.orange],
                ]}
              >
                {(g) => (
                  <>
                    <polygon
                      points={r.vertices.map(g.point).join(' ')}
                      fill="#8edbc2"
                      opacity=".5"
                    />
                    {[
                      [p.hours / 2, p.hours, K.green],
                      [p.stock, p.stock / 2, K.violet],
                      [r.score / p.a, r.score / p.b, K.orange],
                    ].map(([x, y, color], i) => (
                      <line
                        key={i}
                        x1={g.x(Number(x))}
                        x2={g.x(0)}
                        y1={g.y(0)}
                        y2={g.y(Number(y))}
                        stroke={String(color)}
                        strokeWidth={3}
                        strokeDasharray={i === 2 ? '5 4' : undefined}
                      />
                    ))}
                    {r.vertices.map(([x, y], i) => (
                      <circle key={i} cx={g.x(x)} cy={g.y(y)} r="5" fill={K.green} />
                    ))}
                    <K.Handle
                      label="Production plan"
                      x={g.x(p.x)}
                      y={g.y(p.y)}
                      move={(u, v) => {
                        const [x, y] = g.unproject(u, v)
                        return {
                          x: p.whole ? Math.round(x) : Math.round(100 * x) / 100,
                          y: p.whole ? Math.round(y) : Math.round(100 * y) / 100,
                        }
                      }}
                    />
                  </>
                )}
              </K.Plane>
              <p className="bench-note">
                {!r.valid
                  ? 'Check both capacities and the batch rule.'
                  : r.optimal - r.score < 1e-6
                    ? 'Optimum reached.'
                    : 'Profit still available: ' + K.fmt(r.optimal - r.score) + ' birr.'}{' '}
                {r.ties > 1 ? 'Several plans tie.' : ''}
              </p>
              <div className="bench-eq">
                <K.Formula tex={'\\max P=' + p.a + 'x+' + p.b + 'y,\\quad x,y\\ge0'} />
                <br />
                <K.Formula tex={'2x+y\\le ' + p.hours + ',\\quad x+2y\\le ' + p.stock} />
              </div>
              <K.Actions items={r.vertices.map(([x, y], i) => ['Corner ' + (i + 1), { x, y }])} />
              {p.whole === 1 && (
                <K.Actions items={[['Best whole plan', { x: r.best[0], y: r.best[1] }]]} />
              )}
              <K.Meter
                items={[
                  ['Hours left', p.hours - 2 * p.x - p.y],
                  ['Stock left', p.stock - p.x - 2 * p.y],
                ]}
              />
            </>
          ) : (
            <>
              <p>
                Supply and demand each total 100. Drag the first lane. A red lane would require
                negative shipments.
              </p>
              <K.Scene label="Two sources supplying two destinations" height={244}>
                {f.loads.map((v, i) => {
                  const y = i < 2 ? 45 : 155,
                    z = i % 2 ? 155 : 45
                  return (
                    <g key={i}>
                      <line
                        x1="112"
                        y1={y}
                        x2="319"
                        y2={z}
                        stroke={v < 0 ? '#ad3222' : i < 2 ? K.violet : K.green}
                        strokeWidth={2 + Math.abs(v) / 12}
                      />
                      <rect
                        x="141"
                        y={y + (z - y) * 0.28 - 12}
                        width="53"
                        height="24"
                        rx="6"
                        fill="white"
                      />
                      <text x="167" y={y + (z - y) * 0.28 + 5} textAnchor="middle">
                        {v}
                      </text>
                    </g>
                  )
                })}
                {[
                  'North ' + p.north,
                  'South ' + (100 - p.north),
                  'East ' + p.east,
                  'West ' + (100 - p.east),
                ].map((s, i) => (
                  <text key={s} x={i < 2 ? 17 : 333} y={i % 2 ? 160 : 50}>
                    {s}
                  </text>
                ))}
                <K.Rail name="ship" label="N to E" min={0} max={100} value={p.ship} y={214} />
              </K.Scene>
              <p>
                Feasible interval from {f.low} to {f.high}. Each extra unit on the first lane
                changes cost by {f.slope} birr.
              </p>
              <K.Actions
                items={[
                  ['Lower bound', { ship: f.low }],
                  ['Upper bound', { ship: f.high }],
                ]}
              />
              {!f.valid && (
                <p className="bench-note">
                  This plan has a negative lane. The chart marks the nearest feasible plan. Choose a
                  bound to restore feasibility.
                </p>
              )}
              <K.Trend
                title="Feasible freight cost (birr)"
                axis="North to East"
                min={f.low}
                max={f.high}
                value={Math.min(f.high, Math.max(f.low, p.ship))}
                discrete
                set={['Route load', 'ship']}
                curves={[['Cost', (ship) => M.freight({ ...p, ship }).total]]}
              />
            </>
          )}
          {p.mode ? (
            <K.Explain title="Connect the routes" tex="C(x)=C(0)+(c_{NE}-c_{NW}-c_{SE}+c_{SW})x">
              Each extra unit from North to East also increases South to West by one. The other two
              routes decrease by one. A positive slope favours the lower feasible bound and a
              negative slope favours the upper. A zero slope makes all feasible plans equally good.
            </K.Explain>
          ) : (
            <K.Explain
              title="Connect the model"
              tex={'\\max(ax+by),\\quad 2x+y\\le H,\\ x+2y\\le S'}
            >
              A linear objective reaches its continuous optimum at a feasible corner. Extra capacity
              helps only when it relaxes a binding constraint. Integer production can change the
              winning plan.
            </K.Explain>
          )}
        </div>
      ),
    }
  },
})
