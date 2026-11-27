import { useEffect, useState } from 'react'

// Runs an async function and gives back { data, error, loading, reload }.
export function useAsync<T>(load: () => Promise<T>, deps: unknown[]) {
  const [state, setState] = useState<{ loading: boolean; data?: T; error?: string }>({ loading: true })
  const [count, setCount] = useState(0)
  useEffect(() => {
    let alive = true
    setState((old) => ({ ...old, loading: true }))
    load().then(
      (data) => alive && setState({ loading: false, data }),
      (err) => alive && setState({ loading: false, error: String(err?.message || err) }),
    )
    return () => {
      alive = false
    }
  }, [...deps, count])
  return { ...state, reload: () => setCount((n) => n + 1) }
}
