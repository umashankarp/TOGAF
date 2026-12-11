import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ExamTimer } from '../components/ExamTimer'
import { QuestionCard } from '../components/QuestionCard'
import { QuestionNavigator } from '../components/QuestionNavigator'
import { ResultSummary } from '../components/ResultSummary'
import { useExamSession } from '../hooks/useExamSession'
import { getExam } from '../utils/exams'
import { maxPointsFor, passMarkFor, scoreExam } from '../utils/scoring'
import { getElapsed } from '../utils/timer'
import type { Exam } from '../utils/types'
import { NotFoundPage } from './NotFoundPage'

export function ExamPage() {
  const { examId } = useParams()
  const exam = getExam(examId)
  if (!exam) return <NotFoundPage />
  return <ExamRunner key={exam.id} exam={exam} />
}

function ExamRunner({ exam }: { exam: Exam }) {
  const s = useExamSession(exam)
  const [confirming, setConfirming] = useState(false)
  const [showNav, setShowNav] = useState(false)
  const session = s.session
  const total = exam.questions.length
  const max = exam.questions.reduce((sum, q) => sum + maxPointsFor(q), 0)
  const result = useMemo(() => (session?.status === 'submitted' ? scoreExam(exam, session.answers) : null), [exam, session])

  // ---- Before starting ----
  if (!session) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 lg:px-10">
        <Link to="/exams" className="text-sm text-muted hover:text-ink">
          ← All mock exams
        </Link>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">{exam.title}</h1>
        <p className="mt-3 font-serif text-lg leading-relaxed text-muted">{exam.description}</p>
        <ul className="mt-6 space-y-2 border-y border-line py-5">
          <li>
            <strong>{total}</strong> questions in <strong>{exam.durationMinutes} minutes</strong>
          </li>
          <li>
            Pass mark <strong>{passMarkFor(max, exam.passPercent)}</strong> of {max} ({exam.passPercent}%)
          </li>
          <li>
            {exam.scoring === 'gradient'
              ? 'Each scenario scores 5, 3, 1 or 0 points depending on how good your chosen option is.'
              : 'One point per correct answer. No marks are lost for wrong answers, so answer everything.'}
          </li>
          <li>The paper submits itself when time runs out. You can flag questions and come back to them.</li>
        </ul>
        <button type="button" onClick={s.start} className="mt-8 rounded bg-accent px-5 py-2.5 font-medium text-accent-ink hover:opacity-90">
          Start the clock
        </button>
      </div>
    )
  }

  // ---- Results ----
  if (session.status === 'submitted' && result) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 lg:px-10">
        <Link to="/exams" className="text-sm text-muted hover:text-ink">
          ← All mock exams
        </Link>
        <h1 className="mb-6 mt-3 text-3xl font-semibold tracking-tight">{exam.title}: results</h1>
        <ResultSummary
          exam={exam}
          result={result}
          timeUsedMs={getElapsed(session.timer, session.submittedAt ?? session.startedAt)}
          timedOut={session.timedOut}
          flagged={session.flagged}
          onRetake={() => {
            s.discard()
            s.start()
          }}
        />
      </div>
    )
  }

  // ---- In progress ----
  const question = exam.questions[session.current]
  const unanswered = exam.questions.filter((q) => !session.answers[q.id]).length

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 lg:px-10">
      <div className="sticky top-14 z-10 -mx-4 flex items-center justify-between gap-2 border-b border-line bg-paper/95 px-4 py-2.5 backdrop-blur sm:gap-3 sm:py-3 lg:-mx-10 lg:px-10">
        <h1 className="min-w-0 flex-1 truncate text-sm font-semibold sm:text-base">{exam.title}</h1>
        <div className="flex shrink-0 items-center gap-2">
          <ExamTimer
            remainingMs={s.remainingMs}
            durationMs={session.timer.durationMs}
            paused={s.paused}
            onPause={s.pause}
            onResume={s.resume}
          />
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="rounded bg-accent px-3 py-1.5 text-sm font-medium text-accent-ink hover:opacity-90"
          >
            Submit
          </button>
        </div>
      </div>

      {s.paused ? (
        <div className="mx-auto mt-16 max-w-md text-center">
          <p className="text-xl font-semibold">Paper paused</p>
          <p className="mt-2 text-muted">Questions are hidden while the clock is stopped.</p>
          <button type="button" onClick={s.resume} className="mt-6 rounded bg-accent px-5 py-2.5 font-medium text-accent-ink">
            Resume
          </button>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 sm:mt-6 lg:grid-cols-[1fr_17rem] lg:gap-8">
          <div className="min-w-0">
            <div className="rounded-lg border border-line bg-surface p-4 sm:p-7">
              <QuestionCard
                key={question.id}
                question={question}
                number={session.current + 1}
                total={total}
                selected={session.answers[question.id]}
                onSelect={(k) => s.answer(question.id, k)}
                flagged={session.flagged.includes(question.id)}
                onToggleFlag={() => s.flag(question.id)}
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => s.goTo(session.current - 1)}
                disabled={session.current === 0}
                className="rounded border border-line bg-surface px-4 py-2 disabled:opacity-40"
              >
                Previous
              </button>
              {session.answers[question.id] && (
                <button type="button" onClick={() => s.clear(question.id)} className="text-sm text-muted underline underline-offset-2">
                  Clear answer
                </button>
              )}
              {session.current < total - 1 ? (
                <button type="button" onClick={() => s.goTo(session.current + 1)} className="rounded bg-accent px-4 py-2 font-medium text-accent-ink">
                  Next
                </button>
              ) : (
                <button type="button" onClick={() => setConfirming(true)} className="rounded bg-accent px-4 py-2 font-medium text-accent-ink">
                  Finish
                </button>
              )}
            </div>
          </div>
          {/* On phones the navigator sits above the question, collapsed to one line. */}
          <aside className="order-first lg:sticky lg:top-32 lg:order-none lg:self-start">
            <button
              type="button"
              onClick={() => setShowNav((v) => !v)}
              aria-expanded={showNav}
              aria-controls="question-nav"
              className="flex w-full items-center justify-between rounded-md border border-line bg-surface px-4 py-2.5 text-sm lg:hidden"
            >
              <span>
                <span className="font-medium">Question {session.current + 1}</span>
                <span className="text-muted">
                  {' '}
                  · {total - unanswered}/{total} answered
                  {session.flagged.length > 0 && ` · ${session.flagged.length} flagged`}
                </span>
              </span>
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" className={`text-muted transition-transform ${showNav ? 'rotate-180' : ''}`}>
                <path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div id="question-nav" className={`${showNav ? 'mt-3 block' : 'hidden'} lg:mt-0 lg:block`}>
            <QuestionNavigator
              questions={exam.questions}
              answers={session.answers}
              flagged={session.flagged}
              current={session.current}
              onSelect={(i) => {
                s.goTo(i)
                setShowNav(false)
              }}
            />
            <button
              type="button"
              onClick={() => {
                if (confirm('Abandon this attempt? Your answers will be deleted and nothing is scored.')) s.discard()
              }}
              className="mt-6 text-sm text-muted underline underline-offset-2 hover:text-fail"
            >
              Abandon attempt
            </button>
            </div>
          </aside>
        </div>
      )}

      {confirming && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/40 p-4" role="presentation" onClick={() => setConfirming(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="submit-title"
            className="w-full max-w-md rounded-lg border border-line bg-surface p-6"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.key === 'Escape' && setConfirming(false)}
          >
            <h2 id="submit-title" className="text-xl font-semibold">
              Submit your answers?
            </h2>
            <p className="mt-2 text-muted">
              {unanswered > 0
                ? `${unanswered} question${unanswered === 1 ? ' is' : 's are'} unanswered and will score zero.`
                : 'You have answered every question.'}
              {session.flagged.length > 0 && ` ${session.flagged.length} flagged for review.`}
            </p>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button type="button" autoFocus onClick={() => setConfirming(false)} className="rounded border border-line px-4 py-2">
                Keep going
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirming(false)
                  s.submit()
                }}
                className="rounded bg-accent px-4 py-2 font-medium text-accent-ink"
              >
                Submit answers
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
