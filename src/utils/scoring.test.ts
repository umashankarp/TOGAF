import { describe, expect, it } from 'vitest'
import foundation from '../data/foundation.json'
import practitioner from '../data/practitioner.json'
import { exams } from './exams'
import { bestOptionFor, isPass, maxPointsFor, passMarkFor, pointsFor, scoreExam, toPercent } from './scoring'
import type { Exam, Question } from './types'

const mcq = (id: string, answer: string, section = 'S1'): Question => ({
  id,
  section,
  prompt: id,
  answer,
  options: ['A', 'B', 'C', 'D'].map((key) => ({ key, text: key })),
})

const gradientQ = (id: string, scores: Record<string, number>): Question => ({
  id,
  section: 'Scenarios',
  prompt: id,
  scores,
  options: Object.keys(scores).map((key) => ({ key, text: key })),
})

const makeExam = (questions: Question[], passPercent = 60, scoring: Exam['scoring'] = 'standard'): Exam => ({
  id: 'test',
  title: 'Test',
  description: '',
  scoring,
  durationMinutes: 10,
  passPercent,
  questions,
})

describe('pointsFor (standard)', () => {
  const q = mcq('q1', 'B')
  it('gives 1 for the correct answer', () => expect(pointsFor(q, 'B')).toBe(1))
  it('gives 0 for a wrong answer — no negative marking', () => expect(pointsFor(q, 'A')).toBe(0))
  it('gives 0 when unanswered', () => expect(pointsFor(q, undefined)).toBe(0))
  it('has a maximum of 1', () => expect(maxPointsFor(q)).toBe(1))
})

describe('pointsFor (gradient 5/3/1/0)', () => {
  const q = gradientQ('p1', { A: 1, B: 5, C: 0, D: 3, E: 0 })
  it('scores each option by its gradient value', () => {
    expect(pointsFor(q, 'B')).toBe(5)
    expect(pointsFor(q, 'D')).toBe(3)
    expect(pointsFor(q, 'A')).toBe(1)
    expect(pointsFor(q, 'C')).toBe(0)
  })
  it('scores an unknown option as 0', () => expect(pointsFor(q, 'Z')).toBe(0))
  it('has a maximum of 5 and knows the best option', () => {
    expect(maxPointsFor(q)).toBe(5)
    expect(bestOptionFor(q)).toBe('B')
  })
})

describe('pass mark and pass/fail', () => {
  it('matches the real Foundation pass mark: 24 of 40 at 60%', () => {
    expect(passMarkFor(40, 60)).toBe(24)
    expect(isPass(24, 40, 60)).toBe(true)
    expect(isPass(23, 40, 60)).toBe(false)
  })
  it('rejects the legacy TOGAF 9 figure of 22/40', () => expect(isPass(22, 40, 60)).toBe(false))
  it('matches the 60-question mock: 36 of 60', () => {
    expect(passMarkFor(60, 60)).toBe(36)
    expect(isPass(36, 60, 60)).toBe(true)
    expect(isPass(35, 60, 60)).toBe(false)
  })
  it('rounds the pass mark up when 60% is not a whole number', () => {
    expect(passMarkFor(10, 65)).toBe(7) // 6.5 → 7
    expect(isPass(6, 10, 65)).toBe(false)
  })
  it('handles floating point exactly at the boundary', () => {
    expect(passMarkFor(10, 70)).toBe(7) // 10*70/100 = 7.000000000000001 in floats
  })
  it('never passes an empty exam', () => expect(isPass(0, 0, 60)).toBe(false))
  it('rounds percentages to one decimal place', () => {
    expect(toPercent(2, 3)).toBe(66.7)
    expect(toPercent(0, 0)).toBe(0)
  })
})

describe('scoreExam', () => {
  it('totals points, counts and sections for a standard paper', () => {
    const exam = makeExam([mcq('1', 'A', 'X'), mcq('2', 'B', 'X'), mcq('3', 'C', 'Y'), mcq('4', 'D', 'Y'), mcq('5', 'A', 'Y')])
    const r = scoreExam(exam, { '1': 'A', '2': 'A', '3': 'C', '4': 'D' })
    expect(r.score).toBe(3)
    expect(r.maxScore).toBe(5)
    expect(r.percent).toBe(60)
    expect(r.passed).toBe(true)
    expect(r.passMark).toBe(3)
    expect(r.answeredCount).toBe(4)
    expect(r.correctCount).toBe(3)
    expect(r.sections).toEqual([
      { section: 'X', score: 1, maxScore: 2, percent: 50 },
      { section: 'Y', score: 2, maxScore: 3, percent: 66.7 },
    ])
    expect(r.questions[4]).toMatchObject({ selected: undefined, points: 0, correct: false })
  })

  it('scores a gradient paper out of 5 per question', () => {
    const qs = Array.from({ length: 8 }, (_, i) => gradientQ(`p${i}`, { A: 5, B: 3, C: 1, D: 0, E: 0 }))
    const exam = makeExam(qs, 60, 'gradient')
    // 4 best (20) + 1 second (3) + 1 third (1) = 24 / 40 → exactly the pass mark
    const answers = { p0: 'A', p1: 'A', p2: 'A', p3: 'A', p4: 'B', p5: 'C', p6: 'D' }
    const r = scoreExam(exam, answers)
    expect(r.maxScore).toBe(40)
    expect(r.score).toBe(24)
    expect(r.passed).toBe(true)
    expect(r.correctCount).toBe(4)
    expect(scoreExam(exam, { ...answers, p5: 'D' }).passed).toBe(false)
  })

  it('scores a blank paper as zero and fails it', () => {
    const r = scoreExam(makeExam([mcq('1', 'A')]), {})
    expect(r).toMatchObject({ score: 0, passed: false, answeredCount: 0 })
  })
})

describe('bundled exam data', () => {
  it.each(exams.map((e) => [e.id, e] as const))('%s: ids are unique and every question is answerable', (_id, exam) => {
    const ids = exam.questions.map((q) => q.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const q of exam.questions) {
      const keys = q.options.map((o) => o.key)
      expect(new Set(keys).size).toBe(keys.length)
      if (exam.scoring === 'standard') expect(keys).toContain(q.answer)
      else {
        expect(Object.keys(q.scores!).sort()).toEqual([...keys].sort())
        expect(Object.values(q.scores!)).toContain(5)
      }
    }
  })

  it('Foundation mock 2 matches the real paper: 40 questions weighted 8/14/6/4/3/5', () => {
    const exam = exams.find((e) => e.id === 'foundation-2')!
    const bySection: Record<string, number> = {}
    for (const q of exam.questions) bySection[q.section] = (bySection[q.section] ?? 0) + 1
    expect(exam.questions).toHaveLength(40)
    expect(bySection).toEqual({ Concepts: 8, 'Introduction to the ADM': 14, 'ADM Techniques': 6, 'Applying the ADM': 4, 'Architecture Governance': 3, 'Architecture Content': 5 })
  })

  it('Practitioner mock 2 uses the real 5/3/1/0 four-option format', () => {
    const exam = exams.find((e) => e.id === 'practitioner-2')!
    for (const q of exam.questions) expect(Object.values(q.scores!).sort((a, b) => b - a)).toEqual([5, 3, 1, 0])
  })

  it('Foundation mock: every question has one valid answer and full marks score 100%', () => {
    const exam = foundation as Exam
    const all = Object.fromEntries(exam.questions.map((q) => [q.id, q.answer!]))
    for (const q of exam.questions) expect(q.options.map((o) => o.key)).toContain(q.answer)
    expect(scoreExam(exam, all)).toMatchObject({ score: 60, maxScore: 60, percent: 100, passed: true, passMark: 36 })
  })

  it('Practitioner mock: each scenario has exactly one 5, one 3 and one 1', () => {
    const exam = practitioner as Exam
    for (const q of exam.questions) {
      expect(Object.values(q.scores!).sort((a, b) => b - a)).toEqual([5, 3, 1, 0, 0])
    }
    expect(scoreExam(exam, {}).maxScore).toBe(40)
  })
})
