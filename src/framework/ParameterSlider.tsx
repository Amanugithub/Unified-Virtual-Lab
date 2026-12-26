import { memo, type ComponentPropsWithoutRef, type CSSProperties } from 'react'
import './parameterSlider.css'

type Props = ComponentPropsWithoutRef<'input'> & {
  min: number
  max: number
  value: number
  logarithmic?: boolean
}

// Keep the graduations fixed while a drag or animation updates the value.
const Graduations = memo(function Graduations({
  min,
  max,
  step,
  logarithmic,
}: Pick<Props, 'min' | 'max' | 'step' | 'logarithmic'>) {
  const span = max - min
  if (span <= 0) return null
  const increment = Number(step) || 1
  const target = span / 45
  const unit = 10 ** Math.floor(Math.log10(target))
  const nice = [1, 2, 5, 10].map((n) => n * unit).find((n) => n >= target) ?? 10 * unit
  // Logarithmic inputs already use base-10 exponents. Mark each decade.
  const spacing = logarithmic
    ? span > 9
      ? 0.5
      : 0.2
    : Math.max(1, Math.round(nice / increment)) * increment
  const major = logarithmic ? Math.round(1 / spacing) : 5
  const start = Math.round(min / spacing)
  const aligned = Math.abs(start * spacing - min) < spacing * 1e-7
  const count = Math.floor(span / spacing + 1e-7)
  return Array.from({ length: count + 1 }, (_, i) => {
    const fraction = (i * spacing) / span
    const long =
      i === 0 || (i + (aligned ? start : 0)) % major === 0 || Math.abs(1 - fraction) < 1e-7
    return (
      <i
        key={i}
        className={long ? 'major' : undefined}
        style={{ left: Math.min(1, fraction) * 100 + '%' }}
      />
    )
  })
})

export function ParameterSlider({ min, max, value, logarithmic, ...props }: Props) {
  const position = max > min ? Math.max(0, Math.min(1, (value - min) / (max - min))) : 0
  return (
    <span
      className="parameter-slider"
      style={{ '--position': position * 100 + '%' } as CSSProperties}
    >
      <input {...props} type="range" min={min} max={max} value={value} />
      <span className="precision-rail" aria-hidden="true">
        <Graduations min={min} max={max} step={props.step} logarithmic={logarithmic} />
      </span>
    </span>
  )
}
