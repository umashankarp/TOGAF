import { Link } from 'react-router-dom'
import { useExamHistory } from '../hooks/useProgress'
import { maxPointsFor, passMarkFor } from '../utils/scoring'
import { exams } from '../utils/exams'
import { readJSON, storageKeys } from '../utils/storage'
import type { ExamSession } from '../utils/types'

export function ExamsPage() {
  const { history, clearHistory } = useExamHistory()

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 lg:px-10">
      <h1 className="text-3xl font-semibold tracking-tight">Mock exams</h1>
      <p className="mt-2 max-w-2xl font-serif text-lg leading-relaxed text-muted">
        Timed papers in the style of the real exams. Your answers and the clock are saved as you go, so refreshing or closing the
        tab won’t lose an attempt. The clock stops while the page is closed.
      </p>

      <ul className="mt-8 space-y-4">
        {exams.map((exam) => {
          const max = exam.questions.reduce((s, q) => s + maxPointsFor(q), 0)
          const saved = readJSON<{ session: ExamSession } | null>(storageKeys.session(exam.id), null)
          const resumable = saved?.session.status === 'in-progress'
          const attempts = history.filter((a) => a.examId === exam.id)
          const best = attempts.reduce<number | null>((b, a) => (b === null || a.percent > b ? a.percent : b), null)
          return (
            <li key={exam.id} className="rounded-lg border border-line bg-surface p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <h2 className="text-xl font-semibold">{exam.title}</h2>
                  <p className="mt-1 leading-relaxed text-muted">{exam.description}</p>
                </div>
                <Link
                  to={`/exams/${exam.id}`}
                  className={`shrink-0 rounded px-4 py-2 font-medium ${
                    resumable ? 'border border-flag bg-flag-soft text-flag' : 'bg-accent text-accent-ink hover:opacity-90'
                  }`}
                >
                  {resumable ? 'Resume paper' : 'Start paper'}
                </Link>
              </div>
              <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-sm">
                <div>
                  <dt className="inline text-muted">Questions </dt>
                  <dd className="inline font-medium">{exam.questions.length}</dd>
                </div>
                <div>
                  <dt className="inline text-muted">Time </dt>
                  <dd className="inline font-medium">{exam.durationMinutes} min</dd>
                </div>
                <div>
                  <dt className="inline text-muted">Pass mark </dt>
                  <dd className="inline font-medium">
                    {passMarkFor(max, exam.passPercent)} of {max} ({exam.passPercent}%)
                  </dd>
                </div>
                {best !== null && (
                  <div>
                    <dt className="inline text-muted">Best </dt>
                    <dd className="inline font-medium">{best}%</dd>
                  </div>
                )}
              </dl>
            </li>
          )
        })}
      </ul>

      {history.length > 0 && (
        <p className="mt-8 text-sm text-muted">
          {history.length} attempt{history.length === 1 ? '' : 's'} saved.{' '}
          <button
            type="button"
            className="text-accent underline underline-offset-2"
            onClick={() => {
              if (confirm('Delete all saved exam scores? Topics and flashcard progress are kept.')) clearHistory()
            }}
          >
            Delete score history
          </button>
        </p>
      )}
    </div>
  )
}
