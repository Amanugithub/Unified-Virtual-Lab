import type { Definition } from '../framework/contracts'
export const registry: Partial<Record<string, () => Promise<{ default: Definition }>>> = {
  'SIM-PH-03': () => import('./free-fall'),
  'SIM-PH12-04': () => import('./ball'),
  'SIM-PH-13': () => import('./calorimetry'),
  'SIM-PH12-17': () => import('./buoyancy'),
  'SIM-M12-06': () => import('./derivatives'),
  'SIM-CH12-02': () => import('./ph'),
  'SIM-CH-15': () => import('./gas'),
  'SIM-CH-04': () => import('./spectra'),
  'SIM-CH-18': () => import('./equilibrium'),
  'SIM-M-17': () => import('./vectors'),
  'SIM-M-01': () => import('./functions'),
  'SIM-M-10': () => import('./statistics'),
  'SIM-M-26': () => import('./linear'),
  'SIM-M-13': () => import('./probability'),
}
