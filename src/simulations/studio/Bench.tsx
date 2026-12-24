import { Actions, Explain, Formula, Handle, Scene, Trend, fmt, type Inputs } from './kit'
import { dielectric } from './physics'
import { bottle } from './chemistry'
export function Plates({ p }: { p: Inputs }) {
  const r = dielectric(p),
    isolated = p.study === 2
  return (
    <div className="math-view">
      <strong>{isolated ? 'Disconnected · charge fixed' : 'Connected · voltage fixed'}</strong>
      <p>
        Each trial starts with one air capacitor at {fmt(p.volts)} V. Drag the slab between the
        plates. The circuit and elapsed time controls apply in RC mode.
      </p>
      <Scene label="Dielectric sliding between charged plates" height={238}>
        <path d="M95 50H40V101M40 136V188H95" fill="none" stroke="#35656a" strokeWidth="4" />
        <path
          d={isolated ? 'M40 101L17 126' : 'M40 101V112M21 112H59M29 124H51M40 124V136'}
          stroke="#35656a"
          strokeWidth="4"
        />
        <rect
          x={95}
          y="58"
          width={p.fill * 2.95}
          height="122"
          rx="3"
          fill="#bba5ef"
          opacity=".75"
        />
        {[0, 1].map((i) => (
          <g key={i}>
            <rect
              x="95"
              y={i ? 180 : 42}
              width="295"
              height="16"
              fill={i ? '#305f85' : '#ab4a36'}
              rx="4"
            />
            {Array.from({ length: Math.round(4 + (14 * r.q) / (r.air * p.volts * 10)) }, (_, k) => (
              <text
                key={k}
                textAnchor="middle"
                x={104 + (k * 275) / (Math.round(4 + (14 * r.q) / (r.air * p.volts * 10)) - 1)}
                y={i ? 216 : 31}
              >
                {i ? '−' : '+'}
              </text>
            ))}
          </g>
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <path
            key={i}
            d={'M' + (115 + 42 * i) + ' 78v76m-5 -8l5 8 5 -8'}
            stroke="#116459"
            strokeWidth={1 + (2 * r.v) / p.volts}
            fill="none"
          />
        ))}
        <Handle
          label="Slab insertion"
          x={95 + 2.95 * p.fill}
          y={119}
          move={(x) => ({ fill: (x - 95) / 2.95 })}
        />
      </Scene>
      <small>
        {fmt(p.fill)}% filled · signs show relative free charge. Arrow thickness tracks field
        strength.
      </small>
      <Actions
        items={[
          [isolated ? 'Repeat connected' : 'Repeat isolated', { study: isolated ? 1 : 2 }],
          ['Withdraw slab', { fill: 0 }],
          ['Halfway in', { fill: 50 }],
          ['Fully insert', { fill: 100 }],
          ['Return to RC circuit', { study: 0 }],
        ]}
      />
      <Trend
        title="Plate voltage (V)"
        axis="Insertion (%)"
        max={100}
        value={p.fill}
        curves={[
          [isolated ? 'Isolated' : 'Connected', (x) => dielectric(p, x / 100).v],
          [isolated ? 'Connected' : 'Isolated', (x) => dielectric(p, x / 100, !isolated).v],
        ]}
        set={['Slide slab', 'fill']}
      />
      <Formula tex={'C=C_0[1+f(\\kappa-1)]=' + fmt(r.c) + '\\,\\mathrm{nF}'} />
      <Explain title="Check charge and energy" tex="Q=CV,\\quad E=V/d,\\quad U=QV/2">
        With air the charge is {fmt(r.air * p.volts)} nC.{' '}
        {isolated
          ? 'The same free charge now produces a smaller voltage when capacitance increases.'
          : 'The source supplies extra charge as the capacitance increases.'}{' '}
        Stored energy changes by {fmt(r.delta)} nJ. Each setup starts from the same charged air
        capacitor.
      </Explain>
    </div>
  )
}
export function Bottle({ p }: { p: Inputs }) {
  const r = bottle(p)
  return (
    <div className="math-view">
      <strong>Sealed bottle · day {p.incubation} of 5</strong>
      <p>
        Mix {p.percent}% sample with oxygenated dilution water and incubate in the dark. Compare
        dissolved oxygen with the starting bottle.
      </p>
      <Scene label="Oxygen remaining in starting and incubated bottles" height={226}>
        {[r.start, r.remaining].map((v, i) => (
          <g key={i} transform={'translate(' + (119 + 202 * i) + ' 0)'}>
            <path
              d="M-24 26V46L-51 70V173Q-51 184 -40 184H40Q51 184 51 173V70L24 46V26Z"
              fill="white"
              stroke="#4a7275"
              strokeWidth="3"
            />
            <rect x="-30" y="15" width="60" height="15" rx="4" fill="#284a57" />
            <rect x="-48" y="73" width="96" height="103" rx="5" fill="#d4e8f8" />
            {Array.from({ length: Math.round(v * 3) }, (_, j) => (
              <circle
                key={j}
                cx={-37 + 15 * (j % 6)}
                cy={86 + 15 * Math.floor(j / 6)}
                r="4"
                fill="#25769c"
              />
            ))}
            <text textAnchor="middle" y="60">
              {i ? 'End' : 'Start'}
            </text>
            <text textAnchor="middle" y="208">
              {fmt(v)} mg/L
            </text>
          </g>
        ))}
      </Scene>
      <Actions
        items={[
          ['New bottle', { incubation: 0 }],
          ['Next day', { incubation: p.incubation + 1 }],
          ['Day five', { incubation: 5 }],
          ['Undiluted', { percent: 100 }],
          ['Quarter sample', { percent: 25 }],
          ['Return to pond', { study: 0 }],
        ]}
      />
      <Trend
        title="Dissolved oxygen (mg/L)"
        axis="Sealed days"
        max={5}
        value={p.incubation}
        discrete
        curves={[['Bottle', (day) => bottle(p, day).remaining]]}
        set={['Inspect day', 'incubation']}
      />
      {r.remaining === 0 ? (
        <p role="alert">
          Oxygen ran out. The loss only sets a lower bound. Reduce the sample fraction and repeat.
        </p>
      ) : r.bod === null ? (
        <p>Wait until day five to report the result.</p>
      ) : (
        <Formula
          tex={
            '\\mathrm{BOD}_5=\\frac{' +
            fmt(r.start) +
            '-' +
            fmt(r.remaining) +
            '}{' +
            fmt(p.percent / 100) +
            '}=' +
            fmt(r.bod) +
            '\\,\\mathrm{mg/L}'
          }
        />
      )}
      <Explain title="Why divide by the fraction?">
        The measured loss belongs to the mixture. Only the sample contributes demand. The blank
        starts at 9 mg/L with no demand. Each day consumes up to 22% of remaining demand. Pond
        nutrient and aeration settings do not affect this simplified bottle model.
      </Explain>
    </div>
  )
}
