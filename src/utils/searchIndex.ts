import { glossary, sectionsOf, topics } from './content'
import type { SearchDoc } from './search'

let cached: SearchDoc[] | null = null

/** Built lazily on first search: one document per topic section and per glossary term. */
export function getSearchIndex(): SearchDoc[] {
  if (cached) return cached
  const docs: SearchDoc[] = []
  for (const topic of topics) {
    for (const section of sectionsOf(topic)) {
      docs.push({
        id: `${topic.slug}#${section.id}`,
        kind: 'topic',
        title: section.id ? section.heading : topic.shortTitle,
        context: `${topic.number} ${topic.shortTitle}`,
        text: section.text,
        to: `/topics/${topic.slug}${section.id ? `?section=${encodeURIComponent(section.id)}` : ''}`,
      })
    }
  }
  for (const entry of glossary) {
    docs.push({
      id: `g:${entry.id}`,
      kind: 'glossary',
      title: entry.term,
      context: entry.topicTitle,
      text: `${entry.definition} ${entry.notThis}`,
      to: `/glossary?term=${encodeURIComponent(entry.id)}`,
    })
  }
  cached = docs
  return docs
}
