import { Plot } from '../../framework/Plot'
import { Plane } from '../../framework/Plane'
import { useId, useState } from 'react'
import { fmt } from '../../framework/contracts'
import type { flight } from './model'

type Flight = ReturnType<typeof flight>
type Sample = ReturnType<Flight['sample']>

// A single metres-to-pixels ratio preserves angles. Use 1, 2 or 5 times a
// power of ten so the horizontal and vertical rulers share readable ticks.
function ruler(span: number) {
  const unit = 10 ** Math.floor(Math.log10(span))
  return [1, 2, 5, 10].map((n) => n * unit).find((n) => n >= span)!
}

function Landscape() {
  return (
    <g aria-hidden="true">
      <circle cx="523" cy="76" r="48" fill="#fff" opacity=".33" />
      <circle cx="523" cy="76" r="33" fill="var(--moon, #fff9da)" />
      <path
        fill="#fff"
        opacity=".74"
        d="M112 75q4-8 17-7 16-24 35-2 18-4 23 9ZM398 107q6-9 16-6 14-19 30 0 14-1 15 6Z"
      />
      <path
        fill="var(--hill-far, #d6e9e6)"
        d="M0 212Q94 151 173 195T334 211L448 169Q474 159 514 183L640 161V280H0Z"
      />
      <path
        fill="var(--hill-mid, #bddfd6)"
        d="M0 213Q108 185 227 225T481 215Q546 181 640 197V280H0Z"
      />
      <path
        fill="var(--hill-near, #99cbbb)"
        d="M0 221Q70 207 216 246T500 233Q594 206 640 228V280H0Z"
      />
      {[
        [13, 243, 1.4],
        [38, 242, 1],
        [90, 252, 0.8],
        [105, 253, 0.5],
        [487, 253, 0.53],
        [505, 250, 0.75],
        [606, 241, 1.5],
        [629, 238, 1.05],
      ].map(([x, y, r]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${r})`}>
          <path d="M0 5V-16" stroke="#578f82" strokeWidth="2" />
          <path fill="var(--trees, #72af9c)" d="M0-35L-9-15H-6L-13-4H13L6-15H9Z" />
        </g>
      ))}
      <path d="M0 235Q122 256 294 254T640 229V280H0Z" fill="var(--hill-front, #80bca3)" />
      <path d="M0 254Q158 235 374 256T640 248V280H0Z" fill="var(--grass, #5fa68a)" />
      <path d="M0 273H640" stroke="#d7efb5" strokeWidth="3" />
    </g>
  )
}

export function Field({ path, s }: { path: Flight; s: Sample }) {
  const [graph, show] = useState(false)
  const id = useId()
  const scale = Math.min(520 / Math.max(1, path.range), 214 / Math.max(1, path.peak))
  const tick = ruler(70 / scale)
  const spacing = tick * scale
  const x0 = 60,
    y0 = 280
  const x = x0 + s.x * scale,
    y = y0 - s.y * scale
  const start = y0 - path.sample(0).y * scale
  // The control point is the intersection of the endpoint tangents.
  const arc = (end: Sample) =>
    `M${x0} ${start}q${(end.x * scale) / 2} ${(-path.vy0 * end.t * scale) / 2} ${end.x * scale} ${-end.dy * scale}`
  const endX = x0 + path.range * scale
  const top = y0 - path.peak * scale
  const status =
    s.t === path.duration
      ? 'Ground contact'
      : !s.t
        ? 'Ready'
        : Math.abs(s.vy) < 1e-9
          ? 'At peak'
          : s.vy > 0
            ? 'Rising'
            : 'Falling'
  return (
    <div className="ball-field">
      <div className="ball-caption">
        <strong>{status}</strong>
        {path.duration > 0 && (
          <button type="button" aria-pressed={graph} onClick={() => show(!graph)}>
            Height graph
          </button>
        )}
        <span>Peak {fmt(path.peak)} m</span>
      </div>
      {graph && path.duration > 0 ? (
        <div className="flight-graph">
          <Plane
            label="Ball height against flight time"
            xLabel="Time (s)"
            yLabel="Height (m)"
            xRange={[0, path.duration]}
            yRange={[0, path.peak * 1.12]}
            vertical={false}
            edgeMarkers
            keys={[
              ['Flight', '#185d55'],
              ['Peak', '#654fb2', 'point'],
              ['Ball', '#cf5a21', 'point'],
            ]}
            apply={['Jump to time', (seek) => ({ seek })]}
            trace={(t) => [[t, path.sample(t).y]]}
            inspect={(t) => {
              const q = path.sample(t)
              return fmt(q.t) + ' s · Distance ' + fmt(q.x) + ' m · Height ' + fmt(q.y) + ' m'
            }}
          >
            {({ x, y, left, right, top, bottom }) => {
              const a = path.sample(left),
                b = path.sample(right)
              // The tangent at the left edge gives the exact quadratic control point.
              const control = a.y + (a.vy * (right - left)) / 2
              return (
                <>
                  <path
                    d={`M${x(left)} ${y(a.y)} Q${x((left + right) / 2)} ${y(control)} ${x(right)} ${y(b.y)}`}
                    stroke="#185d55"
                    strokeWidth="3"
                    fill="none"
                  />
                  {path.peakTime >= left && path.peakTime <= right && path.peak <= top && (
                    <circle cx={x(path.peakTime)} cy={y(path.peak)} r="5" fill="#654fb2" />
                  )}
                  {s.t >= left && s.t <= right && s.y >= bottom && s.y <= top && (
                    <circle
                      cx={x(s.t)}
                      cy={y(s.y)}
                      r="6"
                      stroke="white"
                      strokeWidth="2"
                      fill="#cf5a21"
                    />
                  )}
                </>
              )
            }}
          </Plane>
        </div>
      ) : (
        <Plot
          label="flight path"
          keys={[
            ['Path', 'var(--night-mint, #185d55)', 'dash'],
            ['Travelled', 'var(--night-mint, #114f46)'],
            ['Ball', '#cf5a21'],
          ]}
          bounds={[x0 / 640, 40 / 342, Math.max(x0 + 1, endX) / 640, 280 / 342]}
          read={(u) => {
            const q = path.sample(path.duration * u)
            return fmt(q.t) + ' s · Distance ' + fmt(q.x) + ' m · Height ' + fmt(q.y) + ' m'
          }}
        >
          <svg
            viewBox="0 0 640 342"
            role="img"
            aria-label={`Ball at ${fmt(s.x)} m horizontally, ${fmt(s.y)} m above ground. Range ${fmt(path.range)} m. Ruler marks every ${fmt(tick)} m.`}
          >
            <defs>
              <linearGradient id={id + 'sky'} x2="0" y2="1">
                <stop stopColor="var(--sky-top, #dff2ff)" />
                <stop offset="1" stopColor="var(--sky-bottom, #fff9e8)" />
              </linearGradient>
              <radialGradient id={id + 'ball'} cx=".3" cy=".2" r=".82">
                <stop stopColor="#ffc274" />
                <stop offset=".65" stopColor="#f06e32" />
                <stop offset="1" stopColor="#b73614" />
              </radialGradient>
            </defs>
            <rect width="640" height="280" fill={'url(#' + id + 'sky)'} />
            <Landscape />
            <path d={arc(path.sample(path.duration)) + 'V280H60Z'} fill={'url(#' + id + 'wash)'} />
            <linearGradient id={id + 'wash'} x2="0" y2="1">
              <stop stopColor="#0e9682" stopOpacity=".18" />
              <stop offset="1" stopColor="#0e9682" stopOpacity=".01" />
            </linearGradient>
            <rect y="280" width="640" height="62" fill="var(--night-inset, #f8fbfa)" />
            <g className="flight-rulers" fill="var(--night-ink, #345b61)" textAnchor="middle">
              <path
                d="M60 34V280H604"
                fill="none"
                stroke="var(--night-muted, #42796e)"
                strokeWidth="1.25"
              />
              {Array.from({ length: Math.floor(540 / spacing) + 1 }, (_, i) => (
                <g key={i} transform={'translate(' + (x0 + i * spacing) + ' 280)'}>
                  {i > 0 && (
                    <path
                      d="M0 0V-244"
                      stroke="var(--night-muted, #356768)"
                      opacity=".18"
                      strokeDasharray="3 5"
                    />
                  )}
                  <path d="M0 0v6" stroke="var(--night-muted, #42796e)" />
                  <text y="22">{fmt(i * tick)}</text>
                </g>
              ))}
              <text x="330" y="327" fontWeight="600">
                Horizontal distance (m)
              </text>
              {Array.from({ length: Math.floor(235 / spacing) }, (_, i) => (
                <g key={i} transform={'translate(0 ' + (y0 - (i + 1) * spacing) + ')'}>
                  <path
                    d="M55 0H604"
                    stroke="var(--night-muted, #356768)"
                    opacity=".32"
                    strokeDasharray="3 5"
                  />
                  <text
                    x="49"
                    y="4"
                    textAnchor="end"
                    paintOrder="stroke"
                    stroke="var(--sky-top, #eef8fa)"
                    strokeWidth="3"
                  >
                    {fmt((i + 1) * tick)}
                  </text>
                </g>
              ))}
              <text x="16" y="23" textAnchor="start" fontWeight="600">
                Height (m)
              </text>
            </g>
            {start < y0 && <path d={`M60 ${start}V280`} stroke="#24554b" strokeWidth="10" />}
            <path
              d={arc(path.sample(path.duration))}
              fill="none"
              stroke="var(--night-mint, #185d55)"
              strokeWidth="3"
              strokeDasharray="5 7"
              strokeLinecap="round"
            />
            <path d={arc(s)} fill="none" stroke="var(--night-mint, #114f46)" strokeWidth="3.5" />
            <circle
              cx={x0 + path.vx * path.peakTime * scale}
              cy={top}
              r="5"
              fill="white"
              stroke="#185d55"
              strokeWidth="3"
            />
            <path
              d={`M${x} ${y}V280`}
              stroke="var(--night-orange, #924423)"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <path
              d={`M${endX} 280v-26l18 6-18 7`}
              fill="#f68746"
              stroke="var(--night-orange, #69361f)"
              strokeWidth="2"
            />
            <ellipse
              cx={x}
              cy="280"
              rx={11 + Math.min(10, (s.y * scale) / 20)}
              ry="3"
              fill="var(--night-ink, #123b34)"
              opacity={0.37 - (0.21 * s.y) / Math.max(1, path.peak)}
            />
            {Array.from({ length: 4 }, (_, i) =>
              path.duration > 0 && s.t > path.duration * (i + 1) * 0.018
                ? path.sample(s.t - path.duration * (i + 1) * 0.018)
                : null,
            ).map(
              (q, i) =>
                q && (
                  <circle
                    key={i}
                    cx={x0 + q.x * scale}
                    cy={y0 - q.y * scale}
                    r={6 - i}
                    fill="#f37c39"
                    opacity={0.53 - i * 0.12}
                  />
                ),
            )}

            <circle
              cx={x}
              cy={y}
              r="9"
              fill={'url(#' + id + 'ball)'}
              stroke="white"
              strokeWidth="2"
            />
          </svg>
        </Plot>
      )}
    </div>
  )
}

export function Components({ s, path }: { s: Sample; path: Flight }) {
  const unit = 42 / Math.max(path.vx, Math.abs(path.sample(path.duration).vy))
  const dx = s.vx * unit,
    dy = -s.vy * unit
  return (
    <div className="ball-components">
      <svg viewBox="-55 -55 110 110" aria-hidden="true">
        <path d="M-53 0H53M0 -53V53" stroke="#b8d4cc" strokeDasharray="3 3" />
        <path d={`M0 0H${dx}V${dy}Z`} fill="var(--night-mint-wash, #dff3eb)" stroke="#78a69d" />
        {[
          { v: dx, turn: 0, color: 'var(--night-mint, #125c50)' },
          { v: dy, turn: 90, color: 'var(--night-purple, #6550a1)' },
        ].map(
          ({ v, turn, color }) =>
            Math.abs(v) > 1 && (
              <g
                key={turn}
                transform={`rotate(${turn}) scale(${Math.sign(v)} 1)`}
                stroke={color}
                strokeWidth="3.5"
                fill="none"
                strokeLinejoin="round"
              >
                <path d={`M0 0H${Math.abs(v)}m-6 -5l6 5-6 5`} />
              </g>
            ),
        )}
        <circle r="3" fill="var(--night-ink, #163d39)" />
      </svg>
      <div>
        Horizontal velocity<strong>{fmt(s.vx)} m/s</strong>
      </div>
      <div>
        Vertical velocity<strong>{fmt(s.vy)} m/s</strong>
      </div>
    </div>
  )
}
