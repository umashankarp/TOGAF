import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useMediaQuery } from '../hooks/useMediaQuery'

/**
 * Header search field. Press "/" anywhere to focus it; Enter opens the results page.
 * On phones it collapses to an icon that expands into a full-width bar over the header.
 */
export function SearchBox() {
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()
  const onSearchPage = location.pathname === '/search'
  const [value, setValue] = useState(onSearchPage ? (params.get('q') ?? '') : '')
  const [open, setOpen] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const wide = useMediaQuery('(min-width: 640px)')

  // Any navigation collapses the mobile bar; leaving the results page also clears the field.
  // (State adjusted during render rather than in an effect, per React's guidance.)
  const [prevPath, setPrevPath] = useState(location.pathname)
  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname)
    setOpen(false)
    if (!onSearchPage) setValue('')
  }

  useEffect(() => {
    if (open) input.current?.focus()
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) && !target.isContentEditable) {
        e.preventDefault()
        setOpen(true)
        input.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded p-2.5 text-muted hover:bg-sunken hover:text-ink sm:hidden"
        aria-label="Search"
        aria-expanded={open}
        aria-controls="site-search-form"
      >
        <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="m13 13 4.5 4.5" />
        </svg>
      </button>
      <form
        id="site-search-form"
        role="search"
        className={`${
          open ? 'absolute inset-0 z-10 flex items-center gap-2 bg-paper px-3' : 'hidden'
        } sm:static sm:flex sm:bg-transparent sm:px-0`}
        onSubmit={(e) => {
          e.preventDefault()
          const q = value.trim()
          if (q) {
            navigate(`/search?q=${encodeURIComponent(q)}`, { replace: onSearchPage })
            input.current?.blur()
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setOpen(false)
            input.current?.blur()
          }
        }}
      >
        <label htmlFor="site-search" className="sr-only">
          Search topics and glossary
        </label>
        <input
          ref={input}
          id="site-search"
          type="search"
          enterKeyHint="search"
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            if (onSearchPage) navigate(`/search?q=${encodeURIComponent(e.target.value)}`, { replace: true })
          }}
          placeholder={wide ? 'Search  /' : 'Search topics and terms'}
          // 16px on phones so iOS Safari doesn't zoom the page on focus.
          className="min-w-0 flex-1 rounded border border-line bg-surface px-3 py-2 text-base transition-[width] placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent sm:w-52 sm:flex-none sm:py-1.5 sm:text-sm sm:focus:w-72"
        />
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="shrink-0 rounded px-2 py-2 text-sm text-muted hover:text-ink sm:hidden"
        >
          Cancel
        </button>
      </form>
    </>
  )
}
