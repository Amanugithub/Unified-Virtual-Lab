import './sky.css'
export function Sky({
  rain = 0,
  haze = 0,
  light = 75,
}: {
  rain?: number
  haze?: number
  light?: number
}) {
  return (
    <>
      <rect x="6" y="6" width="428" height="211" rx="16" fill="#173f60" />
      <circle
        cx="368"
        cy="47"
        r={25 + light * 0.15}
        fill="#ffda90"
        opacity={0.13 + light * 0.002}
      />
      <circle cx="368" cy="47" r="23" fill="#ffe7af" opacity={0.28 + light * 0.007} />
      <path d="M6 142L102 71L172 121L252 66L339 124L434 96V195H6Z" fill="#427896" />
      <path d="M6 127Q95 91 195 144T434 116V203H6Z" fill="#338579" />
      <rect x="6" y="6" width="428" height="177" rx="16" fill="#dc8746" opacity={haze * 0.007} />
      {[57, 233].map((x, i) => (
        <g
          key={x}
          transform={'translate(' + x + ' ' + (40 + i * 19) + ')'}
          fill="#e1f2f6"
          opacity={0.7 + rain * 0.003}
        >
          <path d="M-28 8A12 12 0 0 1 -14 -10A19 19 0 0 1 22 -6A11 11 0 0 1 27 15H-23Z" />
        </g>
      ))}
      {Array.from({ length: Math.round(rain * 0.62) }, (_, i) => (
        <path
          key={i}
          className="field-drop"
          d="M0 0l-3 8"
          style={{ animationDelay: -(i * 0.17) + 's' }}
          transform={'translate(' + (16 + ((i * 67) % 410)) + ' ' + (55 + ((i * 47) % 72)) + ')'}
          stroke="#b1e8ff"
          strokeWidth="2"
        />
      ))}
    </>
  )
}
