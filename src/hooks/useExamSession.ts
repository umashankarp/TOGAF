import { useCallback, useEffect, useRef, useState } from 'react'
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
} from '../utils/examSession'
import { readJSON, removeKey, storageKeys, writeJSON } from '../utils/storage'
import { getRemaining, isExpired, pauseTimer, startTimer } from '../utils/timer'
import type { Exam, ExamSession } from '../utils/types'
import { useExamHistory } from './useProgress'

interface Saved {
  session: ExamSession
  paused: boolean
}

function load(exam: Exam): { session: ExamSession | null; paused: boolean; alreadyRecorded: boolean } {
  const saved = readJSON<Saved | null>(storageKeys.session(exam.id), null)
  if (!saved?.session || saved.session.examId !== exam.id) return { session: null, paused: false, alreadyRecorded: false }
  return {
    session: resumeSession(saved.session, Date.now(), saved.paused),
    paused: saved.paused,
    // Only attempts submitted before this load are already in history.
    alreadyRecorded: saved.session.status === 'submitted',
  }
}

/**
 * Runs one exam attempt. Answers, flags, position and remaining time are saved
 * to localStorage on every change and once a second, so a refresh resumes the
 * attempt where it was.
 */
export function useExamSession(exam: Exam) {
  const [initial] = useState(() => load(exam))
  const [session, setSession] = useState<ExamSession | null>(initial.session)
  const [paused, setPaused] = useState(initial.paused)
  const [now, setNow] = useState(() => Date.now())
  const { addAttempt } = useExamHistory()
  const recorded = useRef(initial.alreadyRecorded)

  // Persist on every change.
  useEffect(() => {
    if (session) writeJSON(storageKeys.session(exam.id), { session: serializeSession(session, Date.now()), paused })
  }, [session, paused, exam.id])

  // Tick: refresh the display, save the clock, and auto-submit at zero.
  useEffect(() => {
    if (!session || session.status !== 'in-progress' || paused) return
    const id = window.setInterval(() => {
      const t = Date.now()
      setNow(t)
      if (isExpired(session.timer, t)) setSession((s) => (s ? submitSession(s, t, true) : s))
      else writeJSON(storageKeys.session(exam.id), { session: serializeSession(session, t), paused: false })
    }, 250)
    return () => window.clearInterval(id)
  }, [session, paused, exam.id])

  // Save the latest clock value when the page is closed or refreshed.
  useEffect(() => {
    const save = () => {
      if (session) writeJSON(storageKeys.session(exam.id), { session: serializeSession(session, Date.now()), paused })
    }
    window.addEventListener('pagehide', save)
    return () => window.removeEventListener('pagehide', save)
  }, [session, paused, exam.id])

  // Record the attempt in history once, when it is submitted.
  useEffect(() => {
    if (session?.status === 'submitted' && !recorded.current) {
      recorded.current = true
      addAttempt(toAttempt(exam, session))
    }
  }, [session, exam, addAttempt])

  const total = exam.questions.length
  const update = useCallback((fn: (s: ExamSession) => ExamSession) => setSession((s) => (s ? fn(s) : s)), [])

  return {
    session,
    paused,
    remainingMs: session ? getRemaining(session.timer, now) : exam.durationMinutes * 60_000,
    start: () => {
      recorded.current = false
      const t = Date.now()
      setNow(t)
      setPaused(false)
      setSession(createSession(exam, t))
    },
    answer: (questionId: string, key: string) => update((s) => selectAnswer(s, questionId, key)),
    clear: (questionId: string) => update((s) => clearAnswer(s, questionId)),
    flag: (questionId: string) => update((s) => toggleFlag(s, questionId)),
    goTo: (index: number) => update((s) => goToQuestion(s, index, total)),
    pause: () => {
      update((s) => ({ ...s, timer: pauseTimer(s.timer, Date.now()) }))
      setPaused(true)
    },
    resume: () => {
      const t = Date.now()
      setNow(t)
      update((s) => ({ ...s, timer: startTimer(s.timer, t) }))
      setPaused(false)
    },
    submit: () => {
      setPaused(false)
      update((s) => submitSession(s, Date.now()))
    },
    discard: () => {
      removeKey(storageKeys.session(exam.id))
      setPaused(false)
      setSession(null)
    },
  }
}
