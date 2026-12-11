import type { GlossaryEntry } from '../utils/content'

interface FlashcardProps {
  entry: GlossaryEntry
  flipped: boolean
  onFlip: () => void
}

/** A term on the front; the definition and its common confusion on the back. */
export function Flashcard({ entry, flipped, onFlip }: FlashcardProps) {
  return (
    <div className="card-3d">
      <button
        type="button"
        onClick={onFlip}
        aria-label={flipped ? `Show term ${entry.term}` : `Reveal definition of ${entry.term}`}
        className={`card-3d-inner relative grid min-h-80 w-full text-left ${flipped ? 'is-flipped' : ''}`}
      >
        <div className="card-face col-start-1 row-start-1 flex flex-col rounded-lg border border-line bg-surface p-6 shadow-[0_1px_0_var(--line)] sm:p-8">
          <span className="text-sm text-muted">{entry.topicTitle}</span>
          <span className="my-auto py-6 text-2xl font-semibold leading-snug tracking-tight text-balance sm:text-3xl">
            {entry.term}
          </span>
          <span className="text-sm text-muted">Tap or press Space to reveal</span>
        </div>
        <div
          className="card-face card-back col-start-1 row-start-1 flex flex-col gap-4 overflow-y-auto rounded-lg border border-accent bg-surface p-6 sm:p-8"
          aria-hidden={!flipped}
        >
          <span className="text-sm font-medium text-accent">{entry.term}</span>
          <p className="font-serif text-lg leading-relaxed">{entry.definition}</p>
          {entry.notThis && (
            <p className="mt-auto rounded bg-flag-soft px-3 py-2 text-sm leading-relaxed">
              <span className="font-semibold text-flag">Don’t confuse: </span>
              {entry.notThis.replace(/^NOT\s+/i, '')}
            </p>
          )}
        </div>
      </button>
    </div>
  )
}
