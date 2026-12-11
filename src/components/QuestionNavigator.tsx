import type { Answers, Question } from '../utils/types'

interface QuestionNavigatorProps {
  questions: Question[]
  answers: Answers
  flagged: string[]
  current: number
  onSelect: (index: number) => void
}

/** Grid of question numbers showing which are answered, flagged and current. */
export function QuestionNavigator({ questions, answers, flagged, current, onSelect }: QuestionNavigatorProps) {
  const answered = questions.filter((q) => answers[q.id]).length
  return (
    <nav aria-label="Questions">
      <div className="mb-3 flex items-baseline justify-between text-sm">
        <span className="font-medium">
          {answered} of {questions.length} answered
        </span>
        {flagged.length > 0 && <span className="text-flag">{flagged.length} flagged</span>}
      </div>
      <ol className="grid grid-cols-[repeat(auto-fill,minmax(2.5rem,1fr))] gap-1.5">
        {questions.map((q, i) => {
          const isAnswered = Boolean(answers[q.id])
          const isFlagged = flagged.includes(q.id)
          const isCurrent = i === current
          const state = [isAnswered ? 'answered' : 'not answered', isFlagged ? 'flagged' : ''].filter(Boolean).join(', ')
          return (
            <li key={q.id}>
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-current={isCurrent ? 'step' : undefined}
                aria-label={`Question ${i + 1}, ${state}`}
                className={`relative flex h-10 w-full items-center justify-center rounded border text-sm tabular-nums ${
                  isAnswered ? 'border-accent bg-accent-soft font-medium' : 'border-line bg-surface text-muted'
                } ${isCurrent ? 'ring-2 ring-ink ring-offset-1 ring-offset-paper' : 'hover:border-accent'}`}
              >
                {i + 1}
                {isFlagged && <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-flag" aria-hidden="true" />}
              </button>
            </li>
          )
        })}
      </ol>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm border border-accent bg-accent-soft" /> Answered
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-flag" /> Flagged
        </span>
      </div>
    </nav>
  )
}
