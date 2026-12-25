import * as K from './bench'
import * as M from './physics'
export default K.investigation({
  activity: 'ACT-79',
  source: 'Physics 11 §5.2',
  notes:
    'Three separate equal-area faces exchange heat with fixed reservoirs. Uniform wall, constant film coefficient and large radiative surroundings. The rates are steady-state values. A separate 1D transient uses fixed ends and nominal diffusivities.',
  fields: [
    K.whole('seconds', 'Heating time (s)', 60, 0, 1200),
    K.whole('hot', 'Block (°C)', 80, 0, 200),
    K.whole('room', 'Surroundings (°C)', 20, 0, 60),
    K.choice('wall', 'Wall', ['Foam', 'Wood', 'Glass', 'Copper']),
    K.whole('thickness', 'Wall depth (mm)', 20, 5, 80),
    K.whole('area', 'Each face (cm²)', 100, 10, 500),
    K.whole('h', 'Film coefficient (W/m² K)', 10, 1, 60),
    K.field('emissivity', 'Emissivity', 0.8, 0, 1, 0.01),
  ],
  cases: [
    ['Thin insulation', {}, 'Compare the three rates at the same temperature difference.'],
    ['Double thickness', { thickness: 40 }, 'Inspect which pathways changed.'],
  ],
  metric: 'Conduction (W)',
  predict: 'What happens to conduction when the wall thickness doubles?',
  conclude: 'Which intervention acts only on radiation?',
  view(p) {
    const profile = M.profile(p),
      r = M.transfer(p),
      rates = [r.conduction, r.convection, r.radiation]
    return {
      readings: {
        'Midpoint (°C)': K.fmt(profile[20]),
        'Conduction (W)': K.fmt(r.conduction),
        'Convection (W)': K.fmt(r.convection),
        'Radiation (W)': K.fmt(r.radiation),
        'Net outward (W)': K.fmt(r.total),
      },
      challenge: K.task(
        'Make heat enter the block without radiative exchange.',
        'Lower the block below room temperature and set emissivity to zero.',
        'A negative outward rate means inward flow.',
        p.hot < p.room && r.total < 0 && p.emissivity === 0,
      ),
      scene: (
        <div className="math-view workshop">
          <K.Scene label="Heat passing through insulation, air and empty space">
            <rect
              x="18"
              y="15"
              width="74"
              height="160"
              rx="12"
              fill={p.hot > p.room ? '#b64e32' : '#326e9b'}
            />
            <text x="55" y="102" textAnchor="middle" className="light">
              {p.hot}°C
            </text>
            <rect x="98" y="20" width={2 * p.thickness} height="44" rx="5" fill="#cfaa73" />
            {K.range(3).map((i) => (
              <path
                key={i}
                d={'M110 ' + (78 + i * 11) + 'q24 -12 48 0t48 0t48 0'}
                stroke="#679da5"
                strokeWidth="3"
                fill="none"
              />
            ))}
            <path
              d="M105 147q9 -25 18 0t18 0t18 0t18 0t18 0t18 0t18 0"
              stroke={K.orange}
              fill="none"
              strokeWidth="3"
            />
            {rates.map((v, i) => (
              <g key={i}>
                <text x="322" y={47 + i * 53}>
                  {['Wall', 'Air', 'Radiation'][i]}
                </text>
                {v !== 0 && (
                  <K.Arrow
                    x={v > 0 ? 265 : 311}
                    u={v > 0 ? 311 : 265}
                    y={42 + i * 53}
                    v={42 + i * 53}
                  />
                )}
              </g>
            ))}
            <K.Handle
              label="Insulation"
              x={98 + 2 * p.thickness}
              y={42}
              move={(x) => ({ thickness: (x - 98) / 2 })}
            />
            <K.Rail label="Block °C" name="hot" value={p.hot} min={0} max={200} />
          </K.Scene>
          <K.Meter
            items={[
              ['Wall W', r.conduction],
              ['Air W', r.convection],
              ['Radiant W', r.radiation],
            ]}
          />
          <K.Actions
            items={[
              ['Equilibrate', { hot: p.room }],
              ['Still air', { h: 4 }],
              ['Fan on', { h: 45 }],
            ]}
          />
          <strong>From cold start to steady flow</strong>
          <p>
            The wall starts at room temperature. Hold its ends at the two temperatures and observe
            how quickly the centre responds. The power readings above describe the final steady
            state.
          </p>
          <K.Scene label="Temperature across the slab" height={140}>
            {profile.map((v, i) => (
              <rect
                key={i}
                x={15 + 10 * i}
                y="13"
                width="10.3"
                height="48"
                fill={
                  'hsl(' + (210 - 200 * Math.min(1, v / Math.max(1, p.room, p.hot))) + ' 60% 50%)'
                }
              />
            ))}
            <text x="15" y="82">
              {p.hot} °C
            </text>
            <text x="220" y="82" textAnchor="middle">
              {K.fmt(profile[20])} °C
            </text>
            <text x="425" y="82" textAnchor="end">
              {p.room} °C
            </text>
            <K.Rail label="Time s" name="seconds" value={p.seconds} min={0} max={1200} y={115} />
          </K.Scene>
          <K.Play
            name="Heat diffusion"
            value={p.seconds}
            param="seconds"
            end={1200}
            step={1}
            duration={15}
          />
          <K.Chart
            title="Wall temperature (°C)"
            xLabel="Depth (mm)"
            x={[0, p.thickness]}
            y={[Math.min(p.hot, p.room) - 5, Math.max(p.hot, p.room) + 5]}
            lines={[
              { name: 'Now', points: profile.map((v, i) => [(p.thickness * i) / 40, v]) },
              {
                name: 'Steady state',
                dash: '4 4',
                color: K.violet,
                points: [
                  [0, p.hot],
                  [p.thickness, p.room],
                ],
              },
            ]}
          />
          <K.Trend
            title="Outward power (W)"
            axis="Block temperature (°C)"
            max={200}
            value={p.hot}
            set={['Heat block', 'hot']}
            curves={[
              ['Wall', (x) => M.transfer(p, x).conduction],
              ['Air', (x) => M.transfer(p, x).convection],
              ['Radiation', (x) => M.transfer(p, x).radiation],
            ]}
          />
          <K.Formula tex="P_r=\varepsilon\sigma A(T^4-T_s^4)" />
          <K.Explain title="Connect the model" tex={'P_c=kA\\Delta T/L,\\quad P_h=hA\\Delta T'}>
            The same temperature difference is spread over twice the distance. The other two faces
            are unchanged. Radiation uses absolute temperatures.
          </K.Explain>
        </div>
      ),
    }
  },
})
