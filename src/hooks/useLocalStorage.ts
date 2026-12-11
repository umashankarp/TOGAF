import { useCallback, useSyncExternalStore } from 'react'
import { readJSON, writeJSON } from '../utils/storage'

// A tiny shared store over localStorage: every component that reads the same
// key re-renders when any of them writes it (and when another tab does).

const listeners = new Map<string, Set<() => void>>()
const cache = new Map<string, unknown>()

function subscribe(key: string, cb: () => void) {
  let set = listeners.get(key)
  if (!set) listeners.set(key, (set = new Set()))
  set.add(cb)
  const onStorage = (e: StorageEvent) => {
    if (e.key?.endsWith(key)) {
      cache.delete(key)
      cb()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    set!.delete(cb)
    window.removeEventListener('storage', onStorage)
  }
}

export function setStored<T>(key: string, value: T) {
  cache.set(key, value)
  writeJSON(key, value)
  listeners.get(key)?.forEach((cb) => cb())
}

export function useLocalStorage<T>(key: string, fallback: T): [T, (next: T | ((prev: T) => T)) => void] {
  const getSnapshot = useCallback(() => {
    if (!cache.has(key)) cache.set(key, readJSON<T>(key, fallback))
    return cache.get(key) as T
    // fallback is intentionally read only on first load of a key
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  const value = useSyncExternalStore((cb) => subscribe(key, cb), getSnapshot, getSnapshot)
  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const prev = (cache.has(key) ? cache.get(key) : readJSON<T>(key, fallback)) as T
      const resolved = typeof next === 'function' ? (next as (p: T) => T)(prev) : next
      setStored(key, resolved)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  )
  return [value, setValue]
}
