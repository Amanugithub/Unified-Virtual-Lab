import { useState } from 'react'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { Handle } from '../../framework/Handle'
import { fmt, type Inputs } from '../../framework/contracts'
import { Play } from '../expansion/tools'
import { press } from './mechanics'
import './press.css'

function Materials() {
  return (
    <defs>
      <linearGradient id="press-chrome">
        {['#365366', '#96b6c0', '#f9ffff', '#b5ced5', '#7496a3', '#395866'].map((color, i) => (
          <stop key={color} offset={i / 5} stopColor={color} />
        ))}
      </linearGradient>
      <linearGradient id="press-wall" x2="0" y2="1">
        <stop stopColor="#c3dce1" />
        <stop offset=".23" stopColor="white" />
        <stop offset=".42" stopColor="#9ab7bf" />
        <stop offset="1" stopColor="#496873" />
      </linearGradient>
      <linearGradient id="press-liquid" x2="0" y2="150" gradientUnits="userSpaceOnUse" y1="297">
        <stop stopColor="#147597" />
        <stop offset="1" stopColor="#66e3dd" />
      </linearGradient>
      <linearGradient id="press-reflection">
        <stop stopColor="#003e64" stopOpacity=".33" />
        <stop offset=".13" stopColor="white" stopOpacity=".43" />
        <stop offset=".24" stopColor="white" stopOpacity=".08" />
        <stop offset=".72" stopColor="white" stopOpacity="0" />
        <stop offset="1" stopColor="#063e61" stopOpacity=".28" />
      </linearGradient>
      <pattern id="press-grid" width="18" height="18" patternUnits="userSpaceOnUse">
        <circle cx="9" cy="9" r="1" fill="#245864" opacity=".09" />
      </pattern>
    </defs>
  )
}

function PressureDial({ pressure }: { pressure: number }) {
  // Choose a labelled range just above the reading, including sub-kPa setups.
  const range = pressure === 0 ? 100 : 10 ** Math.ceil(Math.log10(pressure))
  return (
    <g transform="translate(250 130)">
      <rect x="-7" y="53" width="14" height="112" fill="url(#press-chrome)" />
      <rect x="-11" y="56" width="22" height="13" rx="2" fill="url(#press-wall)" />
      <circle cy="3" r="61" fill="#173f51" opacity=".12" />
      <circle r="60" fill="url(#press-wall)" stroke="#526d75" strokeWidth="2" />
      <circle r="54" fill="#153b46" />
      {Array.from({ length: 25 }, (_, i) => (
        <path
          key={i}
          transform={'rotate(' + (i * 10 - 120) + ')'}
          d={i % 4 ? 'M0 -46v4' : 'M0 -46v9'}
          stroke={i % 4 ? '#85b3bb' : '#e5fffa'}
          strokeWidth={i % 4 ? 1.3 : 2.6}
        />
      ))}
      <g
        className="press-needle"
        style={{ transform: 'rotate(' + ((240 * pressure) / range - 120) + 'deg)' }}
      >
        <path d="M-3 6L0 -39L3 6Z" fill="#ff9968" stroke="#ff9968" strokeLinejoin="round" />
      </g>
      <circle r="6" fill="#ffac79" stroke="#fff2da" strokeWidth="2" />
      <text y="34" textAnchor="middle" fill="#d5fff7" fontSize="12">
        0–{fmt(range)}
      </text>
    </g>
  )
}

function Car() {
  return (
    <g transform="translate(0 -9)">
      <path
        d="M-62 -14L-56 -25L-36 -28Q-18 -48 15 -43L39 -28L57 -23Q65 -20 63 -7H-62Z"
        fill="#db633d"
        stroke="#8d402f"
        strokeWidth="2"
      />
      <path d="M-29 -28Q-19 -39 -6 -39V-28ZM-1 -39H13L31 -28H-1Z" fill="#23434f" />
      <path d="M-56 -22H44" stroke="#ffb28a" strokeWidth="3" />
      <path d="M51 -18H61" stroke="#fff3cb" strokeWidth="5" />
      {[-39, 40].map((x) => (
        <g key={x}>
          <circle cx={x} cy="-8" r="10" fill="#203747" />
          <circle cx={x} cy="-8" r="5" fill="#cfdee2" />
        </g>
      ))}
    </g>
  )
}

function Ram({
  output,
  width,
  y,
  car,
  strokeAt,
}: {
  output: boolean
  width: number
  y: number
  car: boolean
  strokeAt: (v: number) => number
}) {
  const x = output ? 399 : 101
  const color = output ? '#6650ac' : '#157464'
  const top = y - 104
  const rod = Math.min(13, width * 0.62)
  const foot = Math.max(34, width + 6)
  return (
    <>
      <g transform={'translate(' + x + ' 0)'}>
        <rect
          x={-width - 5}
          y="145"
          width={width * 2 + 10}
          height="128"
          rx="7"
          fill="#faffff"
          stroke="#476672"
          strokeWidth="3"
        />
        <rect x={-width} y={y} width={width * 2} height={272 - y} fill="url(#press-liquid)" />
        <rect x={-rod} y={top} width={rod * 2} height="104" fill="url(#press-chrome)" />
        <rect x={-width} y="146" width={width * 2} height="124" fill="url(#press-reflection)" />
        {[-1, 1].map((side) => (
          <rect
            key={side}
            x={side * (width + 2.5) - 2.5}
            y="145"
            width="5"
            height="126"
            fill="url(#press-chrome)"
          />
        ))}
        {[145, 269].map((h) => (
          <rect
            key={h}
            x={-width - 9}
            y={h - 4}
            width={width * 2 + 18}
            height="10"
            rx="3"
            fill="url(#press-wall)"
            stroke="#496672"
          />
        ))}
        <rect
          x={-width}
          y={y - 6}
          width={width * 2}
          height="13"
          rx="2"
          fill={color}
          stroke="#243f49"
          strokeWidth="2"
        />
        <path
          d={'M' + -width + ' ' + (y - 2) + 'h' + width * 2}
          stroke="#ffffff"
          opacity=".6"
          strokeWidth="2"
        />
        <g transform={'translate(0 ' + top + ')'}>
          <rect
            x={-foot}
            y="-7"
            width={foot * 2}
            height="13"
            rx="4"
            fill={color}
            stroke="#273d4a"
            strokeWidth="2"
          />
          <path
            d={'M' + (4 - foot) + ' -4h' + (2 * foot - 8)}
            stroke="#fff"
            opacity=".55"
            strokeWidth="2"
          />
          {car ? (
            <Car />
          ) : (
            <path
              d={output ? 'M0 -13V-42m-9 10 9 -10 9 10' : 'M0 -43V-14m-9 -10 9 10 9 -10'}
              stroke={color}
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          )}
        </g>
        <g transform={'translate(' + (output ? 81 : -81) + ' 0)'}>
          <path d="M0 155V245" stroke="#84a1a5" strokeWidth="2" />
          {Array.from({ length: 11 }, (_, i) => (
            <path
              key={i}
              d={'M0 ' + (155 + 9 * i) + 'h' + (output ? -1 : 1) * (i % 5 ? 5 : 10)}
              stroke="#617f86"
              strokeWidth="1.5"
            />
          ))}
          <path
            d={'M0 ' + (output ? 245 : 155) + 'V' + y}
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cy={y} r="5" fill={color} stroke="white" strokeWidth="2" />
        </g>
      </g>
      <Handle
        label={output ? 'Output piston' : 'Input piston'}
        x={x}
        y={y}
        move={(_, v) => ({ stroke: strokeAt(v) })}
      />
    </>
  )
}

export function HydraulicPress({ inputs: p }: { inputs: Inputs }) {
  const r = press(p)
  const [range, setRange] = useState(p.stroke <= 10 ? 10 : p.stroke <= 100 ? 100 : 1000)
  // Keep a constant drawing scale during playback, including when rewinding a long stroke.
  if (p.stroke > range) setRange(p.stroke <= 100 ? 100 : 1000)
  const scale = (90 * Math.min(1, r.gain)) / range
  const width = 65 / Math.sqrt(Math.max(40, p.a, p.b))
  const pipe = 'M101 270V284Q101 297 114 297H386Q399 297 399 284V270'
  const car = p.a === 20 && p.b === 2000 && p.force === 176.4
  return (
    <>
      <Play name="stroke" param="stroke" value={p.stroke} end={range} step={0.1} duration={3.5} />
      <div className="press-bench">
        <div className="press-values">
          <div>
            <span>
              <ArrowDown size={15} /> Input
            </span>
            <b>{fmt(p.force)} N</b>
            <small>{fmt(p.a)} cm²</small>
          </div>
          <div>
            <span>Pressure</span>
            <b>{fmt(r.pressure)} kPa</b>
          </div>
          <div>
            <span>
              <ArrowUp size={15} /> Output
            </span>
            <b>{fmt(r.output)} N</b>
            <small>{fmt(p.b)} cm²</small>
          </div>
        </div>
        <svg viewBox="0 0 500 322" role="img" aria-label="Hydraulic press with connected pistons">
          <Materials />
          <rect width="500" height="322" fill="url(#press-grid)" />
          <PressureDial pressure={r.pressure} />
          <g fill="none" strokeLinejoin="round">
            <path d={pipe} stroke="#456572" strokeWidth="26" />
            <path d={pipe} stroke="#91afbc" strokeWidth="22" />
            <path d={pipe} stroke="#187f9f" strokeWidth="17" />
            <path d="M118 293H382" stroke="#98f3f4" strokeWidth="4" strokeLinecap="round" />
          </g>
          <Ram
            output={false}
            width={width * Math.sqrt(p.a)}
            y={155 + p.stroke * scale}
            car={false}
            strokeAt={(v) => Math.min(range, (v - 155) / scale)}
          />
          <Ram
            output
            width={width * Math.sqrt(p.b)}
            y={245 - r.distance * scale}
            car={car}
            strokeAt={(v) => Math.min(range, ((245 - v) * r.gain) / scale)}
          />
        </svg>
        {car && (
          <label className="press-lift">
            <span>1,800 kg car</span>
            <progress max={10} value={r.distance} />
            <span>{fmt(r.distance)} / 10 cm</span>
          </label>
        )}
        <div className="press-values press-travel">
          <div>
            <span>Down</span>
            <b>{fmt(p.stroke)} cm</b>
          </div>
          <div>
            <span>Force gain</span>
            <b>×{fmt(r.gain)}</b>
          </div>
          <div>
            <span>Up</span>
            <b>{fmt(r.distance)} cm</b>
          </div>
        </div>
      </div>
      <div className="press-hint">
        Drag either orange handle. Both travel scales use the same spacing.
        {range > 10 && p.stroke <= 10 && (
          <button onClick={() => setRange(10)}>Fit 10 cm stroke</button>
        )}
      </div>
    </>
  )
}
