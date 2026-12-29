// The trajectory uses equal time steps. Horizontal speed is constant and height is quadratic.
export function Sunset() {
  return (
    <>
      <defs>
        <linearGradient id="dusk-sky" gradientUnits="userSpaceOnUse" y1="-80" x2="0" y2="320">
          <stop stopColor="#834969" />
          <stop offset=".54" stopColor="#ff9668" />
          <stop offset="1" stopColor="#ffda88" />
        </linearGradient>
        <radialGradient id="launch-ball" cx=".32" cy=".24" r=".78">
          <stop stopColor="#fff9dc" />
          <stop offset=".54" stopColor="#ffcc50" />
          <stop offset="1" stopColor="#dd521f" />
        </radialGradient>
      </defs>
      <path fill="url(#dusk-sky)" d="M-200 -500H650V840H-200Z" />
      <circle cx="280" cy="143" r="57" fill="#fff4b7" />
      <path fill="#ffd8a8" opacity=".65" d="M218 96h173l-58-5-38 2-17-5zM34 139h130l-73-6z" />
      <path fill="#c36060" d="M-200 166H0l111-24 34 15 58-15 66 33 100-43 40 8 100-13v180H-200Z" />
      <path fill="#803957" d="M-200 172H0l75-17 120 54 59-12 90-32 156 9v142H-200Z" />
      <path fill="#3c2445" d="M-200 199H0l146 29 188-24 146-16V840H-200Z" />
      <path d="M20 236H390M326 236v-52" fill="none" stroke="#ffc491" strokeWidth="3" />
      <path fill="#a0ffe0" d="M326 183l32 9-32 9Z" />
      <path
        d="M66 232Q196 -86 326 232"
        fill="none"
        stroke="#fff5c5"
        strokeWidth="3"
        strokeDasharray="4 8"
        strokeLinecap="round"
      />
      <g className="launch-across">
        <g className="launch-rise">
          <circle r="15" fill="url(#launch-ball)" stroke="#fffbd8" strokeWidth="2" />
          <path
            d="M-8-4q2-5 7-5"
            stroke="white"
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      </g>
    </>
  )
}

export function Flask() {
  return (
    <>
      <defs>
        <linearGradient id="lab-glass">
          <stop stopColor="#efffff" stopOpacity=".52" />
          <stop offset=".3" stopColor="#c3fcff" stopOpacity=".08" />
          <stop offset=".86" stopColor="#d5faff" stopOpacity=".24" />
          <stop offset="1" stopColor="white" stopOpacity=".6" />
        </linearGradient>
        <linearGradient id="endpoint" x2="0" y2="1">
          <stop stopColor="#ffa8cd" />
          <stop offset="1" stopColor="#ed488e" />
        </linearGradient>
      </defs>
      <ellipse cx="206" cy="249" rx="148" ry="15" fill="#111739" opacity=".36" />
      <path
        d="M68 237V-500M68 28H186M40 241h58"
        stroke="#9ac6e2"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <g fill="url(#lab-glass)" stroke="#e0ffff" strokeWidth="3">
        <path d="M190-500V34l11 16v12h8V50l11-16V-500" />
        <path d="M179 106v38l-62 79q-14 22 11 22h154q25 0 11-22l-62-79v-38Z" />
        <rect x="172" y="97" width="66" height="11" rx="5" />
      </g>
      <path d="M194-5h22v35l-11 14-11-14Z" fill="#69e5ff" />
      <rect x="178" y="26" width="54" height="10" rx="4" fill="#fff3dd" />
      <circle cx="205" cy="31" r="9" fill="#ff976b" />
      <path className="burette-drop" d="M205 66q-15 21 0 21t0-21" fill="#bffffa" />
      <path
        fill="url(#endpoint)"
        className="endpoint-wash"
        d="M159 181h92l37 46q8 12-10 12H132q-18 0-10-12Z"
      />
      <ellipse cx="205" cy="181" rx="46" ry="6" fill="#ffdfeb" />
      <ellipse
        className="drop-wave"
        cx="205"
        cy="181"
        rx="38"
        ry="5"
        stroke="white"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M191 118v29l-52 68M242 171h-15m28 17h-16m28 16h-15m28 17h-16"
        stroke="white"
        strokeWidth="4"
        opacity=".75"
        strokeLinecap="round"
        fill="none"
      />
    </>
  )
}

export function Polar() {
  return (
    <g transform="translate(200 150)">
      <g fill="none" stroke="#b9c8ff">
        {[34, 68, 102, 120].map((r) => (
          <circle key={r} r={r} opacity=".4" strokeDasharray={r === 120 ? '2 6' : undefined} />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            transform={'rotate(' + i * 15 + ')'}
            d="M-120 0H120"
            opacity={i % 6 === 0 ? 1 : 0.23}
            strokeWidth={i % 6 === 0 ? 2 : 1}
          />
        ))}
      </g>
      <path d="M0 0H102A102 102 0 0 0 0-102Z" fill="#96f6df" opacity=".14" />
      <path
        className="vector-route"
        pathLength="1"
        d="M102 0A102 102 0 0 0 0-102"
        fill="none"
        stroke="#ffd493"
        strokeWidth="4"
      />
      <circle cx="102" r="9" fill="#ffd493" />
      <g className="quarter-turn">
        <path d="M0 0V-102" stroke="#89ffe0" strokeWidth="5" />
        <circle cy="-102" r="11" fill="#89ffe0" stroke="#fff" strokeWidth="3" />
      </g>
      <circle r="6" fill="white" />
      <g fontSize="23" fontStyle="italic" fontWeight="600" fill="white">
        <text x="117" y="24">
          1
        </text>
        <text x="-27" y="-110">
          i
        </text>
      </g>
    </g>
  )
}

export function Compass() {
  return (
    <>
      <g fill="none" stroke="#9ffae3" strokeWidth="2">
        {[0, 1, 2, 3].map((i) => (
          <g key={i} opacity={1 - i * 0.14}>
            {[1, -1].map((sign) => (
              <g key={sign} transform={'translate(200 156) scale(1 ' + sign + ')'}>
                <path
                  d={`M-76 0C${-115 - i * 35} ${-47 - 38 * i} ${115 + i * 35} ${-47 - 38 * i} 76 0`}
                />
                <path
                  transform={'translate(0 ' + (-35.25 - 28.5 * i) + ')'}
                  d="M-6-5L3 0-6 5"
                  strokeWidth="3"
                />
              </g>
            ))}
          </g>
        ))}
      </g>
      <rect x="106" y="135" width="188" height="50" rx="8" fill="#102c37" />
      <path d="M200 130h-86q-8 0-8 8v31q0 8 8 8h86" fill="#f16855" />
      <path d="M200 130h86q8 0 8 8v31q0 8-8 8h-86" fill="#3777bc" />
      <path d="M114 134H286" stroke="white" opacity=".5" strokeWidth="3" />
      <g fill="white" fontWeight="700" fontSize="24">
        <text x="137" y="162">
          N
        </text>
        <text x="244" y="162">
          S
        </text>
      </g>
      <g transform="translate(200 63)">
        <circle r="49" fill="#f0bc66" />
        <circle r="43" fill="#fff6dc" stroke="#985834" strokeWidth="2" />
        {Array.from({ length: 24 }, (_, i) => (
          <path
            key={i}
            d={i % 3 ? 'M0-39v4' : 'M0-39v8'}
            transform={'rotate(' + i * 15 + ')'}
            stroke="#56586a"
            strokeWidth="2"
          />
        ))}
        <g className="needle-align">
          <path d="M0-9L35 0 0 9Z" fill="#e84f36" />
          <path d="M0-9L-35 0 0 9Z" fill="#254575" />
          <circle r="5" fill="#ffda83" stroke="#693a27" strokeWidth="2" />
        </g>
      </g>
    </>
  )
}

export function Foam() {
  return (
    <>
      <defs>
        <radialGradient id="soap-film" cx=".45" cy=".45" r=".56">
          <stop stopColor="#b3faff" stopOpacity="0" />
          <stop offset=".69" stopColor="#9a98ff" stopOpacity=".22" />
          <stop offset=".9" stopColor="#ffbfe7" stopOpacity=".62" />
          <stop offset="1" stopColor="#9affef" stopOpacity=".85" />
        </radialGradient>
      </defs>
      {[
        [93, 94, 40],
        [295, 77, 54],
        [328, 192, 22],
        [89, 219, 26],
        [196, 154, 91],
        [255, 232, 33],
      ].map(([x, y, r], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <g className="foam-lift" style={{ animationDelay: i * 0.11 + 's' }}>
            <g transform={'scale(' + r / 100 + ')'}>
              <circle r="98" fill="url(#soap-film)" stroke="#e4fff9" strokeWidth="2" />
              <g strokeLinecap="round" fill="none">
                <path d="M-74-29A79 79 0 0 1-20-77" stroke="white" strokeWidth="11" />
                <path d="M0-80l6 1" stroke="white" strokeWidth="9" />
                <path d="M-39 78Q16 106 65 55" stroke="#78ffef" strokeWidth="7" />
                <path d="M81-25Q91 9 79 32" stroke="#ffdd91" strokeWidth="5" />
              </g>
            </g>
          </g>
        </g>
      ))}
      <path
        fill="white"
        d="M137 24q2 20 17 21-15 1-17 21-2-20-17-21 15-1 17-21M309 130q2 14 12 16-10 2-12 16-2-14-12-16 10-2 12-16"
      />
    </>
  )
}

export function Dice() {
  return (
    <>
      <ellipse cx="195" cy="245" rx="145" ry="14" fill="#150f36" opacity=".4" />
      {[false, true].map((four, i) => (
        <g
          key={i}
          transform={four ? 'translate(264 168) rotate(16)' : 'translate(134 114) rotate(-17)'}
        >
          <g className="dice-roll" style={{ animationDelay: i * 0.22 + 's' }}>
            <rect
              x="-57"
              y="-47"
              width="114"
              height="116"
              rx="22"
              fill={four ? '#ad4057' : '#41a999'}
            />
            <rect
              x="-57"
              y="-57"
              width="114"
              height="114"
              rx="22"
              fill={four ? '#ff886e' : '#acf5d8'}
              stroke={four ? '#ffbd99' : '#ddfff5'}
              strokeWidth="3"
            />
            {(four
              ? [
                  [-26, -26],
                  [26, 26],
                  [-26, 26],
                  [26, -26],
                ]
              : [
                  [-26, 26],
                  [0, 0],
                  [26, -26],
                ]
            ).map(([x, y]) => (
              <circle key={x + ',' + y} cx={x} cy={y} r="11" fill={four ? '#782b44' : '#123d47'} />
            ))}
          </g>
        </g>
      ))}
      <path
        d="M65 187l-24 16m43 1-12 23M280 68l10-25m10 42 20-15"
        stroke="#ffda91"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </>
  )
}
