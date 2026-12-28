import { Sunset, Flask, Polar, Compass, Foam, Dice } from './FeaturedExperiments'
// All artwork shares a 400 × 320 canvas. Keep the lower edge clear for navigation.
function Stars() {
  return (
    <g fill="#fff6da">
      {Array.from({ length: 48 }, (_, i) => (
        <circle
          key={i}
          cx={(i * 157) % 431}
          cy={(i * i * 13) % 257}
          r={i % 3 === 0 ? 1.7 : 0.85}
          opacity=".7"
        />
      ))}
      {[
        [66, 85],
        [310, 38],
        [352, 160],
        [115, 222],
      ].map(([x, y]) => (
        <path
          key={x}
          d="M0 -11Q1 -1 8 0Q1 1 0 11Q-1 1 -8 0Q-1 -1 0 -11"
          transform={'translate(' + x + ' ' + y + ')'}
        />
      ))}
    </g>
  )
}

const orbitRatio = 0.49

function Orbits() {
  return (
    <>
      <Stars />
      <defs>
        <radialGradient id="sun">
          <stop stopColor="#fffce0" />
          <stop offset=".8" stopColor="#ffc884" />
          <stop offset="1" stopColor="#ff845b" />
        </radialGradient>
        <radialGradient id="world" cx=".2" cy=".26" r=".8">
          <stop stopColor="#b9fff4" />
          <stop offset=".48" stopColor="#55c6cf" />
          <stop offset=".8" stopColor="#3871aa" />
          <stop offset="1" stopColor="#211e55" />
        </radialGradient>
      </defs>
      <g transform="translate(195 141) rotate(-22)">
        {[78, 142, 216].map((r) => (
          <ellipse
            key={r}
            rx={r}
            ry={r * orbitRatio}
            stroke="#c1ccff"
            strokeOpacity=".55"
            strokeWidth="1.6"
            fill="none"
          />
        ))}
        <circle r="58" fill="#ffbc77" opacity=".09" />
        <circle r="45" fill="#ffbc77" opacity=".17" />
        <circle r="33" fill="url(#sun)" />
        {/* Undo the rotation before reversing the path's vertical compression. */}
        <g transform={`scale(1 ${orbitRatio})`}>
          <g className="planet-sweep">
            <g transform="translate(142)">
              <g className="planet-counterturn">
                <g transform={`scale(1 ${1 / orbitRatio})`}>
                  <circle r="38" fill="url(#world)" />
                  <path
                    d="M-32 -19Q-16 -6 7 -13T34 -11M-36 -6Q-18 6 1 0T36 1M-26 21Q-12 26 5 19"
                    stroke="#edfffb"
                    strokeLinecap="round"
                    strokeWidth="5"
                    opacity=".38"
                    fill="none"
                  />
                </g>
              </g>
            </g>
          </g>
        </g>
        <circle cx="-78" r="10" fill="#ec947f" />
        <circle cy="-106" r="12" fill="#b8afff" />
      </g>
      <path
        d="M-110 800V286L14 239L52 251L131 211L209 274L259 248L320 260L600 172V800"
        fill="#29295b"
      />
      <path d="M-110 800V303L95 264L160 275L300 222L600 274V800" fill="#161c43" />
    </>
  )
}

function Indicators() {
  return (
    <>
      <circle cx="248" cy="132" r="118" fill="#fff5ca" opacity=".72" />
      <g fill="#398370">
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d="M318 249Q250 170 318 39Q365 150 318 249"
            transform={'rotate(' + (i * 23 - 42) + ' 318 249)'}
            opacity={0.25 + i * 0.13}
          />
        ))}
      </g>
      <path d="M-200 238H600V800H-200" fill="#567665" />
      <path d="M-200 257H600V800H-200" fill="#305952" />
      <ellipse cx="194" cy="248" rx="143" ry="11" fill="#173736" opacity=".46" />
      {['#ec6185', '#8256c8', '#179ca3'].map((color, i) => (
        <g
          key={color}
          transform={
            'translate(' +
            (78 + i * 92) +
            ' ' +
            (i === 1 ? 27 : 67) +
            ') scale(' +
            (i === 1 ? 1 : 0.81) +
            ')'
          }
        >
          <path
            d="M-25 0H25V71L76 181Q88 214 54 217H-54Q-88 214 -76 181L-25 71Z"
            fill="#effffdaa"
            stroke="#fafff8"
            strokeWidth="5"
          />
          <path
            d="M-38 113Q-24 103 0 113T38 113L70 184Q80 210 51 210H-51Q-80 210 -70 184Z"
            fill={color}
          />
          <path
            d="M-60 191L-23 104M-12 20V64"
            stroke="#fff"
            opacity=".62"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path d="M30 138H49M38 158H58M47 178H67" stroke="white" strokeWidth="3" />
          <rect x="-33" y="-2" width="66" height="14" rx="7" fill="#f7fffa" />
          {[0, 1, 2, 3].map((j) => (
            <circle
              key={j}
              className="fizz"
              style={{ animationDelay: j * 0.29 + i * 0.2 + 's' }}
              cx={j % 2 ? 16 : -9}
              cy={181 - j * 19}
              r={j + 4}
              fill="#fff"
              opacity=".6"
            />
          ))}
        </g>
      ))}
    </>
  )
}

function Vectors() {
  return (
    <>
      <defs>
        <pattern id="ripples" width="52" height="33" patternUnits="userSpaceOnUse">
          <path
            d="M5 10q6 5 12 0t12 0"
            stroke="#c1ffff"
            strokeWidth="2"
            opacity=".42"
            fill="none"
          />
        </pattern>
      </defs>
      <rect x="-50" y="-300" width="700" height="1100" fill="url(#ripples)" />
      {[
        [73, 206, 1],
        [295, 209, 0.66],
        [292, 80, 1.2],
      ].map(([x, y, k]) => (
        <g key={x} transform={'translate(' + x + ' ' + y + ') scale(' + k + ')'}>
          <ellipse rx="78" ry="38" fill="#7ce2d2" opacity=".55" />
          <path d="M-59 0Q-52 -22 -14 -22T52 -12Q83 9 26 22T-59 0" fill="#ffda9b" />
          <ellipse cy="-6" rx="41" ry="16" fill="#7dbe76" />
          <path d="M-18 -5Q-9 -27 -26 -46" stroke="#855d3e" strokeWidth="6" fill="none" />
          <path
            d="M-26 -46Q-58 -63 -62 -29Q-45 -42 -26 -46Q-11 -69 10 -43L-24 -45Q2 -39 -6 -18Z"
            fill="#105e55"
          />
        </g>
      ))}
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M80 207H295V84" stroke="#145162" strokeWidth="6" strokeDasharray="4 12" />
        <path
          className="vector-route"
          pathLength="1"
          d="M80 207L295 84"
          stroke="#fff4cc"
          strokeWidth="6"
        />
        <path d="M274 81L295 84L287 105" stroke="#fff4cc" strokeWidth="6" />
      </g>
      <circle cx="80" cy="207" r="9" fill="#fff" />
      <path d="M299 76V7" stroke="#174c4f" strokeWidth="5" />
      <path d="M301 7L349 20L301 33Z" fill="#fc6249" />
      <g transform="translate(156 94) rotate(14)">
        <path d="M-32 0H33L21 15H-19Z" fill="#cb563a" />
        <path d="M-26 -4H0V-46ZM5 -38V-4H26Z" fill="ivory" />
      </g>
    </>
  )
}

function Molecule() {
  // Methanol, shown as a stylised ball-and-stick model.
  const atoms = [
    [251, 114, 317, 167, 24],
    [141, 157, 69, 81, 25],
    [141, 157, 80, 221, 29],
    [141, 157, 186, 239, 27],
    [141, 157, 251, 114, 49],
    [141, 157, 141, 157, 52],
  ]
  return (
    <>
      <defs>
        {['#e9faff', '#ff6957', '#51497c'].map((c, i) => (
          <radialGradient key={c} id={'atom' + i} cx=".29" cy=".25" r=".79">
            <stop stopColor="white" />
            <stop offset=".37" stopColor={c} />
            <stop offset="1" stopColor={['#85accc', '#962245', '#181737'][i]} />
          </radialGradient>
        ))}
      </defs>
      <g fill="none" stroke="#ffe8e9" strokeWidth="2" opacity=".5">
        {[79, 117, 155].map((r) => (
          <ellipse key={r} transform="rotate(28 182 147)" cx="182" cy="147" rx={r * 1.4} ry={r} />
        ))}
      </g>
      <Stars />
      <g className="assemble">
        {atoms.map(([x, y, u, v]) => (
          <path
            key={u}
            d={'M' + x + ' ' + y + 'L' + u + ' ' + v}
            stroke="#d2bbde"
            strokeWidth="17"
          />
        ))}
        {atoms.map(([, , x, y, r], i) => (
          <circle key={x} cx={x} cy={y} r={r} fill={'url(#atom' + Math.max(0, i - 3) + ')'} />
        ))}
      </g>
    </>
  )
}

function Conics() {
  return (
    <>
      <defs>
        <pattern id="draft" width="26" height="26" patternUnits="userSpaceOnUse">
          <path d="M0 26V0H26" stroke="white" strokeOpacity=".28" fill="none" />
        </pattern>
        <linearGradient id="cone">
          <stop stopColor="#66dbf7" />
          <stop offset=".45" stopColor="#ccf6ff" />
          <stop offset="1" stopColor="#478ed9" />
        </linearGradient>
      </defs>
      <rect x="-80" y="-300" width="700" height="1100" fill="url(#draft)" />
      <path d="M190 0V280M28 243H360" stroke="white" strokeDasharray="7 7" opacity=".64" />
      <path
        d="M190 22L76 243A114 25 0 0 0 304 243Z"
        fill="url(#cone)"
        fillOpacity=".77"
        stroke="#e3fbff"
        strokeWidth="2"
      />
      <ellipse cx="190" cy="243" rx="114" ry="25" stroke="#efffff" strokeWidth="2" fill="none" />
      <g className="slice-plane">
        <path
          d="M36 150L292 84L356 127L100 193Z"
          fill="#ff9b61"
          fillOpacity=".76"
          stroke="#ffe1ac"
          strokeWidth="2"
        />
        <ellipse
          cx="180"
          cy="138"
          rx="63"
          ry="19"
          transform="rotate(-15 180 138)"
          stroke="#fffde6"
          strokeWidth="5"
          fill="#ff664d"
        />
      </g>
      <circle cx="190" cy="22" r="6" fill="#fff" />
    </>
  )
}

function Harbour() {
  return (
    <>
      <circle cx="291" cy="89" r="59" fill="#fff3c9" />
      <path d="M-100 165L53 104L130 146L232 96L302 137L500 78V210H-100" fill="#587b98" />
      <path d="M222 175L292 145L330 150L455 95V192" fill="#244663" />
      <path d="M305 151L311 72H331L337 151" fill="ivory" />
      <path d="M308 114H334L336 132H306M309 91H333V103H309" fill="#db5840" />
      <path d="M304 74H338M308 56L321 47L334 56Z" stroke="#25374d" fill="#25374d" strokeWidth="5" />
      <path d="M313 71V57H329V71" fill="#ffcc57" stroke="#25374d" strokeWidth="3" />
      <path d="M-100 170Q26 145 160 172T466 152V800H-100" fill="#206285" />
      <g className="buoy-bob">
        <path d="M161 106V46" stroke="#272d49" strokeWidth="7" />
        <path d="M164 45L229 61L164 77Z" fill="#f35436" />
        <circle cx="161" cy="172" r="73" fill="#fff5d5" />
        <path
          d="M96 139A73 73 0 0 1 226 139Q161 126 96 139M88 171Q161 155 234 171A73 73 0 0 1 88 171"
          fill="#ff663e"
        />
        <path
          d="M132 115Q117 123 112 133"
          fill="none"
          stroke="#ffbe87"
          strokeWidth="8"
          strokeLinecap="round"
        />
      </g>
      <path d="M-100 181Q0 165 106 184T320 183T530 185V800H-100" fill="#28adc3" opacity=".88" />
      <path
        d="M42 177Q145 203 245 186T421 175M99 224H199M236 210H291M43 249H112"
        fill="none"
        stroke="#b2fafa"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M52 69Q63 65 69 75Q77 63 87 68M95 40Q104 37 110 45Q114 37 122 40"
        fill="none"
        stroke="#32455f"
        strokeWidth="4"
      />
    </>
  )
}

function Spectra() {
  // Visible Balmer lines, spaced by wavelength.
  const lines = [
    [410, '#ae8aff'],
    [434, '#788cff'],
    [486, '#5df6ff'],
    [656, '#ff695f'],
  ] as const
  return (
    <>
      <Stars />
      <g transform="rotate(-11 193 144)">
        <rect
          x="36"
          y="105"
          width="312"
          height="139"
          rx="19"
          fill="#100f30"
          stroke="#cdbbf5"
          strokeWidth="3"
        />
        {lines.map(([nm, color], i) => (
          <g
            key={nm}
            className="balmer"
            style={{ animationDelay: i * 0.21 + 's' }}
            transform={'translate(' + (nm - 350) + ' 0)'}
          >
            {[32, 16, 6].map((w, j) => (
              <rect
                key={w}
                x={-w / 2}
                y="121"
                width={w}
                height="107"
                rx="3"
                fill={color}
                opacity={[0.09, 0.21, 1][j]}
              />
            ))}
          </g>
        ))}
        <rect x="56" y="53" width="272" height="33" rx="16" fill="#f77cd4" />
        <rect x="65" y="62" width="250" height="12" rx="6" fill="#ffedf7" />
        {[52, 304].map((x) => (
          <g key={x}>
            <rect x={x} y="47" width="27" height="45" rx="5" fill="#9790c6" />
            <rect x={x + 5} y="51" width="17" height="11" rx="3" fill="#e1e2ff" />
          </g>
        ))}
      </g>
    </>
  )
}

function Summit() {
  return (
    <>
      <circle cx="260" cy="104" r="80" fill="#ffda9a" />
      <path d="M-100 232L84 99L176 175L307 96L550 190V460H-100" fill="#b37379" />
      <path d="M-100 285L107 153L216 46L389 239L520 192V800H-100" fill="#784658" />
      <path d="M216 46L198 124L269 232L389 239" fill="#ad5b56" />
      <path d="M133 128L216 46L294 133L237 104L216 119L195 95Z" fill="#fff2d9" />
      <path d="M-100 223L55 186L168 234L327 198L480 230V800H-100" fill="#3e354b" />
      <path d="M-100 245L113 258L290 227L530 258V800H-100" fill="#212c42" />
      <path
        d="M64 219L216 46L334 219Z"
        fill="#f8c251"
        fillOpacity=".18"
        stroke="#ffefab"
        strokeWidth="4"
        strokeLinejoin="round"
        pathLength="1"
        className="vector-route"
      />
      <path
        d="M116 219A52 52 0 0 0 98 180M283 219A51 51 0 0 1 305 177"
        fill="none"
        stroke="#ffefab"
        strokeWidth="4"
      />
      {[
        [64, 219],
        [216, 46],
        [334, 219],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="8" stroke="#fffbe6" strokeWidth="4" fill="#e56538" />
      ))}
    </>
  )
}

function Wheel() {
  return (
    <>
      <Stars />
      <path
        d="M-120 226H46V195H83V254H180V202H283V164H319V212H356V194H481V800H-120"
        fill="#503e78"
      />
      <path d="M120 282L186 139L252 282" fill="none" stroke="#291e4c" strokeWidth="16" />
      <g className="fair-wheel">
        {[112, 98].map((r) => (
          <circle key={r} cx="186" cy="139" r={r} fill="none" stroke="#ffcd9a" strokeWidth="4" />
        ))}
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i * Math.PI) / 6
          const x = 186 + 112 * Math.cos(angle),
            y = 139 + 112 * Math.sin(angle)
          return (
            <g key={i}>
              <path d={'M186 139L' + x + ' ' + y} stroke="#ffe9cd" strokeWidth="2" />
              <g transform={'translate(' + x + ' ' + y + ')'}>
                <g className="gondola">
                  <path d="M-11 11L0 -3L11 11" stroke="#342456" strokeWidth="3" fill="none" />
                  <path
                    d="M-16 9H16L12 26H-12Z"
                    fill={['#ff816f', '#ffe29d', '#7ce8dc'][i % 3]}
                    stroke="#412b62"
                    strokeWidth="3"
                  />
                  <circle r="4" fill="ivory" />
                </g>
              </g>
            </g>
          )
        })}
      </g>
      <circle cx="186" cy="139" r="16" fill="#ff895e" stroke="#ffe1bd" strokeWidth="5" />
      <path d="M-100 274H500V800H-100" fill="#241f44" />
    </>
  )
}

function Lattice() {
  return (
    <>
      <defs>
        <radialGradient id="lattice-pearl" cx=".27" cy=".26" r=".78">
          <stop stopColor="white" />
          <stop offset=".5" stopColor="#acfff2" />
          <stop offset="1" stopColor="#41879b" />
        </radialGradient>
      </defs>
      <Stars />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={'translate(' + (162 + i * 26) + ' ' + (218 - i * 72) + ')'}>
          <g className="crystal-layer" style={{ animationDelay: i * 0.38 + 's' }}>
            {i < 2 &&
              [-1, 0, 1].map((x) =>
                [-1, 0, 1].map((y) => (
                  <path
                    key={x + ',' + y}
                    d={'M' + (x - y) * 56 + ' ' + (x + y) * 22 + 'l26 -72'}
                    stroke="#aff7f3"
                    strokeWidth="4"
                  />
                )),
              )}
            <path
              d="M0 -44L112 0L0 44L-112 0ZM-56 -22L56 22M56 -22L-56 22"
              stroke="#eafffb"
              strokeWidth="4"
              fill="#97fff7"
              fillOpacity=".15"
            />
            {[-1, 0, 1].map((x) =>
              [-1, 0, 1].map((y) => (
                <circle
                  key={x + ',' + y}
                  cx={(x - y) * 56}
                  cy={(x + y) * 22}
                  r="14"
                  fill="url(#lattice-pearl)"
                />
              )),
            )}
          </g>
        </g>
      ))}
    </>
  )
}

function MatrixGrid() {
  return (
    <>
      <defs>
        <pattern id="matrix-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M0 32V0H32" stroke="#fff" strokeOpacity=".28" fill="none" />
        </pattern>
      </defs>
      <rect x="-80" y="-300" width="700" height="1100" fill="url(#matrix-grid)" />
      <path d="M96 224V32M24 224H370" stroke="#ccf4ee" strokeWidth="3" fill="none" />
      <path
        d="M96 224V64H256V224Z"
        strokeDasharray="6 6"
        stroke="#ffeacf"
        strokeWidth="3"
        fill="none"
      />
      <g className="matrix-shear">
        {Array.from({ length: 25 }, (_, i) => (
          <rect
            key={i}
            width="29"
            height="29"
            x={98 + (i % 5) * 32}
            y={66 + Math.floor(i / 5) * 32}
            fill={
              ['#ff9372', '#ffc77f', '#98ecda', '#51baba', '#fcead5'][
                (i * 3 + Math.floor(i / 5)) % 5
              ]
            }
          />
        ))}
        <path d="M96 64V224H256" fill="none" stroke="white" strokeWidth="5" />
      </g>
    </>
  )
}

const artwork = {
  sunset: Sunset,
  flask: Flask,
  polar: Polar,
  compass: Compass,
  foam: Foam,
  dice: Dice,
  harbour: Harbour,
  spectra: Spectra,
  summit: Summit,
  fair: Wheel,
  lattice: Lattice,
  mosaic: MatrixGrid,
  garden: Indicators,
  islands: Vectors,
  night: Orbits,
  studio: Molecule,
  blueprint: Conics,
}
export default function FeatureArt({ theme }: { theme: keyof typeof artwork }) {
  const Scene = artwork[theme]
  return <Scene />
}
