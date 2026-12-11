import type { Answers, Exam, Question } from './types'

export interface QuestionResult {
  question: Question
  selected: string | undefined
  points: number
  maxPoints: number
  /** Standard: answer was right. Gradient: picked the best (full-marks) option. */
  correct: boolean
}

export interface SectionResult {
  section: string
  score: number
  maxScore: number
  percent: number
}

export interface ExamResult {
  score: number
  maxScore: number
  percent: number
  passed: boolean
  passMark: number
  answeredCount: number
  correctCount: number
  questions: QuestionResult[]
  sections: SectionResult[]
}

/** Highest points available for a question. */
export function maxPointsFor(question: Question): number {
  if (question.scores) return Math.max(0, ...Object.values(question.scores))
  return 1
}

/** Points earned for a selected option. Unanswered scores zero; there is no negative marking. */
export function pointsFor(question: Question, selected: string | undefined): number {
  if (!selected) return 0
  if (question.scores) return question.scores[selected] ?? 0
  return selected === question.answer ? 1 : 0
}

/** The option key that earns full marks. */
export function bestOptionFor(question: Question): string | undefined {
  if (!question.scores) return question.answer
  const max = maxPointsFor(question)
  return Object.keys(question.scores).find((k) => question.scores![k] === max)
}

export function toPercent(score: number, maxScore: number): number {
  if (maxScore <= 0) return 0
  return Math.round((score / maxScore) * 1000) / 10
}

/** Minimum whole score needed to reach passPercent (e.g. 60% of 40 → 24). */
export function passMarkFor(maxScore: number, passPercent: number): number {
  return Math.ceil((maxScore * passPercent) / 100 - 1e-9)
}

/** Pass when the score reaches the pass mark exactly or above. */
export function isPass(score: number, maxScore: number, passPercent: number): boolean {
  if (maxScore <= 0) return false
  return score >= passMarkFor(maxScore, passPercent)
}

export function scoreExam(exam: Exam, answers: Answers): ExamResult {
  const questions: QuestionResult[] = exam.questions.map((question) => {
    const selected = answers[question.id]
    const points = pointsFor(question, selected)
    const maxPoints = maxPointsFor(question)
    return { question, selected, points, maxPoints, correct: selected !== undefined && points === maxPoints }
  })

  const score = questions.reduce((sum, q) => sum + q.points, 0)
  const maxScore = questions.reduce((sum, q) => sum + q.maxPoints, 0)

  const bySection = new Map<string, { score: number; maxScore: number }>()
  for (const q of questions) {
    const entry = bySection.get(q.question.section) ?? { score: 0, maxScore: 0 }
    entry.score += q.points
    entry.maxScore += q.maxPoints
    bySection.set(q.question.section, entry)
  }

  return {
    score,
    maxScore,
    percent: toPercent(score, maxScore),
    passed: isPass(score, maxScore, exam.passPercent),
    passMark: passMarkFor(maxScore, exam.passPercent),
    answeredCount: questions.filter((q) => q.selected !== undefined).length,
    correctCount: questions.filter((q) => q.correct).length,
    questions,
    sections: [...bySection].map(([section, s]) => ({ section, ...s, percent: toPercent(s.score, s.maxScore) })),
  }
}
