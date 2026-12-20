import { useContext } from 'react'
import type { Definition, Inputs, Field } from '../../framework/contracts'
import { Edit } from '../../framework/manipulation'
import { target, fixed } from '../math'
import { catalogue } from '../catalogue'
export const field = (
  key: string,
  label: string,
  initial: number,
  min: number,
  max: number,
  step: number,
): Field => ({ key, label, initial, min, max, step })
export const green = '#12705e',
  violet = '#6954b7',
  orange = '#c54f21'
export function Actions({ items }: { items: [string, Inputs][] }) {
  const edit = useContext(Edit)
  return (
    <div className="presets">
      {items.map(([name, values]) => (
        <button key={name} onClick={() => edit(values)}>
          {name}
        </button>
      ))}
    </div>
  )
}
type Setup = Pick<Definition, 'source' | 'notes' | 'fields' | 'view'> & {
  activity: Definition['activity']
  cases: [string, Inputs, string][]
  metric: string
  predict: string
  conclude: string
}
export function investigation({
  activity,
  cases,
  metric,
  predict,
  conclude,
  ...rest
}: Setup): Definition {
  const { id, title } = catalogue.find((l) => l.activity === activity)!
  const initial = Object.fromEntries(rest.fields.map((f) => [f.key, f.initial]))
  const presets = cases.map(([name, values]) => fixed(name, { ...initial, ...values }))
  return {
    ...rest,
    id,
    activity,
    version: '1',
    presets,
    guide: {
      title,
      predict,
      conclude,
      steps: cases.map(([name, , step]) => 'Choose ' + name + '. ' + step),
      targets: presets.map((t) => target(t.label, t.apply(), metric)),
    },
  }
}
