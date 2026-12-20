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

function Stadium() {
  return (
    <>
      <path
        fill="#fff"
        opacity=".7"
        d="M80 58q4-13 24-11 22-28 46 0 20-4 26 11ZM450 94q5-14 23-10 29-34 54 0 18-3 25 10Z"
      />
      <path fill="#b1d5c8" d="M0 232Q108 146 214 211T410 202Q524 138 640 217V285H0Z" />
      <path fill="#82b6a8" d="M0 244Q91 201 221 241T497 229Q561 203 640 218V285H0Z" />
      {[18, 622].map((x) => (
        <g key={x} transform={'translate(' + x + ' 140)'} fill="#52847e">
          <rect x="-2" width="4" height="140" />
          <rect x="-15" y="-4" width="30" height="20" rx="3" />
          {[-9, 0, 9].map((n) => (
            <g key={n} fill="#fff3cb">
              <circle cx={n} cy="2" r="3" />
              <circle cx={n} cy="10" r="3" />
            </g>
          ))}
        </g>
      ))}
      <path d="M0 248H640V285H0Z" fill="#63a38c" />
      <path d="M0 254H640M0 265H640" stroke="#b6dbc7" strokeWidth="4" />
      <path d="M0 275H640V295H0Z" fill="#438571" />
    </>
  )
}

export function Field({ path, s }: { path: Flight; s: Sample }) {
  const [graph, show] = useState(false)
  const id = useId()
  const scale = Math.min(520 / Math.max(1, path.range), 214 / Math.max(1, path.peak))
  const tick = ruler(82 / scale)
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
            ['Path', '#185d55', 'dash'],
            ['Travelled', '#114f46'],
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
                <stop stopColor="#ccece8" />
                <stop offset="1" stopColor="#fff6dc" />
              </linearGradient>
              <radialGradient id={id + 'ball'} cx=".3" cy=".2" r=".82">
                <stop stopColor="#ffc274" />
                <stop offset=".65" stopColor="#f06e32" />
                <stop offset="1" stopColor="#b73614" />
              </radialGradient>
            </defs>
            <rect width="640" height="280" fill={'url(#' + id + 'sky)'} />
            <Stadium />
            <rect y="280" width="640" height="62" fill="#eff8f3" />
            <g stroke="#275b53" strokeWidth="2">
              <path d="M60 40V280H604" fill="none" />
              {Array.from({ length: Math.floor((540 / spacing) * 5) + 1 }, (_, i) => (
                <path key={i} d={`M${x0 + (i * spacing) / 5} 280v${i % 5 ? 6 : 12}`} />
              ))}
            </g>
            <g fontSize="19" fill="#163d39" textAnchor="middle">
              {Array.from({ length: Math.floor(540 / spacing) + 1 }, (_, i) => (
                <text key={i} x={x0 + i * spacing} y="315">
                  {fmt(i * tick)}
                </text>
              ))}
              <text x="330" y="336" fontSize="16">
                Horizontal distance (m)
              </text>
              {Array.from({ length: Math.floor(238 / spacing) }, (_, i) => (
                <g key={i} transform={'translate(0 ' + (y0 - (i + 1) * spacing) + ')'}>
                  <path d="M52 0H600" stroke="#24554b" opacity=".35" strokeDasharray="4 6" />
                  <text x="30" y="6" stroke="#eff8f3" strokeWidth="5" paintOrder="stroke">
                    {fmt((i + 1) * tick)}
                  </text>
                </g>
              ))}
              <text x="30" y="34">
                m
              </text>
            </g>
            {start < y0 && <path d={`M60 ${start}V280`} stroke="#24554b" strokeWidth="10" />}
            <path
              d={arc(path.sample(path.duration))}
              fill="none"
              stroke="#185d55"
              strokeWidth="3"
              strokeDasharray="7 7"
            />
            <path d={arc(s)} fill="none" stroke="#114f46" strokeWidth="4" />
            <circle
              cx={x0 + path.vx * path.peakTime * scale}
              cy={top}
              r="5"
              fill="white"
              stroke="#185d55"
              strokeWidth="3"
            />
            <path d={`M${x} ${y}V280`} stroke="#924423" strokeWidth="2" strokeDasharray="4 4" />
            <path
              d={`M${endX} 280v-26l18 6-18 7`}
              fill="#f68746"
              stroke="#69361f"
              strokeWidth="2"
            />
            <ellipse cx={x} cy="280" rx="13" ry="3" fill="#123b34" opacity=".32" />
            <circle
              cx={x}
              cy={y}
              r="11"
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
        <path d={`M0 0H${dx}V${dy}Z`} fill="#dff3eb" stroke="#78a69d" />
        {[
          { v: dx, turn: 0, color: '#125c50' },
          { v: dy, turn: 90, color: '#6550a1' },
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
        <circle r="3" fill="#163d39" />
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
