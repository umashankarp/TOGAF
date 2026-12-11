import { describe, expect, it } from 'vitest'
import { extractGlossary, splitRow, stripMarkdown } from './content'
import { search, tokenize, type SearchDoc } from './search'

const docs: SearchDoc[] = [
  { id: '1', kind: 'topic', title: 'Phase G', context: '14', text: 'Architecture Contracts and dispensations are governed here.', to: '/a' },
  { id: '2', kind: 'glossary', title: 'Dispensation', context: '25', text: 'Time-limited permission to deviate.', to: '/b' },
  { id: '3', kind: 'topic', title: 'Phase A', context: '07', text: 'Statement of Architecture Work.', to: '/c' },
]

describe('search', () => {
  it('ranks title matches above body matches', () => {
    expect(search(docs, 'dispensation').map((h) => h.doc.id)).toEqual(['2', '1'])
  })
  it('requires every term to match', () => {
    expect(search(docs, 'architecture work').map((h) => h.doc.id)).toEqual(['3'])
  })
  it('returns nothing for an empty or one-letter query', () => {
    expect(search(docs, '  ')).toEqual([])
    expect(tokenize('a')).toEqual([])
  })
})

describe('content parsing', () => {
  it('splits table rows and strips markdown', () => {
    expect(splitRow('| **ABB** | What | NOT *how* |')).toEqual(['**ABB**', 'What', 'NOT *how*'])
    expect(stripMarkdown('**Bold** and [link](x.md)')).toBe('Bold and link')
  })
  it('builds glossary entries from a Key Terms table', () => {
    const markdown = [
      '## 19. Key Terms — Definition vs What It Is NOT',
      '',
      '| Term | Exam-Accurate Definition | Common Confusion |',
      '|------|------|------|',
      '| **SIB** | Standards Information Base | NOT the Landscape |',
      '',
      '## 20. Next',
      '| **Other** | ignored | x |',
    ].join('\n')
    const entries = extractGlossary({ slug: '05_X', shortTitle: 'X', markdown })
    expect(entries).toEqual([
      { id: '05_X:SIB', term: 'SIB', definition: 'Standards Information Base', notThis: 'NOT the Landscape', topicSlug: '05_X', topicTitle: 'X' },
    ])
  })
})
