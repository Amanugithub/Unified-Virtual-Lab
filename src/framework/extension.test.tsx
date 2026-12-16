// @vitest-environment jsdom
import { afterEach, it, expect } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { App } from '../app/App'
import { catalogue } from '../simulations/catalogue'
import { registry } from '../simulations/registry'
import { checkDefinition, type Definition } from './contracts'

// Test-only registration. No extra entry is shipped in the curriculum.
const fixture: Definition = {
  id: 'SIM-TEST',
  activity: 'ACT-TEST',
  version: '1',
  source: 'Test fixture',
  notes: 'A square with side length s has area s².',
  fields: [{ key: 'side', label: 'Side (m)', initial: 1, min: 1, max: 10, step: 1 }],
  presets: [{ label: 'Double side', apply: () => ({ side: 2 }) }],
  view: ({ side }) => ({ scene: <p>Square</p>, readings: { 'Area (m²)': String(side ** 2) } }),
  guide: {
    title: 'Compare two squares',
    predict: 'What changes?',
    steps: ['Record 1 m.', 'Record 2 m.'],
    conclude: 'How does area change?',
    targets: [1, 2].map((n) => ({
      label: n + ' m',
      accepts: (r) => r.inputs.side === n,
      summary: (r) => r.cells['Area (m²)'] + ' m²',
    })),
  },
}
afterEach(cleanup)
it('adds a static investigation using only catalogue metadata and a loader', async () => {
  const { id, activity } = fixture
  catalogue.push({
    id,
    activity,
    title: 'Square area',
    objective: 'Compare areas.',
    pairs: ['M11'],
    topic: 'Geometry',
  })
  registry[id] = async () => ({ default: fixture })
  try {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )
    await user.click(screen.getByText('Square area'))
    await user.click(screen.getByText('Experiment'))
    await user.click(await screen.findByText('Record observation'))
    await user.click(screen.getByText('Next step'))
    await user.click(screen.getByText('Double side'))
    await user.click(screen.getByText('Record observation'))
    expect(screen.getByText('2 m · 4 m²')).toBeTruthy()
    await user.click(screen.getByText('I’ve answered the question'))
    expect(screen.getByText('Completed')).toBeTruthy()
  } finally {
    catalogue.splice(
      catalogue.findIndex((l) => l.id === id),
      1,
    )
    delete registry[id]
  }
})
it('rejects impossible controls, invalid presets and ambiguous requirements', () => {
  const field = fixture.fields[0]
  const check = (changes: Partial<Definition>) =>
    checkDefinition({ ...fixture, ...changes }, fixture.id, fixture.activity)
  expect(() => check({ fields: [{ ...field, min: 0, log: true }] })).toThrow(fixture.id)
  expect(() => check({ presets: [{ label: 'Bad length', apply: () => ({ side: 20 }) }] })).toThrow(
    'Bad length',
  )
  expect(() =>
    check({ guide: { ...fixture.guide, targets: Array(2).fill(fixture.guide.targets[0]) } }),
  ).toThrow(fixture.id)
})
