import { useEffect, useState } from 'react'

export default function useActivities() {
  const [state, setState] = useState({ data: [], loading: true, error: false })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setState({ data: [], loading: true, error: false })
    fetch('/data/activities.json', { signal: controller.signal })
      .then((res) => { if (!res.ok) throw new Error(res.status); return res.json() })
      .then((data) => setState({ data, loading: false, error: false }))
      .catch((e) => {
        if (e.name !== 'AbortError') setState({ data: [], loading: false, error: true })
      })
    return () => controller.abort()
  }, [attempt])

  return { ...state, retry: () => setAttempt((n) => n + 1) }
}
