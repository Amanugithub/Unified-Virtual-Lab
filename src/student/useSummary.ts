import { useEffect, useState } from 'react'
import { problem, useStudent } from './store'
import type { Summary } from './progress'
export function useSummary() {
  const store = useStudent()
  const [data, set] = useState<Summary>()
  const [error, warn] = useState('')
  const [request, retry] = useState(0)
  useEffect(() => {
    if (!store) return
    let active = true
    store.call<Summary>('learning/summary').then(
      (v) => {
        if (active) set(v)
      },
      (e) => {
        if (active) warn(problem(e))
      },
    )
    return () => {
      active = false
    }
  }, [store, request])
  return {
    data,
    error,
    retry: () => {
      warn('')
      retry((n) => n + 1)
    },
  }
}
