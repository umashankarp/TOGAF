import { useEffect, useMemo, useRef, useState } from 'react'
import { Flashcard } from '../components/Flashcard'
import { useProgress } from '../hooks/useProgress'
import { glossary, topics } from '../utils/content'

function shuffled<T>(items: T[]): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const topicsWithTerms = topics.filter((t) => glossary.some((g) => g.topicSlug === t.slug))

export function FlashcardsPage() {
  const { isKnown, setKnown, resetCards, progress } = useProgress()
  const [topic, setTopic] = useState('all')
  const [onlyLearning, setOnlyLearning] = useState(true)
  const [order, setOrder] = useState<string[] | null>(null)
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const touch = useRef<{ x: number; y: number } | null>(null)

  const pool = useMemo(() => glossary.filter((g) => topic === 'all' || g.topicSlug === topic), [topic])

  // The deck is fixed when filters change so marking a card known doesn't reshuffle mid-session.
  const deck = useMemo(() => {
    const base = onlyLearning ? pool.filter((g) => !progress.knownCards.includes(g.id)) : pool
    if (!order) return base
    const rank = new Map(order.map((id, i) => [id, i]))
    return [...base].sort((a, b) => (rank.get(a.id) ?? 0) - (rank.get(b.id) ?? 0))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pool, onlyLearning, order])

  useEffect(() => {
    setIndex(0)
    setFlipped(false)
  }, [topic, onlyLearning, order])

  const card = deck[Math.min(index, deck.length - 1)]
  const knownInPool = pool.filter((g) => isKnown(g.id)).length

  const go = (delta: number) => {
    setFlipped(false)
    setIndex((i) => Math.min(Math.max(0, i + delta), deck.length))
  }
  const mark = (known: boolean) => {
    if (!card) return
    setKnown(card.id, known)
    go(1)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, select, textarea')) return
      if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key.toLowerCase() === 'k') mark(true)
      else if (e.key.toLowerCase() === 'a') mark(false)
      else if (e.key === ' ' && (e.target as HTMLElement).tagName !== 'BUTTON') {
        e.preventDefault()
        setFlipped((f) => !f)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const finished = index >= deck.length

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-10">
      <h1 className="text-3xl font-semibold tracking-tight">Flashcards</h1>
      <p className="mt-2 font-serif text-lg leading-relaxed text-muted">
        Terms from the glossary. Mark each card as known or keep it in the deck to see again.
      </p>

      <div className="mt-6 flex flex-wrap items-end gap-4 rounded-md border border-line bg-surface p-4">
        <label className="flex min-w-0 basis-full flex-col gap-1 text-sm sm:flex-1 sm:basis-auto">
          <span className="text-muted">Topic</span>
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="rounded border border-line bg-paper px-2 py-2 text-base text-ink sm:py-1.5 sm:text-sm"
          >
            <option value="all">All topics ({glossary.length} cards)</option>
            {topicsWithTerms.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.number} {t.shortTitle}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={onlyLearning} onChange={(e) => setOnlyLearning(e.target.checked)} className="accent-[var(--accent)]" />
          Hide known cards
        </label>
        <button
          type="button"
          onClick={() => setOrder(shuffled(pool.map((g) => g.id)))}
          className="rounded border border-line px-3 py-1.5 text-sm hover:border-accent"
        >
          Shuffle
        </button>
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {knownInPool} of {pool.length} known
        {deck.length > 0 && !finished && `, card ${index + 1} of ${deck.length}`}
      </p>
      <div className="mt-2 h-1.5 rounded-full bg-sunken" aria-hidden="true">
        <div className="h-1.5 rounded-full bg-pass" style={{ width: `${pool.length ? (knownInPool / pool.length) * 100 : 0}%` }} />
      </div>

      <div className="mt-6">
        {deck.length === 0 || finished ? (
          <div className="rounded-lg border border-dashed border-line p-10 text-center">
            <p className="text-lg font-medium">{deck.length === 0 ? 'Every card here is marked as known.' : 'End of the deck.'}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {deck.length > 0 && (
                <button type="button" onClick={() => setIndex(0)} className="rounded bg-accent px-4 py-2 font-medium text-accent-ink">
                  Go through again
                </button>
              )}
              {knownInPool > 0 && (
                <button
                  type="button"
                  onClick={() => resetCards(pool.map((g) => g.id))}
                  className="rounded border border-line px-4 py-2 font-medium hover:border-accent"
                >
                  Reset these {pool.length} cards
                </button>
              )}
            </div>
          </div>
        ) : (
          card && (
            <>
              {/* Horizontal swipe moves between cards on touch screens; a tap still flips. */}
              <div
                className="touch-pan-y"
                onTouchStart={(e) => {
                  const t = e.touches[0]
                  touch.current = { x: t.clientX, y: t.clientY }
                }}
                onTouchEnd={(e) => {
                  const start = touch.current
                  touch.current = null
                  if (!start) return
                  const t = e.changedTouches[0]
                  const dx = t.clientX - start.x
                  const dy = t.clientY - start.y
                  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1)
                }}
              >
                <Flashcard key={card.id} entry={card} flipped={flipped} onFlip={() => setFlipped((f) => !f)} />
              </div>
              <div className="mt-5 grid grid-cols-[auto_1fr_1fr_auto] gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  disabled={index === 0}
                  aria-label="Previous card"
                  className="rounded border border-line px-3 py-2.5 disabled:opacity-40"
                >
                  ←
                </button>
                <button type="button" onClick={() => mark(false)} className="whitespace-nowrap rounded border border-flag bg-flag-soft px-2 py-2.5 text-sm font-medium text-flag sm:px-3 sm:text-base">
                  Still learning
                </button>
                <button type="button" onClick={() => mark(true)} className="whitespace-nowrap rounded border border-pass bg-pass-soft px-2 py-2.5 text-sm font-medium text-pass sm:px-3 sm:text-base">
                  I know this
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next card" className="rounded border border-line px-3 py-2.5">
                  →
                </button>
              </div>
              <p className="mt-4 hidden text-center text-xs text-muted sm:block">
                Keys: Space flips, K known, A still learning, arrow keys move.
              </p>
              <p className="mt-4 text-center text-xs text-muted sm:hidden">Tap to flip, swipe left or right to move.</p>
            </>
          )
        )}
      </div>
    </div>
  )
}
