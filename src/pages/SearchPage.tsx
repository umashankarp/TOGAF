import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { search, tokenize } from '../utils/search'
import { getSearchIndex } from '../utils/searchIndex'

function Highlight({ text, terms }: { text: string; terms: string[] }) {
  if (terms.length === 0) return <>{text}</>
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi')
  return (
    <>
      {text.split(re).map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="rounded-sm bg-accent-soft px-0.5 text-ink">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  )
}

export function SearchPage() {
  const [params] = useSearchParams()
  const q = params.get('q') ?? ''
  const terms = tokenize(q)
  const hits = useMemo(() => search(getSearchIndex(), q), [q])
  const glossaryHits = hits.filter((h) => h.doc.kind === 'glossary')
  const topicHits = hits.filter((h) => h.doc.kind === 'topic')

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-10">
      <h1 className="text-3xl font-semibold tracking-tight">{q ? `Results for “${q}”` : 'Search'}</h1>
      {!q.trim() && <p className="mt-3 text-muted">Type in the search box above to look through every topic and glossary term.</p>}
      {q.trim() && hits.length === 0 && (
        <p className="mt-3 text-muted">
          Nothing matches all of those words. Try fewer words, or a TOGAF term such as “dispensation” or “transition architecture”.
        </p>
      )}

      {glossaryHits.length > 0 && (
        <section aria-labelledby="g-heading" className="mt-8">
          <h2 id="g-heading" className="text-sm font-semibold text-muted">
            Glossary ({glossaryHits.length})
          </h2>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {glossaryHits.slice(0, 8).map((h) => (
              <li key={h.doc.id}>
                <Link to={h.doc.to} className="block py-3 hover:bg-sunken sm:-mx-3 sm:px-3">
                  <span className="font-semibold">
                    <Highlight text={h.doc.title} terms={terms} />
                  </span>
                  <span className="ml-2 text-sm text-muted">{h.doc.context}</span>
                  <span className="mt-1 block font-serif text-sm leading-relaxed text-muted">
                    <Highlight text={h.snippet} terms={terms} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {topicHits.length > 0 && (
        <section aria-labelledby="t-heading" className="mt-8">
          <h2 id="t-heading" className="text-sm font-semibold text-muted">
            In the guide ({topicHits.length})
          </h2>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {topicHits.map((h) => (
              <li key={h.doc.id}>
                <Link to={h.doc.to} className="block py-3 hover:bg-sunken sm:-mx-3 sm:px-3">
                  <span className="block text-sm text-muted">{h.doc.context}</span>
                  <span className="font-medium">
                    <Highlight text={h.doc.title.replace(/^\d+\.\s*/, '')} terms={terms} />
                  </span>
                  <span className="mt-1 block font-serif text-sm leading-relaxed text-muted">
                    <Highlight text={h.snippet} terms={terms} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
