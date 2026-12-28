import { useLayoutEffect, useRef } from 'react'
import type { Project } from './Rotate'
import { Occupancy } from './Occupancy'
import { investigation, Actions, whole, choice, task, Pick, Formula } from './tools'
import { Rotate } from './Rotate'
import { allowed, cloud, shapes, filling } from './orbitals'
export default investigation({
  activity: 'ACT-37',
  source: 'Chemistry 11 §§1.6.2–3 and 1.7 · quantum numbers and orbital diagrams',
  notes:
    'Hydrogenic probability samples for s, p and d, scaled separately and cropped at the 99.3% radial quantile. Real orbitals are combinations of magnetic states. The magnetic number tests allowed values independently of the chosen real orientation. Spin does not change the spatial density.',
  fields: [
    whole('n', 'Principal number n', 1, 1, 4),
    whole('l', 'Angular number ℓ', 0, 0, 2),
    whole('m', 'Magnetic number', 0, -2, 2),
    choice('colour', 'Cloud colour', ['Density', 'Wavefunction sign']),
    choice('spin', 'Spin', ['+½', '−½']),
    { ...whole('occupancy', 'Subshell spin pattern', 0, 0, 1023), visibleWhen: () => false },
    whole('shape', 'Real orientation index', 1, 1, 5),
  ],
  cases: [
    ['First shell', {}, 'Count the orbitals available in the shell.'],
    ['Second shell', { n: 2, l: 1 }, 'Rotate a p orbital. Count its orientations.'],
  ],
  metric: 'Shell capacity',
  predict: 'Why is there no 1p orbital?',
  conclude:
    'Distinguish the number of orbitals in a subshell from the number of electrons in the shell.',
  view(p) {
    const { n, l, m } = p,
      valid = allowed(n, l, m),
      index = Math.min(p.shape - 1, 2 * l)
    const dots = valid ? cloud(n, l, index - l) : []
    return {
      challenge: task(
        'Find an allowed d state.',
        'Choose a shell with n at least 3.',
        'Angular number 2 requires n greater than 2.',
        valid && l === 2,
      ),
      scene: (
        <div className="math-view">
          <strong>
            {valid ? n + shapes[l][index] + ' · probability cloud' : 'Check your quantum numbers'}
          </strong>
          <Actions
            items={[
              ['2p', { n: 2, l: 1, m: 0, shape: 3 }],
              ['3d', { n: 3, l: 2, m: 0, shape: 3 }],
              ['4s', { n: 4, l: 0, m: 0, shape: 1 }],
              ['Test 2d', { n: 2, l: 2, m: 0 }],
            ]}
          />
          {valid ? (
            <>
              <div className="presets">
                {shapes[l].map((s, i) => (
                  <Pick key={s} label={s} active={index === i} values={{ shape: i + 1 }} />
                ))}
              </div>
              <Rotate label="Sampled hydrogen orbital">
                {(project) => (
                  <>
                    {[
                      [120, 0, 0],
                      [0, 120, 0],
                      [0, 0, 120],
                    ].map(([x, y, z], i) => {
                      const [u, v] = project([x, y, z])
                      return (
                        <g key={i}>
                          <path d={'M220 160L' + u + ' ' + v} stroke="#a7c8d9" />
                          <text x={u} y={v}>
                            {'xyz'[i]}
                          </text>
                        </g>
                      )
                    })}
                    <CloudLayer dots={dots} project={project} signed={!!p.colour} />
                    <circle cx="220" cy="160" r="4" fill="#ffd184" />
                  </>
                )}
              </Rotate>
              <Occupancy key={[n, l].join('-')} n={n} l={l} mask={p.occupancy} />
              {!!p.colour && (
                <p>
                  Teal and amber show opposite signs of the wavefunction. Both colours represent the
                  same electron.
                </p>
              )}
              <strong>Magnetic states · choose a box to place the electron</strong>
              <div className="presets">
                {Array.from({ length: 2 * l + 1 }, (_, j) => (
                  <Pick
                    key={j}
                    active={j - l === m}
                    label={String(j - l) + (j - l === m ? (p.spin ? ' ↓' : ' ↑') : ' □')}
                    values={{ m: j - l }}
                  />
                ))}
                <Pick label="Reverse spin" values={{ spin: 1 - p.spin }} active={!!p.spin} />
              </div>
              <p>
                Dots sample where an electron may be found. Each view is scaled to fit. Orientation
                changes the real basis picture. It does not select a unique magnetic number.
              </p>
              <Formula
                tex={
                  'm_\\ell\\in\\{' +
                  Array.from({ length: 2 * l + 1 }, (_, i) => i - l).join(',') +
                  '\\}'
                }
              />
            </>
          ) : (
            <p>
              {l >= n
                ? 'Choose ℓ smaller than n.'
                : 'The magnetic number must lie between −ℓ and +ℓ.'}
            </p>
          )}
        </div>
      ),
      extraCells: {
        'Subshell spin pattern': valid
          ? filling(l, p.occupancy)
              .values.map((v) => ['□', '↑', '↓', '↑↓'][v])
              .join(' ')
          : '—',
      },
      recordIssue: valid ? undefined : 'Select an allowed state to record.',
      readings: {
        'Shell capacity': String(2 * n * n),
        'Subshell orbitals': valid ? String(2 * l + 1) : 'Forbidden',
        'Radial nodes': valid ? String(n - l - 1) : '—',
        'Angular nodes': valid ? String(l) : '—',
        'Electrons placed': valid ? String(filling(l, p.occupancy).electrons) : '—',
        Unpaired: valid ? String(filling(l, p.occupancy).unpaired) : '—',
        Spin: p.spin ? '−½' : '+½',
      },
    }
  },
})

// Keep the axes and camera in SVG, but paint the thousand samples in a single layer.
function CloudLayer({
  dots,
  project,
  signed,
}: {
  dots: ReturnType<typeof cloud>
  project: Project
  signed: boolean
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const pen = canvas.current?.getContext('2d')
    if (!pen) return
    pen.setTransform(2, 0, 0, 2, 0, 0)
    pen.clearRect(0, 0, 440, 320)
    dots.forEach(({ pos, phase }, i) => {
      const [x, y, z] = project(pos)
      pen.fillStyle = signed && !phase ? '#ffb278' : i % 2 ? '#9be9da' : '#62cad9'
      pen.globalAlpha = 0.62 + z / 500
      pen.beginPath()
      pen.arc(x, y, 1.7 + z / 240, 0, 2 * Math.PI)
      pen.fill()
    })
  }, [dots, project, signed])
  return (
    <foreignObject width="440" height="320" pointerEvents="none">
      <canvas
        ref={canvas}
        width="880"
        height="640"
        style={{ display: 'block', width: 440, height: 320 }}
      />
    </foreignObject>
  )
}
