import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { sortKey, type GlossaryEntry } from '../utils/content'

interface GlossaryProps {
  entries: GlossaryEntry[]
  /** Entry id to scroll to and highlight, e.g. from a search result. */
  highlightId?: string | null
}

function initialOf(term: string): string {
  const c = sortKey(term).charAt(0).toUpperCase()
  return /[A-Z]/.test(c) ? c : '#'
}

export function Glossary({ entries, highlightId }: GlossaryProps) {
  const [filter, setFilter] = useState('')

  const shown = useMemo(() => {
    const q = filter.trim().toLowerCase()
    if (!q) return entries
    return entries.filter(
      (e) => e.term.toLowerCase().includes(q) || e.definition.toLowerCase().includes(q) || e.notThis.toLowerCase().includes(q),
    )
  }, [entries, filter])

  const groups = useMemo(() => {
    const map = new Map<string, GlossaryEntry[]>()
    for (const e of shown) {
      const k = initialOf(e.term)
      map.set(k, [...(map.get(k) ?? []), e])
    }
    return [...map]
  }, [shown])

  useEffect(() => {
    if (!highlightId) return
    const id = requestAnimationFrame(() =>
      document.getElementById(`term-${CSS.escape(highlightId)}`)?.scrollIntoView({ block: 'center' }),
    )
    return () => cancelAnimationFrame(id)
  }, [highlightId])

  return (
    <div>
      <div className="sticky top-14 z-10 -mx-4 border-b border-line bg-paper/95 px-4 py-3 backdrop-blur">
        <label htmlFor="glossary-filter" className="sr-only">
          Filter terms
        </label>
        <input
          id="glossary-filter"
          type="search"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter terms and definitions"
          className="w-full rounded border border-line bg-surface px-3 py-2 placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent"
        />
        {/* One scrollable row on phones so the sticky bar stays short; wraps on wider screens. */}
        <nav aria-label="Jump to letter" className="-mx-1 mt-2 flex gap-x-1 overflow-x-auto text-sm [scrollbar-width:none] sm:flex-wrap sm:overflow-visible">
          {groups.map(([letter]) => (
            <a
              key={letter}
              href={`#letter-${letter}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(`letter-${letter}`)?.scrollIntoView()
              }}
              className="shrink-0 rounded px-2 py-1 text-muted hover:bg-sunken hover:text-ink sm:px-1.5 sm:py-0.5"
            >
              {letter}
            </a>
          ))}
        </nav>
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {shown.length === entries.length ? `${entries.length} terms` : `${shown.length} of ${entries.length} terms match`}
      </p>

      {groups.length === 0 && (
        <p className="mt-8">No terms match “{filter}”. Try a shorter word, or search the full guide from the header.</p>
      )}

      {groups.map(([letter, items]) => (
        <section key={letter} aria-labelledby={`letter-${letter}`} className="mt-8">
          <h2 id={`letter-${letter}`} className="scroll-mt-40 text-2xl font-semibold text-accent">
            {letter}
          </h2>
          <dl className="mt-3 divide-y divide-line border-y border-line">
            {items.map((e) => (
              <div
                key={e.id}
                id={`term-${e.id}`}
                className={`scroll-mt-40 py-4 sm:grid sm:grid-cols-[14rem_1fr] sm:gap-6 ${
                  e.id === highlightId ? 'bg-accent-soft -mx-3 px-3' : ''
                }`}
              >
                <dt className="font-semibold">
                  {e.term}
                  <Link to={`/topics/${e.topicSlug}`} className="mt-0.5 block text-sm font-normal text-muted hover:text-accent">
                    {e.topicTitle}
                  </Link>
                </dt>
                <dd className="mt-1 sm:mt-0">
                  <p className="font-serif leading-relaxed">{e.definition}</p>
                  {e.notThis && (
                    <p className="mt-2 text-sm text-muted">
                      <span className="font-medium text-flag">Not to be confused with: </span>
                      {e.notThis.replace(/^NOT\s+/i, '')}
                    </p>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  )
}
