import * as K from '../studio/kit'
import * as M from './chemistry'

function display(p: K.Inputs) {
  const r = M.photo(p),
    t = p.phase / 100,
    u = Math.max(0, (t - 0.35) / 0.65),
    distance = M.electronDistance(r.k, p.bias, u)

  return {
    scene: (
      <div className="math-view">
        <K.Scene label="Photon packets hit a metal and electrons approach a collector">
          {[130, 382].map((x, i) => (
            <rect
              key={x}
              x={x}
              y="40"
              width="14"
              height="151"
              rx="5"
              fill={i ? K.orange : K.violet}
            />
          ))}
          {Array.from({ length: Math.ceil(p.flux / 10) }, (_, i) => (
            <g key={i} transform={'translate(0 ' + (51 + i * 14) + ')'}>
              {t < 0.35 ? (
                <path
                  transform={'translate(' + (15 + t * 268) + ' 0)'}
                  d="M0 0q5 -9 10 0t10 0"
                  fill="none"
                  stroke={p.wave < 500 ? K.violet : K.orange}
                  strokeWidth="3"
                />
              ) : (
                r.emitted && <circle cx={144 + 238 * distance} r="4" fill={K.green} />
              )}
            </g>
          ))}
          <text x="130" y="219" textAnchor="middle">
            Emitter
          </text>
          <text x="380" y="219" textAnchor="middle">
            Collector
          </text>
        </K.Scene>
        <K.Scene
          label="Photon energy, extraction threshold and opposing barrier in electron volts"
          height={120}
        >
          <text x="20" y="19">
            Photon energy · {K.fmt(r.photon)} eV
          </text>
          <rect x="24" y="34" width={r.photon * 59} height="14" rx="6" fill={K.violet} />
          <rect x="24" y="59" width={p.work * 59} height="14" rx="6" fill={K.orange} />
          <K.Handle
            x={24 + p.work * 59}
            y={66}
            label="Extraction energy"
            move={(x) => ({ work: (x - 24) / 59 })}
          />
          <text x="20" y="102">
            Drag the work function · {p.work} eV
          </text>
        </K.Scene>
        <K.Play name="Pulse" param="phase" value={p.phase} end={100} step={1} />
        <K.Explain title="From one photon to the collector" tex="K_{arrival}=hf-\phi-eV">
          A photon must first pay the work function. A retarding field then slows the electron.{' '}
          {r.collected
            ? 'The fastest arriving electron has ' + K.fmt(r.k - p.bias) + ' eV.'
            : 'No electrons reach the collector at this setting.'}{' '}
          The animation normalizes each flight to the same duration.
        </K.Explain>
        <K.Trend
          title="Energy (eV)"
          axis="Wavelength (nm)"
          min={200}
          max={800}
          value={p.wave}
          curves={[
            ['Maximum kinetic', (w) => M.photo(p, w).k],
            ['Opposing barrier', () => p.bias],
          ]}
          set={['Tune light', 'wave']}
        />
      </div>
    ),
    readings: {
      'Photon energy (eV)': K.fmt(r.photon),
      'Threshold (nm)': K.fmt(r.cutoff),
      'Stopping potential (V)': K.fmt(r.k),
      Outcome: !p.flux
        ? 'Dark'
        : !r.emitted
          ? 'Below or at threshold'
          : r.collected
            ? 'Collected'
            : 'Stopped',
    },
    challenge: K.task(
      'Eject electrons with ultraviolet light but prevent collection.',
      'Try 300 nm and oppose the beam with at least the stopping voltage.',
      'The electric field removes the kinetic energy gained above the work function.',
      p.wave < 380 && r.emitted && !r.collected,
    ),
  }
}
const lab = K.investigation({
  activity: 'ACT-67',
  source: 'Chemistry 11 Unit 1 · Photon energy and stopping voltage',
  notes:
    'Single-photon model. Only the fastest electrons are shown, with a strict positive energy threshold. Flux controls packet count. The schematic does not predict current.',
  fields: [
    K.whole('wave', 'Wavelength (nm)', 400, 200, 800),
    K.field('work', 'Work function (eV)', 2.3, 1.5, 5.5, 0.1),
    K.whole('flux', 'Photon flux (%)', 50, 0, 100),
    K.field('bias', 'Retarding voltage (V)', 0, 0, 5, 0.1),
    { ...K.field('phase', 'Pulse progress (%)', 30, 0, 100, 1), sceneStep: 0.01 },
  ],
  cases: [
    ['Violet beam', {}, 'Compare photon energy with the work function. Look for collection.'],
    [
      'Red beam',
      { wave: 650 },
      'Check whether the red photons can eject electrons at the same flux.',
    ],
  ],
  metric: 'Photon energy (eV)',
  predict: 'Can brighter red light overcome a frequency threshold?',
  conclude: 'Compare the effects of intensity and wavelength on maximum kinetic energy.',
  view: (p) => display(p),
})
export default lab
