import { describe, expect, it } from 'vitest'
import { looksLikeAsciiArt, parseAsciiDiagram } from './asciiDiagram'

describe('parseAsciiDiagram', () => {
  it('reads a ├── tree with a root and nested branches', () => {
    const d = parseAsciiDiagram(`Phase C
├── Data Architecture
│   ├── Baseline
│   └── Target
└── Application Architecture`)
    expect(d?.kind).toBe('sections')
    const block = d!.kind === 'sections' ? d!.sections[0].blocks[0] : null
    expect(block?.type).toBe('tree')
    if (block?.type !== 'tree') return
    expect(block.roots[0].text).toBe('Phase C')
    expect(block.roots[0].children.map((c) => c.text)).toEqual(['Data Architecture', 'Application Architecture'])
    expect(block.roots[0].children[0].children).toHaveLength(2)
  })

  it('turns a boxed revision sheet into titled sections with marked items', () => {
    const d = parseAsciiDiagram(`+==================================+
|  PHASE F — REVISION SHEET        |
+==================================+
| KEY ACTIVITIES:                  |
|  1. Confirm framework            |
|  2. Assign business value        |
+----------------------------------+
| EXAM TRAPS:                      |
|  x Roadmap is Phase E, not F     |
+==================================+`)
    expect(d?.title).toBe('PHASE F — REVISION SHEET')
    expect(d?.kind).toBe('sections')
    if (d?.kind !== 'sections') return
    expect(d.sections.map((s) => s.heading)).toEqual(['KEY ACTIVITIES', 'EXAM TRAPS'])
    const list = d.sections[1].blocks[0]
    expect(list.type === 'list' && list.items[0].marker).toBe('cross')
  })

  it('draws arrows between steps and keeps their labels', () => {
    const d = parseAsciiDiagram(`ARCHITECTURE CAPABILITY
        │
        │ enables
        ▼
ADM CYCLE`)
    expect(d?.kind).toBe('sections')
    if (d?.kind !== 'sections') return
    const types = d.sections.flatMap((s) => s.blocks.map((b) => b.type))
    expect(types).toContain('arrow')
    const arrow = d.sections.flatMap((s) => s.blocks).find((b) => b.type === 'arrow')
    expect(arrow?.type === 'arrow' && arrow.label).toBe('enables')
  })

  it('reads a pipe table with a separator row', () => {
    const d = parseAsciiDiagram(` Project     | Year 1    | Year 2
 ------------+-----------+----------
 CRM         | Build     | Retire
 Portal      | New       | Mobile`)
    expect(d?.kind).toBe('table')
    if (d?.kind !== 'table') return
    expect(d.head).toEqual(['Project', 'Year 1', 'Year 2'])
    expect(d.rows).toHaveLength(2)
  })

  it('returns null rather than a broken drawing for layouts it cannot read', () => {
    const d = parseAsciiDiagram(`  +------+   +------+
  | A    |---| B    |
  +------+   +------+
      \\         /
       \\-------/`)
    expect(d).toBeNull()
  })

  it('leaves real code alone', () => {
    expect(looksLikeAsciiArt('const x = 1\nconsole.log(x)')).toBe(false)
  })
})

// The guide's markdown, loaded the same way the site loads it.
const guide = Object.entries(
  import.meta.glob('../content/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
).map(([path, text]) => [path.split("/").pop()!, text.replace(/\r/g, "")] as const)

describe('guide content', () => {
  it('every ASCII-art block in the guide is drawn as a diagram', () => {
    const missed: string[] = []
    for (const [f, text] of guide) {
      let i = 0
      for (const m of text.matchAll(/```([^\n]*)\n([\s\S]*?)```/g)) {
        if (!m[1].trim() && looksLikeAsciiArt(m[2]) && !parseAsciiDiagram(m[2])) missed.push(`${f}#${i}`)
        i++
      }
    }
    expect(missed).toEqual([])
  })

  it('every hand-drawn ```diagram block is valid JSON with a known type', () => {
    const known = ['adm-wheel', 'quadrant', 'radar', 'layers', 'nested', 'columns', 'spectrum', 'table']
    for (const [f, text] of guide) {
      for (const m of text.matchAll(/```diagram\n([\s\S]*?)```/g)) {
        const spec = JSON.parse(m[1]) as { type: string }
        expect(known, `${f}: ${spec.type}`).toContain(spec.type)
      }
    }
  })
})
