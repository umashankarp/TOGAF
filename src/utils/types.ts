export interface Option {
  key: string
  text: string
}

export interface Question {
  id: string
  section: string
  /** Practitioner questions carry a background scenario. */
  scenario?: string
  prompt: string
  options: Option[]
  /** Standard scoring: the single correct option key. */
  answer?: string
  /** Gradient scoring: points per option key (5 / 3 / 1 / 0). */
  scores?: Record<string, number>
  explanation?: string
  /** Topic slug (Markdown file name without .md) to revise from. */
  topic?: string
}

export type ScoringMode = 'standard' | 'gradient'

export interface Exam {
  id: string
  title: string
  description: string
  scoring: ScoringMode
  durationMinutes: number
  passPercent: number
  questions: Question[]
}

export type Answers = Record<string, string>

export interface TimerState {
  durationMs: number
  /** Time left at the moment the timer was last paused or started. */
  remainingMs: number
  /** Epoch ms when the timer was (re)started; null while paused. */
  runningSince: number | null
}

export interface ExamSession {
  examId: string
  answers: Answers
  flagged: string[]
  current: number
  timer: TimerState
  status: 'in-progress' | 'submitted'
  startedAt: number
  submittedAt?: number
  /** Set when time ran out rather than the user submitting. */
  timedOut?: boolean
}

export interface ExamAttempt {
  examId: string
  score: number
  maxScore: number
  percent: number
  passed: boolean
  timeUsedMs: number
  finishedAt: number
}
