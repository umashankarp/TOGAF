import { Link } from 'react-router-dom'
import { AdmWheel } from '../components/AdmWheel'
import { useExamHistory, useProgress } from '../hooks/useProgress'
import { getTopic, glossary, topics } from '../utils/content'
import { exams, getExam } from '../utils/exams'
import { readJSON, storageKeys } from '../utils/storage'
import type { ExamSession } from '../utils/types'

export function HomePage() {
  const { progress } = useProgress()
  const { history } = useExamHistory()
  const studied = progress.completedTopics.filter((s) => getTopic(s)).length
  const last = getTopic(progress.lastTopic)
  const known = progress.knownCards.length

  const inProgress = exams.filter(
    (e) => readJSON<{ session: ExamSession } | null>(storageKeys.session(e.id), null)?.session.status === 'in-progress',
  )

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:py-8 lg:px-10 lg:py-12">
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_26rem] lg:gap-10">
        <div>
          <h1 className="text-3xl font-semibold leading-[1.1] tracking-tight text-balance min-[400px]:text-4xl sm:text-5xl">
            Work your way round the ADM.
          </h1>
          <p className="mt-4 max-w-xl font-serif text-lg leading-relaxed text-muted">
            The full TOGAF 10 study guide, {glossary.length} glossary flashcards and timed mock papers for Part 1 and Part 2.
            Choose a phase on the cycle to start reading. Everything you do is saved in this browser.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {last ? (
              <Link to={`/topics/${last.slug}`} className="rounded bg-accent px-4 py-2.5 font-medium text-accent-ink hover:opacity-90">
                Continue: {last.shortTitle}
              </Link>
            ) : (
              <Link to="/topics/01_TOGAF_Overview" className="rounded bg-accent px-4 py-2.5 font-medium text-accent-ink hover:opacity-90">
                Start with the TOGAF overview
              </Link>
            )}
            <Link to="/exams" className="rounded border border-line bg-surface px-4 py-2.5 font-medium hover:border-accent">
              Take a mock exam
            </Link>
          </div>

          {inProgress.length > 0 && (
            <div className="mt-6 rounded-md border border-flag bg-flag-soft p-4 text-sm">
              <p className="font-medium">You have an unfinished paper.</p>
              <ul className="mt-1">
                {inProgress.map((e) => (
                  <li key={e.id}>
                    <Link to={`/exams/${e.id}`} className="font-medium text-flag underline underline-offset-2">
                      Resume {e.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-line pt-6 sm:gap-6 [&_dt]:text-xs sm:[&_dt]:text-sm">
            <div>
              <dt className="text-sm text-muted">Topics studied</dt>
              <dd className="mt-1 text-2xl font-semibold tabular-nums">
                {studied}
                <span className="text-base font-normal text-muted"> / {topics.length}</span>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Cards known</dt>
              <dd className="mt-1 text-2xl font-semibold tabular-nums">
                {known}
                <span className="text-base font-normal text-muted"> / {glossary.length}</span>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Papers taken</dt>
              <dd className="mt-1 text-2xl font-semibold tabular-nums">{history.length}</dd>
            </div>
          </dl>
        </div>

        <div className="flex justify-center">
          <AdmWheel completed={progress.completedTopics} />
        </div>
      </div>

      <section aria-labelledby="recent-heading" className="mt-16">
        <h2 id="recent-heading" className="text-xl font-semibold">
          Recent exam scores
        </h2>
        {history.length === 0 ? (
          <p className="mt-3 text-muted">
            No papers taken yet. The <Link to="/exams/warmup" className="text-accent underline underline-offset-2">warm-up paper</Link>{' '}
            takes 15 minutes.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[32rem] text-sm">
              <thead>
                <tr className="border-b border-line text-left text-muted">
                  <th className="py-2 pr-4 font-medium">Paper</th>
                  <th className="py-2 pr-4 font-medium">Date</th>
                  <th className="py-2 pr-4 text-right font-medium">Score</th>
                  <th className="py-2 font-medium">Result</th>
                </tr>
              </thead>
              <tbody>
                {history.slice(0, 8).map((a) => (
                  <tr key={a.finishedAt} className="border-b border-line">
                    <td className="py-2.5 pr-4">{getExam(a.examId)?.title ?? a.examId}</td>
                    <td className="py-2.5 pr-4 text-muted">
                      {new Date(a.finishedAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
                    </td>
                    <td className="py-2.5 pr-4 text-right tabular-nums">
                      {a.score}/{a.maxScore} <span className="text-muted">({a.percent}%)</span>
                    </td>
                    <td className={`py-2.5 font-medium ${a.passed ? 'text-pass' : 'text-fail'}`}>{a.passed ? 'Pass' : 'Fail'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}
