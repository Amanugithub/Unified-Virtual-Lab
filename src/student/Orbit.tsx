// Decorative orbital paths for the student sign-in panel.
export function Orbit() {
  return (
    <svg className="orbit-art" aria-hidden="true" viewBox="0 0 420 310" fill="none">
      <defs>
        <radialGradient id="core" cx=".28" cy=".18" r=".88">
          <stop stopColor="#dcffed" />
          <stop offset=".48" stopColor="#77e3c4" />
          <stop offset="1" stopColor="#209b89" />
        </radialGradient>
        <pattern id="mesh" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#87dbca" opacity=".35" />
        </pattern>
      </defs>
      <rect width="420" height="310" fill="url(#mesh)" />
      <g transform="translate(210 155)">
        {[-52, 12, 67].map((angle, i) => (
          <g transform={'rotate(' + angle + ')'} key={angle}>
            <ellipse rx="156" ry="60" stroke="#ade9d9" strokeWidth="1.4" opacity=".68" />
            <g className="orbit-dot">
              <circle cx="156" r="10" fill={['#ffae90', '#b7b1fd', '#7af2cd'][i]} />
              <circle cx="-156" r="5" fill="#d3fff3" />
            </g>
          </g>
        ))}
        <circle r="43" fill="url(#core)" />
        <path d="M-178 -90h16m-8 -8v16M142 93h16m-8 -8v16" stroke="#98e2ce" strokeWidth="2" />
      </g>
    </svg>
  )
}
