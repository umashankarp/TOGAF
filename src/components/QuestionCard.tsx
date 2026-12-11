import { Link } from 'react-router-dom'
import { bestOptionFor } from '../utils/scoring'
import type { Question } from '../utils/types'

interface QuestionCardProps {
  question: Question
  number: number
  total: number
  selected?: string
  onSelect?: (key: string) => void
  /** Review mode: show correct answers, points and the explanation; options are read-only. */
  review?: boolean
  flagged?: boolean
  onToggleFlag?: () => void
}

export function QuestionCard({ question, number, total, selected, onSelect, review, flagged, onToggleFlag }: QuestionCardProps) {
  const best = bestOptionFor(question)
  const gradient = Boolean(question.scores)
  const name = `q-${question.id}`

  return (
    <fieldset className="min-w-0">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <legend className="contents">
          <span className="text-sm text-muted">
            Question {number} of {total}
            <span className="mx-2 text-line">|</span>
            {question.section}
          </span>
        </legend>
        {onToggleFlag && (
          <button
            type="button"
            onClick={onToggleFlag}
            aria-pressed={flagged}
            className={`rounded border px-2.5 py-1 text-sm ${
              flagged ? 'border-flag bg-flag-soft text-flag' : 'border-line text-muted hover:text-ink'
            }`}
          >
            {flagged ? 'Flagged for review' : 'Flag for review'}
          </button>
        )}
      </div>

      {question.scenario && (
        <div className="mt-4 rounded-md border-l-4 border-accent bg-sunken p-4 font-serif leading-relaxed sm:p-5">
          <p className="mb-1 font-sans text-sm font-semibold text-muted">Scenario</p>
          {question.scenario}
        </div>
      )}

      <p className="mt-4 text-lg font-medium leading-snug sm:text-xl">{question.prompt}</p>
      {gradient && !review && <p className="mt-1 text-sm text-muted">Gradient scoring: choose the best option.</p>}

      <div className="mt-5 space-y-2.5">
        {question.options.map((opt) => {
          const isSelected = selected === opt.key
          const points = question.scores?.[opt.key]
          const isBest = opt.key === best
          let tone = 'border-line bg-surface hover:border-accent'
          if (!review && isSelected) tone = 'border-accent bg-accent-soft ring-1 ring-accent'
          if (review) {
            tone = 'border-line bg-surface'
            if (isBest) tone = 'border-pass bg-pass-soft'
            else if (isSelected) tone = gradient && points ? 'border-flag bg-flag-soft' : 'border-fail bg-fail-soft'
          }
          return (
            <label
              key={opt.key}
              className={`flex gap-3 rounded-md border p-3.5 sm:p-4 ${tone} ${review ? '' : 'cursor-pointer'}`}
            >
              <input
                type="radio"
                name={name}
                value={opt.key}
                checked={isSelected}
                disabled={review}
                onChange={() => onSelect?.(opt.key)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${
                  isSelected ? 'border-accent bg-accent text-accent-ink' : 'border-line text-muted'
                }`}
              >
                {opt.key}
              </span>
              <span className="min-w-0 flex-1 pt-0.5 leading-relaxed">{opt.text}</span>
              {review && (
                <span className="shrink-0 pt-0.5 text-right text-sm">
                  {gradient ? (
                    <span className={points ? 'font-semibold' : 'text-muted'}>
                      {points} {points === 1 ? 'pt' : 'pts'}
                    </span>
                  ) : isBest ? (
                    <span className="font-semibold text-pass">Correct</span>
                  ) : isSelected ? (
                    <span className="font-semibold text-fail">Your answer</span>
                  ) : null}
                  {gradient && isSelected && <span className="block text-xs text-muted">Your answer</span>}
                </span>
              )}
            </label>
          )
        })}
      </div>

      {review && (
        <div className="mt-5 space-y-2 text-sm leading-relaxed">
          {!selected && <p className="font-medium text-fail">Not answered.</p>}
          {question.explanation && <p className="font-serif text-base">{question.explanation}</p>}
          {question.topic && (
            <p>
              <Link to={`/topics/${question.topic}`} className="font-medium text-accent underline-offset-2 hover:underline">
                Revise this topic
              </Link>
            </p>
          )}
        </div>
      )}
    </fieldset>
  )
}
