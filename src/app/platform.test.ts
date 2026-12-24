import { it, expect } from 'vitest'
import { paths } from './paths'
import { catalogue } from '../simulations/catalogue'
import { registry } from '../simulations/registry'
import { parameterHelp } from '../framework/parameterHelp'
import { difference } from '../framework/report'

it('includes every lab exactly once in a learning path', () => {
  expect(paths.flatMap((p) => p.labs.map((l) => l.id)).sort()).toEqual(
    catalogue.map((l) => l.id).sort(),
  )
})
it.each(catalogue)('provides parameter help for $title', async (lab) => {
  const { default: d } = await registry[lab.id]!()
  for (const f of d.fields) expect(parameterHelp[lab.activity][f.key]?.trim(), f.label).toBeTruthy()
})
it('computes signed differences only between comparable numeric readings', () => {
  expect(difference('0.2', '0.3')).toBe('+0.1')
  expect(difference('200', '50')).toBe('-150')
  expect(difference('Ready', '2')).toBe('')
  expect(difference(undefined, '2')).toBe('')
})
