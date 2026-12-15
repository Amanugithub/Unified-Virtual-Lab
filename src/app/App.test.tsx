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
  expect(screen.getByText('Learning objective')).toBeTruthy()
  await user.click(screen.getByRole('link', { name: 'Simulation library' }))
  expect(screen.getByRole('button', { name: 'Chemistry' }).getAttribute('aria-pressed')).toBe(
    'true',
  )
  expect(screen.getAllByRole('listitem')).toHaveLength(4)
})
it('offers recovery for an unknown mode', () => {
  render(
    <MemoryRouter initialEntries={['/lab/SIM-PH-03/missing']}>
      <App />
    </MemoryRouter>,
  )
  expect(screen.getByText('Lab not found')).toBeTruthy()
})
