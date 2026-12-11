export interface SearchDoc {
  id: string
  kind: 'topic' | 'glossary'
  title: string
  /** Secondary label, e.g. the topic a section or term belongs to. */
  context: string
  text: string
  /** Route to open when the result is chosen. */
  to: string
}

export interface SearchHit {
  doc: SearchDoc
  score: number
  snippet: string
}

export function tokenize(query: string): string[] {
  return query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1)
}

function countOccurrences(haystack: string, needle: string, cap = 20): number {
  let count = 0
  let from = 0
  while (count < cap) {
    const i = haystack.indexOf(needle, from)
    if (i === -1) break
    count++
    from = i + needle.length
  }
  return count
}

export function makeSnippet(text: string, terms: string[], radius = 90): string {
  const lower = text.toLowerCase()
  const positions = terms.map((t) => lower.indexOf(t)).filter((i) => i >= 0)
  if (positions.length === 0) return text.slice(0, radius * 2).trim() + (text.length > radius * 2 ? '…' : '')
  const at = Math.min(...positions)
  const start = Math.max(0, at - radius)
  const end = Math.min(text.length, at + radius)
  return (start > 0 ? '…' : '') + text.slice(start, end).trim() + (end < text.length ? '…' : '')
}

/**
 * Every query term must appear somewhere in the document. Title matches weigh
 * most, an exact phrase match adds a bonus, and glossary terms get a small boost.
 */
export function search(docs: SearchDoc[], query: string, limit = 40): SearchHit[] {
  const terms = tokenize(query)
  if (terms.length === 0) return []
  const phrase = query.trim().toLowerCase()
  const hits: SearchHit[] = []
  for (const doc of docs) {
    const title = doc.title.toLowerCase()
    const text = doc.text.toLowerCase()
    let score = 0
    let all = true
    for (const term of terms) {
      const inTitle = countOccurrences(title, term, 3)
      const inText = countOccurrences(text, term)
      if (inTitle + inText === 0) {
        all = false
        break
      }
      score += inTitle * 10 + Math.min(inText, 10)
    }
    if (!all) continue
    if (title === phrase) score += 40
    else if (title.includes(phrase)) score += 15
    if (terms.length > 1 && text.includes(phrase)) score += 8
    if (doc.kind === 'glossary') score += 3
    hits.push({ doc, score, snippet: makeSnippet(doc.text, terms) })
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit)
}
