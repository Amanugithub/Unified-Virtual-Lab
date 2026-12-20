import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { defaults, checkDefinition } from '../../framework/contracts'
import { catalogue } from '../catalogue'
import { registry } from '../registry'

for (const { id, activity } of catalogue.slice(20)) {
  it(activity + ' renders valid instruments and readings at each parameter limit', async () => {
    const { default: def } = await registry[id]!()
    checkDefinition(def, id, activity)
    const initial = defaults(def)
    const trials = def.fields.flatMap((f) =>
      [f.min, f.max].map((n) => ({ ...initial, [f.key]: n })),
    )
    for (const end of ['min', 'max'] as const) {
      trials.push(Object.fromEntries(def.fields.map((f) => [f.key, f[end]])))
    }
    for (const inputs of trials) {
      const { scene, readings } = def.view(inputs, 0)
      expect(renderToStaticMarkup(scene)).not.toMatch(/NaN|Infinity|undefined|katex-error/)
      expect(Object.values(readings).join(' ')).not.toMatch(/NaN|Infinity|undefined/)
    }
  })
}
