import { storageKeys } from '../utils/storage'
import type { ExamAttempt } from '../utils/types'
import { useLocalStorage } from './useLocalStorage'

export interface StudyProgress {
  completedTopics: string[]
  knownCards: string[]
  lastTopic?: string
}

const empty: StudyProgress = { completedTopics: [], knownCards: [] }

function toggleIn(list: string[], id: string, on?: boolean): string[] {
  const has = list.includes(id)
  const want = on ?? !has
  if (want === has) return list
  return want ? [...list, id] : list.filter((x) => x !== id)
}

export function useProgress() {
  const [progress, setProgress] = useLocalStorage<StudyProgress>(storageKeys.progress, empty)
  return {
    progress,
    isComplete: (slug: string) => progress.completedTopics.includes(slug),
    toggleComplete: (slug: string) =>
      setProgress((p) => ({ ...p, completedTopics: toggleIn(p.completedTopics, slug) })),
    setLastTopic: (slug: string) => setProgress((p) => (p.lastTopic === slug ? p : { ...p, lastTopic: slug })),
    isKnown: (cardId: string) => progress.knownCards.includes(cardId),
    setKnown: (cardId: string, known: boolean) =>
      setProgress((p) => ({ ...p, knownCards: toggleIn(p.knownCards, cardId, known) })),
    resetCards: (cardIds: string[]) =>
      setProgress((p) => ({ ...p, knownCards: p.knownCards.filter((id) => !cardIds.includes(id)) })),
  }
}

export function useExamHistory() {
  const [history, setHistory] = useLocalStorage<ExamAttempt[]>(storageKeys.history, [])
  return {
    history,
    addAttempt: (a: ExamAttempt) => setHistory((h) => [a, ...h].slice(0, 50)),
    clearHistory: () => setHistory([]),
  }
}
