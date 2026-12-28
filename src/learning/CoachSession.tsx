import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Progress, RecordBook } from './coach'
import './coach.css'
const Coaching = createContext<{
  book: RecordBook
  save: (id: string, progress: Progress) => void
}>({ book: {}, save: () => {} })
export function CoachSession({ children }: { children: ReactNode }) {
  const [book, update] = useState<RecordBook>({})
  return (
    <Coaching.Provider value={{ book, save: (id, p) => update((old) => ({ ...old, [id]: p })) }}>
      {children}
    </Coaching.Provider>
  )
}
export const usePractice = () => useContext(Coaching)
