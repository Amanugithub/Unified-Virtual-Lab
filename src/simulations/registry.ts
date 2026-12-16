import type { Definition } from '../framework/contracts'
export const registry: Partial<Record<string, () => Promise<{ default: Definition }>>> = {
  'SIM-PH-03': () => import('./free-fall'),
  'SIM-M12-06': () => import('./derivatives'),
  'SIM-CH12-02': () => import('./ph'),
}
