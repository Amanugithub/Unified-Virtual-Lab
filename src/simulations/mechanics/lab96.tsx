import * as K from '../workshop/instruments'
import { products } from './models'
export default K.investigation({
  activity: 'ACT-96',
  source: 'Physics 11 §2.4 · Product of vectors',
  notes:
    'Vector A lies on the positive x axis. Tilt turns B around A without changing the included angle. The cross arrow is drawn at one third scale. Products use arbitrary units.',
  fields: [
    K.field('a', 'Magnitude A', 3, 0, 5, 0.1),
    K.field('b', 'Magnitude B', 4, 0, 5, 0.1),
    K.whole('angle', 'Included angle (°)', 60, 0, 180),
    K.whole('tilt', 'Plane tilt (°)', 0, -180, 180),
    K.choice('order', 'Product order', ['A first', 'B first']),
  ],
  cases: [
    ['Acute pair', {}, 'Record both products.'],
    ['Right angle', { angle: 90 }, 'Compare the scalar product and area.'],
  ],
  predict: 'At which angle is the area largest?',
  conclude: 'Reverse the order. Which measurement stays fixed, and which arrow reverses?',
  metric: 'Dot product',
  view(p) {
    const r = products(p),
      m = Math.max(5, p.a + p.b, r.area / 3),
      scale = 132 / m
    const grow = (v: K.V): K.V => [v[0] * scale, v[1] * scale, v[2] * scale]
    const ab = r.a.map((x, i) => x + r.b[i]) as K.V
    return {
      readings: {
        'Dot product': K.fmt(r.dot),
        'Cross magnitude': K.fmt(r.area),
        'Cross vector':
          '(' + r.cross.map((v) => K.fmt(Math.abs(v) < 1e-10 ? 0 : v)).join(', ') + ')',
      },
      challenge: K.task(
        'Make a negative dot product and a cross magnitude of 6.',
        'Keep lengths 3 and 4 and try an obtuse angle.',
        'Supplementary angles have the same sine and opposite cosines.',
        r.dot < 0 && Math.abs(r.area - 6) < 0.001,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Rotate initialYaw={0.75} label="Vectors and the perpendicular cross product">
            {(project) => {
              const a = project(grow(r.a)),
                b = project(grow(r.b)),
                c = project(grow(ab)),
                n = project(grow(r.cross.map((v) => v / 3) as K.V))
              return (
                <>
                  <polygon
                    points={`220,160 ${a[0]},${a[1]} ${c[0]},${c[1]} ${b[0]},${b[1]}`}
                    fill="#56e4bb"
                    fillOpacity=".22"
                    stroke="#8bcfc0"
                    strokeDasharray="4 4"
                  />
                  {[a, b, n].map(
                    ([x, y], i) =>
                      Math.hypot(x - 220, y - 160) > 1 && (
                        <g key={i}>
                          <K.Arrow
                            x={220}
                            y={160}
                            u={x}
                            v={y}
                            color={['#6ff1ca', '#c6adff', '#ffb170'][i]}
                          />
                          <K.Text x={x + 12} y={i === 2 ? y + 14 : y - 5}>
                            {['A', 'B', p.order ? 'B × A' : 'A × B'][i]}
                          </K.Text>
                        </g>
                      ),
                  )}
                </>
              )
            }}
          </K.Rotate>
          <K.Scale name="angle" label="Angle °" value={p.angle} min={0} max={180} />
          <K.Actions
            items={[
              ['Swap order', { order: 1 - p.order }],
              ['Parallel', { angle: 0 }],
              ['Opposite', { angle: 180 }],
              ['Tilt plane', { tilt: 90 }],
            ]}
          />
          <K.Note>
            {!p.a || !p.b
              ? 'A zero vector gives two zero products. It has no direction.'
              : !r.area
                ? 'Collinear arrows span no area.'
                : 'The orange normal follows the right-hand rule. Turn the camera to see it perpendicular to both vectors.'}
          </K.Note>
          <K.Trend
            title="Vector products"
            axis="Included angle (°)"
            max={180}
            value={p.angle}
            set={['Set angle', 'angle']}
            curves={[
              ['Dot product', (x) => products(p, x).dot],
              ['Cross magnitude', (x) => products(p, x).area],
            ]}
          />
        </div>
      ),
    }
  },
})
