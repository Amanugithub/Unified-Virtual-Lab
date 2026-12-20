import { createContext } from 'react'
import type { Inputs } from './contracts'
export const Edit = createContext<(values: Inputs) => void>(() => {})
