import { useEffect } from 'react'
import { storageKeys } from '../utils/storage'
import { useLocalStorage } from './useLocalStorage'

export type Theme = 'light' | 'dark'

function systemTheme(): Theme {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function useTheme() {
  const [stored, setStored] = useLocalStorage<Theme | null>(storageKeys.theme, null)
  const theme = stored ?? systemTheme()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
  }, [theme])

  return { theme, toggle: () => setStored(theme === 'dark' ? 'light' : 'dark') }
}
