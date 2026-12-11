import GithubSlugger from 'github-slugger'

// Study content lives in src/content/*.md. Every file whose name starts with two
// digits becomes a topic; the glossary is built from each file's
// "Key Terms — Definition vs What It Is NOT" table.

const files = import.meta.glob('../content/*.md', { query: '?raw', import: 'default', eager: true }) as Record<
  string,
  string
>

export interface TopicHeading {
  id: string
  text: string
  depth: 2 | 3
}

export interface Topic {
  slug: string
  number: string
  title: string
  shortTitle: string
  group: TopicGroupId
  markdown: string
  headings: TopicHeading[]
}

export type TopicGroupId = 'start' | 'core' | 'cross' | 'techniques' | 'exam'

export const topicGroups: { id: TopicGroupId; title: string }[] = [
  { id: 'start', title: 'Start here' },
  { id: 'core', title: 'Framework and ADM phases' },
  { id: 'cross', title: 'Cross-cutting concepts' },
  { id: 'techniques', title: 'ADM techniques and applying the ADM' },
  { id: 'exam', title: 'Exam preparation' },
]

export interface GlossaryEntry {
  id: string
  term: string
  definition: string
  notThis: string
  topicSlug: string
  topicTitle: string
}

function groupFor(n: number): TopicGroupId {
  if (n === 0 || n === 36) return 'start'
  if (n <= 16) return 'core'
  if (n <= 25) return 'cross'
  if (n === 26 || n === 28 || n === 37) return 'exam'
  return 'techniques'
}

function shortTitleFrom(slug: string): string {
  const name = slug.replace(/^\d{2}_/, '').replace(/_/g, ' ')
  return name
    .replace(/^Phase ([A-H]) /, 'Phase $1: ')
    .replace(/ ADD$/, ' and ADD')
    .replace('Opportunities Solutions', 'Opportunities and Solutions')
    .replace('Views Viewpoints', 'Views and Viewpoints')
    .replace('Iteration Partitioning', 'Iteration and Partitioning')
    .replace('Business Scenarios Readiness', 'Business Scenarios and Readiness')
    .replace('Patterns Interoperability', 'Patterns and Interoperability')
    .replace('With Other', 'with Other')
    .replace('Capability Based', 'Capability-Based')
}

/** Removes inline Markdown so text can be shown plainly or searched. */
export function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/[─│┌┐└┘├┤┬┴┼═║╔╗╚╝╠╣╦╩╬+|=\-_]{2,}/g, ' '))
    .replace(/`([^`]*)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/(\*\*|__|\*|_)(\S[^*_]*?)\1/g, '$2')
    .replace(/^#+\s*/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/\|/g, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/[ \t]+/g, ' ')
}

function extractHeadings(markdown: string): TopicHeading[] {
  const slugger = new GithubSlugger()
  const headings: TopicHeading[] = []
  let inFence = false
  for (const line of markdown.split('\n')) {
    if (line.trimStart().startsWith('```')) inFence = !inFence
    if (inFence) continue
    const m = line.match(/^(#{1,6})\s+(.+?)\s*#*$/)
    if (!m) continue
    // rehype-slug slugs every heading in order, so we must too to keep ids in sync.
    const text = stripMarkdown(m[2]).trim()
    const id = slugger.slug(text)
    const depth = m[1].length
    if (depth === 2 || depth === 3) headings.push({ id, text, depth })
  }
  return headings
}

function parseTopic(path: string, raw: string): Topic {
  const slug = path.split('/').pop()!.replace(/\.md$/, '')
  const markdown = raw.replace(/\r\n/g, '\n')
  const number = slug.slice(0, 2)
  const h1 = markdown.match(/^#\s+(.+)$/m)?.[1] ?? slug
  const title = stripMarkdown(h1).replace(/^\d{2}\s*[—–-]\s*/, '').trim()
  return {
    slug,
    number,
    title,
    shortTitle: number === '00' ? 'Master index' : shortTitleFrom(slug),
    group: groupFor(Number(number)),
    markdown,
    headings: extractHeadings(markdown),
  }
}

export const topics: Topic[] = Object.entries(files)
  .filter(([path]) => /\/\d{2}_[^/]+\.md$/.test(path))
  .map(([path, raw]) => parseTopic(path, raw))
  .sort((a, b) => a.slug.localeCompare(b.slug))

const bySlug = new Map(topics.map((t) => [t.slug, t]))

export function getTopic(slug: string | undefined): Topic | undefined {
  return slug ? bySlug.get(slug) : undefined
}

export function topicsInGroup(group: TopicGroupId): Topic[] {
  return topics.filter((t) => t.group === group)
}

/** Parses a GitHub-flavoured Markdown table row into trimmed cells. */
export function splitRow(row: string): string[] {
  return row
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split(/(?<!\\)\|/)
    .map((c) => c.trim())
}

export function extractGlossary(topic: Pick<Topic, 'slug' | 'shortTitle' | 'markdown'>): GlossaryEntry[] {
  const lines = topic.markdown.split('\n')
  const start = lines.findIndex((l) => /^##\s+(\d+\.\s+)?Key Terms/.test(l))
  if (start === -1) return []
  const entries: GlossaryEntry[] = []
  for (let i = start + 1; i < lines.length; i++) {
    const line = lines[i]
    if (/^#{1,2}\s/.test(line)) break
    if (!line.trim().startsWith('|')) continue
    const cells = splitRow(line)
    if (cells.length < 2 || /^:?-+:?$/.test(cells[0]) || /^Term$/i.test(cells[0])) continue
    const term = stripMarkdown(cells[0]).trim()
    if (!term) continue
    entries.push({
      id: `${topic.slug}:${term}`,
      term,
      definition: stripMarkdown(cells[1] ?? '').trim(),
      notThis: stripMarkdown(cells[2] ?? '').trim(),
      topicSlug: topic.slug,
      topicTitle: topic.shortTitle,
    })
  }
  return entries
}

/** Sort and group terms ignoring leading quotes or symbols. */
export const sortKey = (term: string) => term.replace(/^[^A-Za-z0-9]+/, '')

export const glossary: GlossaryEntry[] = topics
  .flatMap(extractGlossary)
  .sort((a, b) => sortKey(a.term).localeCompare(sortKey(b.term), undefined, { sensitivity: 'base' }))

/** Splits a topic into its level-2 sections for search. */
export function sectionsOf(topic: Topic): { id: string; heading: string; text: string }[] {
  const slugger = new GithubSlugger()
  const sections: { id: string; heading: string; text: string }[] = []
  let current = { id: '', heading: topic.title, text: '' }
  let inFence = false
  for (const line of topic.markdown.split('\n')) {
    if (line.trimStart().startsWith('```')) inFence = !inFence
    const m = !inFence && line.match(/^(#{1,6})\s+(.+?)\s*#*$/)
    if (m) {
      const heading = stripMarkdown(m[2]).trim()
      const id = slugger.slug(heading)
      if (m[1].length <= 2) {
        sections.push(current)
        current = { id, heading, text: '' }
        continue
      }
    }
    current.text += line + '\n'
  }
  sections.push(current)
  return sections
    .filter((s) => s.text.trim())
    .map((s) => ({ ...s, text: stripMarkdown(s.text).replace(/\s+/g, ' ').trim() }))
}
