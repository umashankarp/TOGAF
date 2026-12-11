import { useState } from 'react'
import type { ExamResult } from '../utils/scoring'
import { formatDuration } from '../utils/timer'
import type { Exam } from '../utils/types'
import { QuestionCard } from './QuestionCard'

interface ResultSummaryProps {
  exam: Exam
  result: ExamResult
  timeUsedMs: number
  timedOut?: boolean
  flagged: string[]
  onRetake: () => void
}

type Filter = 'all' | 'missed' | 'flagged'

export function ResultSummary({ exam, result, timeUsedMs, timedOut, flagged, onRetake }: ResultSummaryProps) {
  const [filter, setFilter] = useState<Filter>(result.correctCount < result.questions.length ? 'missed' : 'all')
  const gradient = exam.scoring === 'gradient'
  const reviewList = result.questions
    .map((r, i) => ({ ...r, index: i }))
    .filter((r) => filter === 'all' || (filter === 'missed' ? !r.correct : flagged.includes(r.question.id)))
  const passPct = exam.passPercent

  return (
    <div>
      <section
        aria-labelledby="result-heading"
        className={`rounded-lg border-2 p-6 sm:p-8 ${result.passed ? 'border-pass bg-pass-soft' : 'border-fail bg-fail-soft'}`}
      >
        <h2 id="result-heading" className={`text-3xl font-semibold tracking-tight ${result.passed ? 'text-pass' : 'text-fail'}`}>
          {result.passed ? 'Pass' : 'Not yet a pass'}
        </h2>
        <p className="mt-2 text-lg">
          You scored <strong className="tabular-nums">{result.score}</strong> of {result.maxScore}
          {gradient ? ' points' : ''} ({result.percent}%). The pass mark is {result.passMark} ({passPct}%).
        </p>

        {/* Score bar with the pass mark drawn on it */}
        <div className="relative mt-5 h-3 rounded-full bg-surface" aria-hidden="true">
          <div
            className={`h-3 rounded-full ${result.passed ? 'bg-pass' : 'bg-fail'}`}
            style={{ width: `${Math.min(100, result.percent)}%` }}
          />
          <div className="absolute -top-1.5 h-6 w-0.5 bg-ink" style={{ left: `${passPct}%` }} />
        </div>
        <p className="mt-1.5 text-xs text-muted" style={{ paddingLeft: `calc(${passPct}% - 2rem)` }} aria-hidden="true">
          Pass mark
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
          <div>
            <dt className="text-muted">{gradient ? 'Best answer chosen' : 'Correct'}</dt>
            <dd className="text-lg font-semibold tabular-nums">
              {result.correctCount} / {result.questions.length}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Answered</dt>
            <dd className="text-lg font-semibold tabular-nums">
              {result.answeredCount} / {result.questions.length}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Time used</dt>
            <dd className="text-lg font-semibold tabular-nums">{formatDuration(timeUsedMs)}</dd>
          </div>
          <div>
            <dt className="text-muted">Time allowed</dt>
            <dd className="text-lg font-semibold tabular-nums">{exam.durationMinutes} min</dd>
          </div>
        </dl>
        {timedOut && <p className="mt-4 text-sm font-medium">Time ran out, so the paper was submitted automatically.</p>}
        <button
          type="button"
          onClick={onRetake}
          className="mt-6 rounded bg-accent px-4 py-2 font-medium text-accent-ink hover:opacity-90"
        >
          Retake this paper
        </button>
      </section>

      <section aria-labelledby="sections-heading" className="mt-10">
        <h2 id="sections-heading" className="text-xl font-semibold">
          By section
        </h2>
        <table className="mt-3 w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left text-muted">
              <th className="py-2 pr-3 font-medium">Section</th>
              <th className="py-2 pr-3 text-right font-medium">Score</th>
              <th className="hidden w-1/3 py-2 font-medium sm:table-cell">
                <span className="sr-only">Bar</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {result.sections.map((s) => (
              <tr key={s.section} className="border-b border-line">
                <td className="py-2.5 pr-3">{s.section}</td>
                <td className="py-2.5 pr-3 text-right tabular-nums">
                  {s.score}/{s.maxScore}
                  <span className="ml-2 text-muted">{Math.round(s.percent)}%</span>
                </td>
                <td className="hidden py-2.5 sm:table-cell">
                  <div className="h-2 rounded-full bg-sunken">
                    <div
                      className={`h-2 rounded-full ${s.percent >= passPct ? 'bg-pass' : 'bg-fail'}`}
                      style={{ width: `${s.percent}%` }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section aria-labelledby="review-heading" className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="review-heading" className="text-xl font-semibold">
            Review answers
          </h2>
          <div role="group" aria-label="Show" className="flex rounded border border-line bg-surface p-0.5 text-sm">
            {(['missed', 'flagged', 'all'] as Filter[]).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded px-3 py-1 ${filter === f ? 'bg-accent text-accent-ink' : 'text-muted hover:text-ink'}`}
              >
                {f === 'missed' ? (gradient ? 'Not best' : 'Incorrect') : f === 'flagged' ? 'Flagged' : 'All'}
              </button>
            ))}
          </div>
        </div>
        {reviewList.length === 0 && (
          <p className="mt-6 text-muted">
            {filter === 'flagged' ? 'You did not flag any questions.' : 'Nothing to review here: every answer was right.'}
          </p>
        )}
        <ol className="mt-6 space-y-6">
          {reviewList.map((r) => (
            <li key={r.question.id} className="rounded-lg border border-line bg-surface p-5 sm:p-6">
              <QuestionCard question={r.question} number={r.index + 1} total={result.questions.length} selected={r.selected} review />
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
