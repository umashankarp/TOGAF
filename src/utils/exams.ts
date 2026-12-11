import type { Exam, Question } from './types'
import warmup from '../data/warmup.json'
import foundation from '../data/foundation.json'
import foundation2 from '../data/foundation-2.json'
import practitioner from '../data/practitioner.json'
import practitioner2 from '../data/practitioner-2.json'

// To add a paper: drop a JSON file in src/data with the same shape and list it here.
export const exams: Exam[] = [warmup, foundation, foundation2, practitioner, practitioner2] as Exam[]

export function getExam(id: string | undefined): Exam | undefined {
  return exams.find((e) => e.id === id)
}

export interface PracticeQuestion extends Question {
  examId: string
  examTitle: string
}

/** Every question from every paper, tagged with the paper it came from. */
export const questionBank: PracticeQuestion[] = exams.flatMap((exam) =>
  exam.questions.map((q) => ({ ...q, examId: exam.id, examTitle: exam.title })),
)
