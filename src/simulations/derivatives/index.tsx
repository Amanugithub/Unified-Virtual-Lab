import { texNumber, Formula } from '../../framework/Math'
import { Chart, plotRatio, type Point } from '../../framework/Chart'
import { fmt, type Definition } from '../../framework/contracts'
import { slopes } from './model'
const def: Definition = {
  id: 'SIM-M12-06',
  activity: 'ACT-02',
  version: '1.2',
  source: 'Mathematics 12 · Unit 2 · Activities 2.3, 2.6 and 2.14',
  notes:
    'Both axes are unitless. The secant slope is [f(a + h) − f(a)] / h. For x² the tangent slope is 2a. For |x| the one-sided slopes disagree at zero. A horizontal tangent has a vertical normal.',
  fields: [
    {
      key: 'curve',
      label: 'Function',
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      options: ['Square', 'Absolute value'],
    },
    { key: 'a', label: 'Fixed point a', initial: 1, min: -3, max: 3, step: 0.1 },
    {
      key: 'h',
      label: 'Signed step h',
      initial: 0.5,
      min: -2,
      max: 2,
      step: 0.01,
      reject: (n) =>
        Math.abs(n) < 0.0001 ? 'Use a nonzero step with magnitude at least 0.0001.' : undefined,
    },
  ],
  presets: [
    { label: 'From left', apply: () => ({ curve: 0, a: 1, h: -0.1 }) },
    { label: 'From right', apply: () => ({ curve: 0, a: 1, h: 0.1 }) },
    { label: 'Switch sides', apply: (p) => ({ ...p, h: -p.h }) },
    { label: 'Corner', apply: () => ({ curve: 1, a: 0, h: -0.5 }) },
    { label: 'Vertical normal', apply: () => ({ curve: 0, a: 0, h: 1 }) },
  ],
  view({ curve, a, h }) {
    const { f, secant, tangent, normal } = slopes(curve === 1, a, h)
    const b = a + h
    // Match units per pixel so a normal is perpendicular on screen.
    const halfHeight = Math.max(1.6, Math.abs(f(b) - f(a)) * 0.7, Math.abs(h))
    const radius = halfHeight * plotRatio
    const centerX = (a + b) / 2,
      centerY = (f(a) + f(b)) / 2
    const left = centerX - radius,
      right = centerX + radius
    const x: Point = [left, right],
      y: Point = [centerY - halfHeight, centerY + halfHeight]
    const path: Point[] = Array.from({ length: 161 }, (_, i) => {
      const u = left + (2 * radius * i) / 160
      return [u, f(u)]
    })
    if (curve && left < 0 && right > 0)
      path.splice(
        path.findIndex(([u]) => u >= 0),
        0,
        [0, 0],
      )
    const line = (m: number): Point[] => x.map((u) => [u, f(a) + m * (u - a)])
    const lines = [{ name: 'Function', points: path, color: '#125c50' }]
    // Use dx = −tangent × dy even when the reciprocal slope overflows.
    const normals: Point[] =
      tangent === null ? [] : y.map((v) => [a - (v - f(a)) * tangent, v] as Point)
    return {
      scene: (
        <div className="math-view">
          <Chart
            title={curve ? 'f(x) = |x|' : 'f(x) = x²'}
            xLabel="x"
            x={x}
            y={y}
            tall
            lines={[
              ...lines,
              { name: 'Secant', points: line(secant), color: '#c95823' },
              ...(tangent === null
                ? []
                : [
                    { name: 'Tangent', points: line(tangent), dash: '8 5', color: '#4b49bc' },
                    { name: 'Normal', points: normals, dash: '2 4', color: '#557284' },
                  ]),
              { name: 'Fixed point', points: [[a, f(a)]], dots: true },
            ]}
            marker={[b, f(b)]}
          />
          <div className="quotient">
            Secant slope{' '}
            <Formula
              tex={String.raw`\frac{\Delta y}{\Delta x}=\frac{${texNumber(fmt(f(b) - f(a)))}}{${texNumber(fmt(h))}}\approx ${texNumber(fmt(secant))}`}
            />
          </div>
          <p>
            {tangent === null
              ? 'At the corner the left slope is −1 and the right slope is +1.'
              : tangent === secant
                ? 'Both points lie on the same straight branch. The secant and tangent coincide.'
                : 'The secant joins the two points. The tangent and normal meet at a right angle.'}
          </p>
        </div>
      ),
      readings: {
        'Fixed point': '(' + fmt(a) + ', ' + fmt(f(a)) + ')',
        'Moving point': '(' + fmt(b) + ', ' + fmt(f(b)) + ')',
        'Secant slope': fmt(secant),
        'Tangent slope': tangent === null ? 'Undefined' : fmt(tangent),
        'Normal slope':
          normal === null
            ? 'Undefined'
            : normal === 'vertical'
              ? 'Vertical'
              : normal === 'reciprocal'
                ? '−1 / (' + fmt(2 * a) + ')'
                : fmt(normal),
      },
    }
  },
  guide: {
    title: 'Approach from both sides',
    predict: 'Will the secant slopes approach the same value from each side of x = 1?',
    steps: [
      'Use From left. Record the secant for x² at a = 1 with h = −0.1.',
      'Use From right and record h = 0.1. Try smaller steps on both sides.',
      'Choose Corner, then Switch sides. Compare the two slopes at zero.',
    ],
    conclude: 'Why does x² have a tangent at zero while |x| does not?',
    targets: [-0.1, 0.1].map((h) => ({
      label: 'x² at 1, h = ' + h,
      accepts: ({ inputs: p }) => p.curve === 0 && p.a === 1 && p.h === h,
      summary: (row) => 'slope ' + row.cells['Secant slope'],
    })),
  },
}
export default def
