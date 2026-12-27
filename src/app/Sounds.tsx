import { ParameterSlider } from '../framework/ParameterSlider'
import { SubjectMark } from '../components/SubjectMark'
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { subjects, type Subject } from '../simulations/catalogue'

type Cue = Subject | 'favorite' | 'complete'
type Channel = { context: AudioContext; output: GainNode }

// Short non-musical transients. Each pulse fades to silence before its source stops.
function effect({ context, output }: Channel, cue: Cue) {
  const now = context.currentTime
  function pulse(
    delay: number,
    duration: number,
    from: number,
    to: number,
    peak: number,
    type: OscillatorType = 'sine',
  ) {
    const start = now + delay
    const source = context.createOscillator()
    const envelope = context.createGain()
    source.type = type
    source.frequency.setValueAtTime(from, start)
    source.frequency.exponentialRampToValueAtTime(to, start + duration)
    envelope.gain.setValueAtTime(0, start)
    envelope.gain.linearRampToValueAtTime(peak, start + 0.004)
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration)
    source.connect(envelope).connect(output)
    source.start(start)
    source.stop(start + duration + 0.01)
  }
  switch (cue) {
    case 'P': // Damped impacts
      pulse(0, 0.13, 320, 89, 0.56)
      pulse(0.12, 0.08, 390, 120, 0.26)
      break
    case 'C': // Rising bubbles
      pulse(0, 0.12, 435, 1260, 0.33)
      pulse(0.083, 0.09, 680, 1720, 0.24)
      break
    case 'M': // Two light drafting clicks
      pulse(0, 0.05, 1190, 380, 0.26, 'triangle')
      pulse(0.068, 0.045, 1580, 530, 0.22, 'triangle')
      break
    case 'favorite':
      pulse(0, 0.09, 650, 1130, 0.24)
      break
    case 'complete':
      pulse(0, 0.31, 390, 1370, 0.38)
      pulse(0.064, 0.26, 1040, 1850, 0.13)
  }
}

type Controls = {
  enabled: boolean
  volume: number
  error: boolean
  toggle: () => void
  adjust: (level: number) => void
  play: (cue: Cue) => void
}
const SoundContext = createContext<Controls | null>(null)
export function useSounds() {
  const value = useContext(SoundContext)
  if (!value) throw new Error('Missing sound provider')
  return value
}
function release(channel: Channel) {
  channel.output.disconnect()
  void channel.context.close().catch(() => {})
}

export function SoundProvider({ children }: { children: ReactNode }) {
  const channel = useRef<Channel | null>(null)
  const [enabled, setEnabled] = useState(false)
  const [volume, setVolume] = useState(35)
  const [error, failed] = useState(false)
  const last = useRef(-Infinity)
  useEffect(
    () => () => {
      if (channel.current) release(channel.current)
      channel.current = null
    },
    [],
  )
  useEffect(() => {
    if (!error) return
    const timer = window.setTimeout(() => failed(false), 5000)
    return () => window.clearTimeout(timer)
  }, [error])
  function mute() {
    const current = channel.current
    channel.current = null
    setEnabled(false)
    if (current) release(current)
  }
  function play(cue: Cue) {
    const active = channel.current
    if (!active || document.hidden || active.context.currentTime - last.current < 0.09) return
    try {
      if (active.context.state === 'suspended') {
        void active.context.resume().catch(() => {
          if (active === channel.current) {
            mute()
            failed(true)
          }
        })
      }
      effect(active, cue)
      last.current = active.context.currentTime
    } catch {
      mute()
      failed(true)
    }
  }
  function toggle() {
    if (channel.current) {
      mute()
      return
    }
    try {
      // Only a deliberate opt-in creates audio resources. Never resume on page load.
      const context = new AudioContext()
      const output = context.createGain()
      output.gain.value = volume / 100
      output.connect(context.destination)
      channel.current = { context, output }
      last.current = -Infinity
      failed(false)
      setEnabled(true)
      play('favorite')
    } catch {
      mute()
      failed(true)
    }
  }
  function adjust(level: number) {
    setVolume(level)
    const active = channel.current
    if (active) active.output.gain.setTargetAtTime(level / 100, active.context.currentTime, 0.012)
  }
  return (
    <SoundContext.Provider value={{ enabled, volume, error, toggle, adjust, play }}>
      {children}
    </SoundContext.Provider>
  )
}

export function SoundSwitch() {
  const { enabled, toggle, error } = useSounds()
  return (
    <>
      <button
        type="button"
        className="sound-switch"
        aria-pressed={enabled}
        aria-label="Sound effects"
        title={enabled ? 'Mute sound effects' : 'Turn on sound effects'}
        onClick={toggle}
      >
        {enabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>
      {error && (
        <span className="sound-error" role="status">
          Sound couldn’t start. You can still use every lab.
        </span>
      )}
    </>
  )
}
export function SoundSettings() {
  const { enabled, volume, adjust, play, error } = useSounds()
  return (
    <section className="sound-settings" aria-label="Sound settings">
      <div>
        <b>Sound effects</b>
        <SoundSwitch />
      </div>
      <small>
        {error
          ? 'Audio is unavailable in this browser.'
          : enabled
            ? 'Try the sounds below. Refreshing the page mutes them again.'
            : 'Off by default. Turn on short sounds for recordings, stars and milestones.'}
      </small>
      {enabled && (
        <>
          <label>
            Volume · {volume}%
            <ParameterSlider
              aria-label="Effect volume"
              aria-valuetext={volume + ' percent'}
              min={1}
              max={100}
              value={volume}
              onChange={(e) => adjust(+e.target.value)}
            />
          </label>
          <div className="sound-previews">
            {(['P', 'C', 'M'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => play(k)}
                aria-label={'Preview ' + subjects[k] + ' sound'}
              >
                <SubjectMark subject={k} />
                {k === 'M' ? 'Math' : subjects[k]}
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
