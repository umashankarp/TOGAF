import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useTheme } from '../hooks/useTheme'
import { BackToTop } from './BackToTop'
import { SearchBox } from './SearchBox'
import { Sidebar } from './Sidebar'

export function Layout() {
  const { theme, toggle } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const drawerOpen = menuOpen && !isDesktop

  // Close the mobile menu and jump to the top on every navigation.
  useEffect(() => {
    setMenuOpen(false)
    if (!location.search.includes('section=')) window.scrollTo(0, 0)
  }, [location.pathname, location.search])

  // While the mobile drawer is open: lock page scroll behind it and let Escape close it.
  useEffect(() => {
    if (!drawerOpen) return
    const root = document.documentElement
    const prev = root.style.overflow
    root.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      root.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [drawerOpen])

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-surface focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur">
        <div className="relative flex h-14 items-center gap-2 px-3 sm:gap-3 sm:px-4 lg:px-6">
          <button
            type="button"
            className="-ml-1 rounded p-2.5 text-muted hover:text-ink lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              {menuOpen ? (
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
          <Link to="/" className="flex min-w-0 items-center gap-2 font-semibold tracking-tight">
            <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
              <circle cx="16" cy="16" r="12" fill="none" stroke="var(--accent)" strokeWidth="5" />
              <circle cx="16" cy="16" r="4" fill="var(--accent)" />
            </svg>
            <span className="truncate">TOGAF 10 Study</span>
          </Link>
          <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
            <SearchBox />
            <button
              type="button"
              onClick={toggle}
              className="rounded p-2.5 text-muted hover:bg-sunken hover:text-ink"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? (
                <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <circle cx="10" cy="10" r="3.6" />
                  <path d="M10 1.8v2M10 16.2v2M1.8 10h2M16.2 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M4.2 15.8l1.4-1.4M14.4 5.6l1.4-1.4" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                  <path d="M16.5 12.3A7 7 0 0 1 7.7 3.5a7 7 0 1 0 8.8 8.8Z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {drawerOpen && (
          <div className="fixed inset-0 top-14 z-20 bg-ink/30 lg:hidden" onClick={() => setMenuOpen(false)} aria-hidden="true" />
        )}
        <aside
          id="site-nav"
          // Off-screen on mobile: keep its links out of the tab order and screen readers.
          inert={!isDesktop && !menuOpen}
          className={`fixed inset-y-0 top-14 z-20 w-72 max-w-[85vw] shrink-0 overflow-y-auto overscroll-contain border-r border-line bg-paper pb-[env(safe-area-inset-bottom)] transition-transform lg:sticky lg:h-[calc(100dvh-3.5rem)] lg:max-w-none lg:translate-x-0 ${
            menuOpen ? 'translate-x-0 shadow-xl lg:shadow-none' : '-translate-x-full'
          }`}
        >
          <Sidebar />
        </aside>
        <main id="main" tabIndex={-1} className="min-w-0 flex-1 outline-none">
          <Outlet />
        </main>
      </div>
      <BackToTop />
    </div>
  )
}
