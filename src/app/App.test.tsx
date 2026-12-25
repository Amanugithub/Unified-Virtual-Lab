// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, it, expect } from 'vitest'
import { App } from './App'

afterEach(cleanup)
it('recovers from an empty search and preserves a filter on return', async () => {
  const user = userEvent.setup()
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  )
  await user.type(screen.getByRole('searchbox'), 'zzz')
  expect(screen.getByText('No matching simulations')).toBeTruthy()
  await user.click(screen.getByText('Clear filters'))
  await user.click(screen.getByRole('button', { name: 'Chemistry' }))
  await user.click(screen.getByText('Gas Laws'))
  expect(await screen.findByText('Parameters')).toBeTruthy()
  await user.click(screen.getByRole('link', { name: 'Simulation library' }))
  expect(screen.getByRole('button', { name: 'Chemistry' }).getAttribute('aria-pressed')).toBe(
    'true',
  )
  expect(screen.getAllByRole('listitem')).toHaveLength(23)
})
it('offers recovery for an unknown mode', () => {
  render(
    <MemoryRouter initialEntries={['/lab/SIM-PH-03/missing']}>
      <App />
    </MemoryRouter>,
  )
  expect(screen.getByText('Lab not found')).toBeTruthy()
})

it('retries a failed lab load and preserves observations from a different module', async () => {
  const { registry } = await import('../simulations/registry')
  const load = registry['SIM-CH12-02']!
  const user = userEvent.setup()
  render(
    <MemoryRouter initialEntries={['/lab/SIM-M12-06/explore']}>
      <App />
    </MemoryRouter>,
  )
  await user.click(await screen.findByRole('button', { name: 'Record observation' }))
  await user.click(screen.getByText('Simulation library'))
  try {
    let offline = true
    registry['SIM-CH12-02'] = () => (offline ? Promise.reject(new Error('Offline')) : load())
    await user.click(screen.getByText('pH & Indicators'))
    const retry = await screen.findByRole('button', { name: 'Retry' })
    offline = false
    await user.click(retry)
    expect(await screen.findByText('Indicators at 25 °C')).toBeTruthy()
    await user.click(screen.getByText('Simulation library'))
    await user.click(screen.getByText('Secants & Tangents'))
    expect(await screen.findByText('Observations (1)')).toBeTruthy()
  } finally {
    registry['SIM-CH12-02'] = load
  }
})
