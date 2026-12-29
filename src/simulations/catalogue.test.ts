import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { catalogue, matches, initialFilters } from './catalogue'

it('matches every SRS activity, simulation and curriculum pair exactly once', () => {
  const srs = readFileSync('docs/requirements/srs.md', 'utf8')
  const rows = [...srs.matchAll(/^\| (ACT-\d+) \| (SIM-\S+) \| ([PMC0-9, ]+) \|/gm)]
  expect(rows).toHaveLength(14)
  const optional = readFileSync('docs/experiments/additions.md', 'utf8')
  const additions = [...optional.matchAll(/^\| (ACT-\d+) \| (SIM-\S+) \| ([PMC0-9, ]+) \|/gm)]
  expect(additions).toHaveLength(106)
  expect(new Set(catalogue.map((l) => l.id)).size).toBe(catalogue.length)
  expect(new Set(catalogue.map((l) => l.activity)).size).toBe(catalogue.length)
  expect(catalogue.map((l) => [l.activity, l.id, l.pairs])).toEqual(
    [...rows, ...additions].map((r) => [r[1], r[2], r[3].split(', ')]),
  )
})
it('requires the grade and subject to match on the same curriculum link', () => {
  const gas = catalogue.find((l) => l.id === 'SIM-CH-15')!
  expect(matches(gas, { grade: '12', subject: 'C', query: '' })).toEqual([])
  expect(matches(gas, { grade: '12', subject: 'P', query: ' pressure ' })).toEqual(['P12'])
  expect(matches(gas, initialFilters)).toEqual(['C11', 'P12'])
})
