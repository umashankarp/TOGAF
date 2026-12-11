import { describe, expect, it } from 'vitest'
import {
  clearAnswer,
  createSession,
  goToQuestion,
  resumeSession,
  selectAnswer,
  serializeSession,
  submitSession,
  toAttempt,
  toggleFlag,
} from './examSession'
import { getRemaining } from './timer'
import type { Exam, ExamSession } from './types'

const MIN = 60_000
const T0 = 1_700_000_000_000

const exam: Exam = {
  id: 'mini',
  title: 'Mini',
  description: '',
  scoring: 'standard',
  durationMinutes: 10,
  passPercent: 60,
  questions: ['A', 'B', 'C'].map((answer, i) => ({
    id: `q${i + 1}`,
    section: 'S',
    prompt: '',
    answer,
    options: ['A', 'B', 'C', 'D'].map((key) => ({ key, text: key })),
  })),
}

/** Simulates writing to and reading back from localStorage. */
const roundTrip = (s: ExamSession, now: number): ExamSession => JSON.parse(JSON.stringify(serializeSession(s, now)))

describe('exam session', () => {
  it('records answers and flags, and clamps navigation', () => {
    let s = createSession(exam, T0)
    s = selectAnswer(s, 'q1', 'A')
    s = selectAnswer(s, 'q1', 'B')
    s = selectAnswer(s, 'q2', 'B')
    s = clearAnswer(s, 'q2')
    s = toggleFlag(s, 'q3')
    expect(s.answers).toEqual({ q1: 'B' })
    expect(s.flagged).toEqual(['q3'])
    expect(toggleFlag(s, 'q3').flagged).toEqual([])
    expect(goToQuestion(s, 99, 3).current).toBe(2)
    expect(goToQuestion(s, -1, 3).current).toBe(0)
  })

  it('survives a page refresh with answers, position and remaining time intact', () => {
    let s = createSession(exam, T0)
    s = selectAnswer(s, 'q1', 'A')
    s = goToQuestion(s, 1, 3)
    const saved = roundTrip(s, T0 + 3 * MIN)
    const restored = resumeSession(saved, T0 + 3 * MIN + 2000, false)
    expect(restored.answers).toEqual({ q1: 'A' })
    expect(restored.current).toBe(1)
    expect(restored.status).toBe('in-progress')
    expect(getRemaining(restored.timer, T0 + 3 * MIN + 2000)).toBe(7 * MIN)
  })

  it('keeps a paused attempt paused after a refresh', () => {
    const saved = roundTrip(createSession(exam, T0), T0 + MIN)
    const restored = resumeSession(saved, T0 + 30 * MIN, true)
    expect(restored.timer.runningSince).toBeNull()
    expect(getRemaining(restored.timer, T0 + 40 * MIN)).toBe(9 * MIN)
  })

  it('auto-submits a restored attempt that had no time left', () => {
    const saved = roundTrip(createSession(exam, T0), T0 + 10 * MIN)
    const restored = resumeSession(saved, T0 + 11 * MIN, false)
    expect(restored.status).toBe('submitted')
    expect(restored.timedOut).toBe(true)
  })

  it('locks answers after submission and stops the clock', () => {
    let s = selectAnswer(createSession(exam, T0), 'q1', 'A')
    s = submitSession(s, T0 + 4 * MIN)
    expect(selectAnswer(s, 'q2', 'B').answers).toEqual({ q1: 'A' })
    expect(getRemaining(s.timer, T0 + 9 * MIN)).toBe(6 * MIN)
    expect(submitSession(s, T0 + 5 * MIN)).toBe(s)
  })

  it('produces a history entry with score and time used', () => {
    let s = createSession(exam, T0)
    s = selectAnswer(s, 'q1', 'A')
    s = selectAnswer(s, 'q2', 'B')
    s = submitSession(s, T0 + 2 * MIN)
    expect(toAttempt(exam, s)).toEqual({
      examId: 'mini',
      score: 2,
      maxScore: 3,
      percent: 66.7,
      passed: true,
      timeUsedMs: 2 * MIN,
      finishedAt: T0 + 2 * MIN,
    })
  })
})
