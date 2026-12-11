import type { Exam, ExamAttempt, ExamSession } from './types'
import { scoreExam } from './scoring'
import { createTimer, getElapsed, isExpired, pauseTimer, snapshotTimer, startTimer } from './timer'

// Pure state transitions for an exam attempt. The useExamSession hook wires
// these to React state and localStorage.

export function createSession(exam: Exam, now: number): ExamSession {
  return {
    examId: exam.id,
    answers: {},
    flagged: [],
    current: 0,
    timer: startTimer(createTimer(exam.durationMinutes * 60_000), now),
    status: 'in-progress',
    startedAt: now,
  }
}

export function selectAnswer(session: ExamSession, questionId: string, key: string): ExamSession {
  if (session.status !== 'in-progress') return session
  return { ...session, answers: { ...session.answers, [questionId]: key } }
}

export function clearAnswer(session: ExamSession, questionId: string): ExamSession {
  if (session.status !== 'in-progress') return session
  const answers = { ...session.answers }
  delete answers[questionId]
  return { ...session, answers }
}

export function toggleFlag(session: ExamSession, questionId: string): ExamSession {
  const flagged = session.flagged.includes(questionId)
    ? session.flagged.filter((id) => id !== questionId)
    : [...session.flagged, questionId]
  return { ...session, flagged }
}

export function goToQuestion(session: ExamSession, index: number, total: number): ExamSession {
  const current = Math.min(Math.max(0, index), Math.max(0, total - 1))
  return { ...session, current }
}

export function submitSession(session: ExamSession, now: number, timedOut = false): ExamSession {
  if (session.status === 'submitted') return session
  return { ...session, status: 'submitted', submittedAt: now, timedOut, timer: pauseTimer(session.timer, now) }
}

/** What gets written to localStorage: the clock is stored paused at its current value. */
export function serializeSession(session: ExamSession, now: number): ExamSession {
  return { ...session, timer: snapshotTimer(session.timer, now) }
}

/**
 * Restores a saved session after a refresh. In-progress exams resume their
 * clock from the saved remaining time unless the user had paused.
 */
export function resumeSession(saved: ExamSession, now: number, wasPaused: boolean): ExamSession {
  if (saved.status !== 'in-progress' || wasPaused) return saved
  const resumed = { ...saved, timer: startTimer(saved.timer, now) }
  return isExpired(resumed.timer, now) ? submitSession(resumed, now, true) : resumed
}

export function toAttempt(exam: Exam, session: ExamSession): ExamAttempt {
  const result = scoreExam(exam, session.answers)
  return {
    examId: exam.id,
    score: result.score,
    maxScore: result.maxScore,
    percent: result.percent,
    passed: result.passed,
    timeUsedMs: getElapsed(session.timer, session.submittedAt ?? Date.now()),
    finishedAt: session.submittedAt ?? Date.now(),
  }
}
