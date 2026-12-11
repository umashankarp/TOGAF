import { memo, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useProgress } from '../hooks/useProgress'
import { topics, type Topic } from '../utils/content'
import { Markdown } from './Markdown'

const Body = memo(function Body({ markdown }: { markdown: string }) {
  // The H1 is rendered by the page header, so drop it from the body.
  return <Markdown>{markdown.replace(/^#\s+.+\n/m, '')}</Markdown>
})

export function TopicPage({ topic }: { topic: Topic }) {
  const { isComplete, toggleComplete, setLastTopic } = useProgress()
  const [params] = useSearchParams()
  const section = params.get('section')
  const done = isComplete(topic.slug)
  const index = topics.findIndex((t) => t.slug === topic.slug)
  const prev = topics[index - 1]
  const next = topics[index + 1]
  const toc = topic.headings.filter((h) => h.depth === 2)

  useEffect(() => {
    setLastTopic(topic.slug)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic.slug])

  useEffect(() => {
    if (!section) return
    // Wait a frame so the Markdown has rendered its heading ids.
    const id = requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView())
    return () => cancelAnimationFrame(id)
  }, [section, topic.slug])

  return (
    <div className="mx-auto flex max-w-[78rem] gap-10 px-4 py-6 sm:py-8 lg:px-10">
      <article className="min-w-0 flex-1">
        <header className="mb-8 max-w-[44rem]">
          <p className="text-sm text-muted">Topic {topic.number}</p>
          <h1 className="mt-1 text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl">{topic.title}</h1>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => toggleComplete(topic.slug)}
              aria-pressed={done}
              className={`rounded border px-3 py-1.5 text-sm font-medium ${
                done ? 'border-pass bg-pass-soft text-pass' : 'border-line bg-surface hover:border-accent'
              }`}
            >
              {done ? 'Studied ✓' : 'Mark as studied'}
            </button>
            <span className="text-sm text-muted">{toc.length} sections</span>
          </div>
        </header>

        {toc.length > 0 && (
          <details className="group mb-8 max-w-[44rem] rounded-md border border-line bg-surface xl:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
              On this page
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" className="text-muted transition-transform group-open:rotate-180">
                <path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <ul className="max-h-[50vh] overflow-y-auto border-t border-line px-2 py-2 text-sm">
              {toc.map((h) => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      ;(e.currentTarget.closest('details') as HTMLDetailsElement).open = false
                      document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="block rounded px-2 py-2 text-muted hover:bg-sunken hover:text-ink"
                  >
                    {h.text.replace(/^\d+\.\s*/, '')}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        )}

        <div className="reading prose max-w-[44rem] prose-pre:overflow-x-auto prose-img:rounded max-sm:prose-h2:text-xl max-sm:prose-h3:text-lg">
          <Body markdown={topic.markdown} />
        </div>

        <div className="mt-12 flex max-w-[44rem] flex-wrap items-center gap-3 rounded-md border border-line bg-surface p-4">
          <p className="min-w-0 flex-1 text-sm text-muted">{done ? 'You have marked this topic as studied.' : 'Finished reading?'}</p>
          <button
            type="button"
            onClick={() => toggleComplete(topic.slug)}
            aria-pressed={done}
            className={`rounded border px-3 py-2 text-sm font-medium ${
              done ? 'border-pass bg-pass-soft text-pass' : 'border-accent bg-accent text-accent-ink hover:opacity-90'
            }`}
          >
            {done ? 'Studied ✓' : 'Mark as studied'}
          </button>
        </div>

        <nav aria-label="Topic navigation" className="mt-6 grid max-w-[44rem] gap-3 sm:grid-cols-2">
          {prev ? (
            <Link to={`/topics/${prev.slug}`} className="rounded border border-line bg-surface p-4 hover:border-accent">
              <span className="block text-xs text-muted">Previous</span>
              <span className="font-medium">
                {prev.number} {prev.shortTitle}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to={`/topics/${next.slug}`} className="rounded border border-line bg-surface p-4 text-right hover:border-accent">
              <span className="block text-xs text-muted">Next</span>
              <span className="font-medium">
                {next.number} {next.shortTitle}
              </span>
            </Link>
          )}
        </nav>
      </article>

      {toc.length > 0 && (
        <aside className="sticky top-20 hidden max-h-[calc(100dvh-6rem)] w-60 shrink-0 self-start overflow-y-auto xl:block">
          <h2 className="mb-2 text-xs font-semibold text-muted">On this page</h2>
          <ul className="space-y-1 border-l border-line text-sm">
            {toc.map((h) => (
              <li key={h.id}>
                <a
                  href={`#${h.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="-ml-px block border-l border-transparent py-0.5 pl-3 text-muted hover:border-accent hover:text-ink"
                >
                  {h.text.replace(/^\d+\.\s*/, '')}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  )
}
