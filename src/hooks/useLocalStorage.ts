import { useEffect, useState } from 'react'

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(`gentleman:${key}`)
      return raw !== null ? (JSON.parse(raw) as T) : initial
    } catch { return initial }
  })
  useEffect(() => {
    try { localStorage.setItem(`gentleman:${key}`, JSON.stringify(value)) } catch { /* private mode */ }
  }, [key, value])
  return [value, setValue] as const
}
