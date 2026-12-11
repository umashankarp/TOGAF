import { useMemo, useState } from 'react'
import { QuestionCard } from '../components/QuestionCard'
import { questionBank, type PracticeQuestion } from '../utils/exams'
import { maxPointsFor, pointsFor } from '../utils/scoring'

type Kind = 'foundation' | 'practitioner'

function shuffled<T>(items: T[]): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const kindOf = (q: PracticeQuestion): Kind => (q.scores ? 'practitioner' : 'foundation')

/**
 * Untimed practice: one question at a time from every paper, with the answer
 * and explanation shown as soon as you choose. Nothing here affects exam scores.
 */
export function PracticePage() {
  const [kind, setKind] = useState<Kind>('foundation')
  const [section, setSection] = useState('all')
  const [deck, setDeck] = useState<PracticeQuestion[] | null>(null)
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<string | undefined>()
  const [tally, setTally] = useState({ points: 0, max: 0, answered: 0 })

  const sections = useMemo(
    () => [...new Set(questionBank.filter((q) => kindOf(q) === kind).map((q) => q.section))].sort(),
    [kind],
  )
  const pool = questionBank.filter((q) => kindOf(q) === kind && (section === 'all' || q.section === section))

  const start = () => {
    setDeck(shuffled(pool))
    setIndex(0)
    setSelected(undefined)
    setTally({ points: 0, max: 0, answered: 0 })
  }

  const question = deck?.[index]
  const finished = deck !== null && index >= deck.length

  const choose = (key: string) => {
    if (!question || selected) return
    setSelected(key)
    setTally((t) => ({
      points: t.points + pointsFor(question, key),
      max: t.max + maxPointsFor(question),
      answered: t.answered + 1,
    }))
  }

  const next = () => {
    setSelected(undefined)
    setIndex((i) => i + 1)
  }

  const pct = tally.max ? Math.round((tally.points / tally.max) * 100) : 0

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-10">
      <h1 className="text-3xl font-semibold tracking-tight">Practice questions</h1>
      <p className="mt-2 font-serif text-lg leading-relaxed text-muted">
        Untimed practice from every mock paper ({questionBank.length} questions). You see the answer and the explanation as soon
        as you choose. Practice doesn’t count towards your exam scores.
      </p>

      {!deck && (
        <div className="mt-6 space-y-4 rounded-md border border-line bg-surface p-5">
          <fieldset>
            <legend className="text-sm text-muted">Question style</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {(['foundation', 'practitioner'] as Kind[]).map((k) => (
                <label
                  key={k}
                  className={`cursor-pointer rounded border px-3 py-1.5 text-sm ${
                    kind === k ? 'border-accent bg-accent-soft font-medium' : 'border-line'
                  }`}
                >
                  <input
                    type="radio"
                    name="kind"
                    value={k}
                    checked={kind === k}
                    onChange={() => {
                      setKind(k)
                      setSection('all')
                    }}
                    className="sr-only"
                  />
                  {k === 'foundation' ? 'Foundation (Part 1)' : 'Practitioner scenarios (Part 2)'}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-muted">Topic area</span>
            <select value={section} onChange={(e) => setSection(e.target.value)} className="rounded border border-line bg-paper px-2 py-2 text-base text-ink sm:py-1.5 sm:text-sm">
              <option value="all">All areas</option>
              {sections.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <button type="button" onClick={start} className="rounded bg-accent px-4 py-2 font-medium text-accent-ink hover:opacity-90">
            Start practising ({pool.length} questions)
          </button>
        </div>
      )}

      {deck && (
        <p className="mt-6 text-sm text-muted" aria-live="polite">
          {tally.answered} answered, {tally.points} of {tally.max} points ({pct}%)
          {!finished && `, question ${index + 1} of ${deck.length}`}
        </p>
      )}

      {question && !finished && (
        <div className="mt-4">
          <div className="rounded-lg border border-line bg-surface p-4 sm:p-7">
            <p className="mb-3 text-xs text-muted">From: {question.examTitle}</p>
            <QuestionCard
              key={question.examId + question.id}
              question={question}
              number={index + 1}
              total={deck!.length}
              selected={selected}
              onSelect={choose}
              review={Boolean(selected)}
            />
          </div>
          <div className="mt-4 flex flex-wrap justify-between gap-3">
            <button type="button" onClick={() => setDeck(null)} className="rounded border border-line px-4 py-2">
              Change topic
            </button>
            {selected ? (
              <button type="button" onClick={next} className="rounded bg-accent px-4 py-2 font-medium text-accent-ink" autoFocus>
                Next question
              </button>
            ) : (
              <button type="button" onClick={next} className="rounded border border-line px-4 py-2 text-muted">
                Skip
              </button>
            )}
          </div>
        </div>
      )}

      {finished && (
        <div className="mt-6 rounded-lg border border-dashed border-line p-8 text-center">
          <p className="text-lg font-medium">
            Done: {tally.points} of {tally.max} points ({pct}%).
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={start} className="rounded bg-accent px-4 py-2 font-medium text-accent-ink">
              Practise these again
            </button>
            <button type="button" onClick={() => setDeck(null)} className="rounded border border-line px-4 py-2">
              Choose another area
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
