/**
 * Turns the guide's ASCII-art code blocks into a structured model that the
 * Diagram component can draw properly (cards, trees, flow charts, tables).
 *
 * The parser is deliberately conservative: when a block doesn't fit one of the
 * shapes it understands, `parseAsciiDiagram` returns null and the block is shown
 * as it was. It never throws.
 */

export type ItemMarker = 'bullet' | 'number' | 'check' | 'cross' | 'none'

export interface Item {
  text: string
  marker: ItemMarker
  /** The number or letter for numbered items, e.g. "3". */
  label?: string
  /** Bold lead-in for "KEY → value" style lines. */
  key?: string
  /** Extra paragraphs inside the item (wrapped "Label: …" lines). */
  more?: string[]
  children: Item[]
}

export type Block =
  | { type: 'heading'; text: string }
  | { type: 'list'; items: Item[] }
  | { type: 'grid'; rows: string[][]; header: boolean }
  | { type: 'tree'; roots: TreeNode[] }
  /** A downward arrow between the blocks around it, optionally labelled ("enables"). */
  | { type: 'arrow'; label?: string }

export interface Section {
  heading?: string
  blocks: Block[]
}

export interface TreeNode {
  text: string
  note?: string
  detail: string[]
  children: TreeNode[]
}

export type Body =
  | { kind: 'sections'; sections: Section[] }
  | { kind: 'table'; head: string[]; rows: string[][]; after: Section[] }

export type AsciiDiagram = Body & { title?: string; subtitle?: string[] }

// ---------------------------------------------------------------------------
// Line helpers

const RULE = /^\s*[─━\-=═_~]{3,}(?:\s+[─━\-=═_~]{3,})*\s*$/
/** Several underline runs side by side: the line above is a row of column headings. */
const COL_RULE = /^\s*[─━\-=═_~]{3,}(?:\s+[─━\-=═_~]{3,})+\s*$/
const BOX_EDGE = /^\s*[+╔╚╠┌└├╟][=═─\-+┬┴┼╦╩]{3,}[+╗╝╣┐┘┤╢]?\s*$/
const CONNECTOR = /^[\s│|┃v▼↓V^▲↑]*$/
const ART = /[┌┐└┘├┤┬┴┼│─═║╔╗╚╝]/

const indentOf = (s: string) => s.length - s.trimStart().length
const isBlank = (s: string) => !s.trim()
const clean = (s: string) => s.replace(/\s+/g, ' ').trim()

function dedent(lines: string[]): string[] {
  const ind = Math.min(...lines.filter((l) => !isBlank(l)).map(indentOf))
  return Number.isFinite(ind) && ind > 0 ? lines.map((l) => l.slice(ind)) : lines
}

function trimBlankEdges(lines: string[]): string[] {
  let a = 0
  let b = lines.length
  while (a < b && isBlank(lines[a])) a++
  while (b > a && isBlank(lines[b - 1])) b--
  return lines.slice(a, b)
}

/**
 * Erase boxes drawn inside the text (┌──┐ │ … │ └──┘ and +--+ | … | +--+), keeping
 * their contents in place. Columns are preserved, so boxes drawn side by side
 * become aligned text that the column detection can read as a grid.
 */
function stripInnerBoxes(lines: string[]): string[] {
  const out = lines.map((l) => [...l])
  const open: { a: number; b: number }[] = []
  const edge = /([┌└╔╚├╠+])([─━═\-┬┴┼╤╧▼▲v]{3,})([┐┘╗╝┤╣+])/g
  for (let i = 0; i < lines.length; i++) {
    const s = lines[i]
    const segs: { a: number; b: number; c: string }[] = []
    for (const m of s.matchAll(edge)) {
      const a = m.index!
      const b = a + m[0].length - 1
      // Ignore table rules such as "-----+-----+-----" (corner glued to a dash run).
      if (a > 0 && /[─━═-]/.test(s[a - 1])) continue
      if (b < s.length - 1 && /[─━═-]/.test(s[b + 1])) continue
      segs.push({ a, b, c: m[1] })
    }
    for (const seg of segs) {
      for (let p = seg.a; p <= seg.b; p++) out[i][p] = ' '
      const match = open.findIndex((o) => Math.abs(o.a - seg.a) <= 1 && Math.abs(o.b - seg.b) <= 1)
      if (/[┌╔]/.test(seg.c) || (seg.c === '+' && match < 0)) open.push({ a: seg.a, b: seg.b })
      else if ((/[└╚]/.test(seg.c) || seg.c === '+') && match >= 0) open.splice(match, 1)
    }
    for (const o of open) {
      if (segs.some((g) => g.a === o.a)) continue
      if (/[│║|┃]/.test(out[i][o.a] ?? '')) out[i][o.a] = ' '
      if (/[│║|┃]/.test(out[i][o.b] ?? '')) out[i][o.b] = ' '
    }
  }
  return out.map((c) => c.join('').trimEnd())
}

/** Long drawn arrows and dividers inside text become simple glyphs. */
function tidyArrows(l: string): string {
  if (/^[\s│|]*[├└]/.test(l)) return l
  return l
    .replace(/[◄<][─━=-]{2,}[►>]/g, ' ↔ ')
    .replace(/[◄<←][─━=-]{2,}/g, ' ← ')
    .replace(/[─━=-]{2,}[►>→]/g, ' → ')
    .replace(/([^\s─━=-]) ?[─━]{3,} ?(?=[^\s─━=-])/g, '$1 — ')
}

/** Section separator inserted where a box had an inner horizontal border. */
const SEP = '\u0000SEP'

/** Strip an outer box (+===+ / ║ … ║ / | … |) and mark inner borders as section breaks. */
function unbox(lines: string[]): { lines: string[]; boxed: boolean } {
  const first = lines.findIndex((l) => !isBlank(l))
  if (first < 0 || !BOX_EDGE.test(lines[first])) return { lines, boxed: false }
  const inner = lines.slice(first)
  const sides = inner.filter((l) => !BOX_EDGE.test(l) && !isBlank(l))
  const framed = sides.filter((l) => /^\s*(\|\||\||║)/.test(l))
  if (framed.length < sides.length * 0.8) return { lines, boxed: false }
  const out: string[] = []
  inner.forEach((l, i) => {
    if (BOX_EDGE.test(l)) {
      // Interior edges separate sections; the outer top and bottom don't.
      if (i !== 0 && i !== inner.length - 1) out.push(SEP)
      return
    }
    out.push(l.replace(/^\s*(\|\||\||║)/, '').replace(/(\|\||\||║)\s*$/, ''))
  })
  return { lines: out, boxed: true }
}

// ---------------------------------------------------------------------------
// Text sections: headings, lists, key/value lines, aligned columns

const MARKER =
  /^(?<m>[•·●▪◦*\-–►▸]|[✓✔☑]|[✗✘✖×]|x(?=\s+[A-Z(])|\[\s?[xX✓]?\s?\]|\(?\d{1,2}[.)](?=\s)|\(?[a-z][.)](?=\s)|(?:Step|STEP)\s+\d+[:.)]?)\s+/

function markerKind(m: string): { marker: ItemMarker; label?: string } {
  if (/^[✓✔☑]$/.test(m) || /^\[\s?[xX✓]\s?\]$/.test(m)) return { marker: 'check' }
  if (/^\[\s?\]$/.test(m)) return { marker: 'bullet' }
  if (/^[✗✘✖×x]$/.test(m)) return { marker: 'cross' }
  const num = m.match(/^\(?(\d{1,2}|[a-z])[.)]?$/) ?? m.match(/^(?:Step|STEP)\s+(\d+)/)
  if (num) return { marker: 'number', label: num[1] }
  return { marker: 'bullet' }
}

const letters = (s: string) => s.replace(/[^A-Za-z]/g, '')
const isCapsy = (s: string) => {
  const l = letters(s)
  return l.length >= 3 && l.replace(/[^A-Z]/g, '').length / l.length > 0.75
}

function isHeadingLine(line: string, next: string | undefined): boolean {
  const t = line.trim()
  if (!t || t.length > 80 || /[│├└┣┗]/.test(t) || BRANCH_LINE.test(line)) return false
  // Anything underlined with ─── is a heading, numbered ("1. SELF-CONTAINED") or not.
  if (next !== undefined && RULE.test(next) && !COL_RULE.test(next) && !RULE.test(t)) return true
  if (MARKER.test(t)) return false
  // "PURPOSE OF PHASE F:" — capitals ending in a colon, nothing after it.
  if (/:$/.test(t) && isCapsy(t)) return true
  // "PHASES (10 total):" with indented lines under it.
  if (/:$/.test(t) && t.length <= 60 && next !== undefined && !isBlank(next) && indentOf(next) > indentOf(line)) return true
  return false
}

/** Positions (start, end) of whitespace gutters ≥3 wide shared by every line. */
function findGutters(lines: string[]): [number, number][] {
  const rows = lines.filter((l) => !isBlank(l))
  if (rows.length < 2) return []
  const width = Math.max(...rows.map((l) => l.trimEnd().length))
  const start = Math.min(...rows.map(indentOf))
  const free: boolean[] = []
  for (let p = 0; p < width; p++) free[p] = p >= start && rows.every((l) => p >= l.length || l[p] === ' ')
  const gutters: [number, number][] = []
  let p = start
  while (p < width) {
    if (free[p]) {
      let q = p
      while (q < width && free[q]) q++
      // Text must exist on both sides on at least two lines for this to be a column gap.
      const both = rows.filter((l) => l.slice(start, p).trim() && l.slice(q).trim()).length
      if (q - p >= 3 && q < width && both >= 2) gutters.push([p, q])
      p = q
    } else p++
  }
  return gutters
}

function splitByGutters(line: string, gutters: [number, number][]): string[] {
  const cells: string[] = []
  let from = 0
  for (const [a, b] of gutters) {
    cells.push(line.slice(from, a).trim())
    from = b
  }
  cells.push(line.slice(from).trim())
  return cells
}

/** Try to read a run of lines as aligned columns. */
function asGrid(lines: string[], headerFirst = false): Block | null {
  const rows = lines.filter((l) => !isBlank(l))
  if (rows.length < 3) return null
  const gutters = findGutters(rows)
  if (gutters.length === 0 || gutters.length > 4) return null
  const split = lines.map((l) => (isBlank(l) ? null : splitByGutters(l, gutters)))
  // Judge only lines that start a row; wrapped continuation lines have an empty first cell.
  const starts = split.filter((c): c is string[] => c !== null && Boolean(c[0]))
  const multi = starts.filter((c) => c.filter(Boolean).length >= 2).length
  if (multi < 2 || multi < starts.length * 0.6) return null
  // Lines with an empty first cell continue the row above (wrapped text).
  const out: string[][] = []
  let lastBlank = true
  for (const cells of split) {
    if (!cells) {
      lastBlank = true
      continue
    }
    if (out.length && !cells[0] && !lastBlank) {
      const prev = out[out.length - 1]
      cells.forEach((c, i) => c && (prev[i] = prev[i] ? `${prev[i]} ${c}` : c))
    } else out.push(cells)
    lastBlank = false
  }
  // Drop columns that are empty everywhere.
  const keep = out[0].map((_, i) => out.some((r) => r[i]))
  const grid = out.map((r) => r.filter((_, i) => keep[i]))
  if (grid[0].length < 2) return null
  const header = headerFirst || grid.length > 2 && grid[0].every((c) => !c || isCapsy(c)) && !grid[1].every((c) => !c || isCapsy(c))
  return { type: 'grid', rows: grid, header }
}

const KV = /^(?<k>[^\s→].{0,40}?)\s{2,}(?:→|->|=>|:|=|—|-)\s+(?<v>\S.*)$/
const LABEL_LINE = /^[A-Z][A-Za-z ]{2,30}:\s/

/** Parse plain text lines into list items (handles bullets, numbering, wrapping and nesting). */
function parseItems(lines: string[]): Item[] {
  const root: Item[] = []
  // Stack of [marker indent, text indent, item]
  const stack: { ind: number; textInd: number; item: Item }[] = []
  let lastPlain: { ind: number; item: Item } | null = null

  for (const raw of lines) {
    if (isBlank(raw)) {
      lastPlain = null
      continue
    }
    const ind = indentOf(raw)
    const t = raw.trim()
    const m = t.match(MARKER)
    const top = stack[stack.length - 1]

    // Continuation of the item above: deeper than its text, no marker of its own.
    if (!m && top && ind >= top.textInd && ind > top.ind && !(top.item.key && KV.test(t))) {
      const it = top.item
      if (LABEL_LINE.test(t)) (it.more ??= []).push(t)
      else if (it.more?.length) it.more[it.more.length - 1] += ` ${t}`
      else it.text += ` ${t}`
      continue
    }
    // Wrapped plain sentence: same indent, starts lower-case or with "(".
    if (!m && lastPlain && ind >= lastPlain.ind && /^[a-z(&]/.test(t)) {
      lastPlain.item.text += ` ${t}`
      continue
    }

    let item: Item
    let textInd: number
    if (m) {
      const { marker, label } = markerKind(m.groups!.m)
      item = { text: t.slice(m[0].length), marker, label, children: [] }
      textInd = ind + m[0].length
    } else {
      item = { text: t, marker: 'none', children: [] }
      textInd = ind + 1
    }
    const kv = item.text.match(KV)
    if (kv && !/^\d/.test(kv.groups!.k)) {
      item.key = kv.groups!.k.trim()
      item.text = kv.groups!.v
      // Wrapped lines of a key/value item line up under the value.
      textInd = Math.max(ind + 1, raw.indexOf(kv.groups!.v))
    }

    while (stack.length && stack[stack.length - 1].ind >= ind) stack.pop()
    const parent = stack[stack.length - 1]
    ;(parent ? parent.item.children : root).push(item)
    stack.push({ ind, textInd, item })
    lastPlain = m ? null : { ind, item }
  }
  return root
}

const PIPE_ROW = /^\s*\|.*\|\s*$/
/** Tree branches: "├── x", "└── x", and the plain-ASCII "+-- x" / "|-- x" / "`-- x". */
const BRANCH_LINE = /^[\s│|┃]*?(?:[├└┣┗]\s*[─━-]|[+|`]--)/

/** "│ enables" — a short label written beside a vertical arrow. */
function arrowLabel(lines: string[], i: number): string | null {
  const m = lines[i].match(/^\s*[│|┃]\s+(\S.{0,44})$/)
  if (!m || BRANCH_LINE.test(lines[i])) return null
  const near = (j: number) => j >= 0 && j < lines.length && isConnector(lines[j])
  return near(i - 1) || near(i + 1) ? m[1].trim() : null
}

function parseSectionBody(lines: string[]): Block[] {
  const blocks: Block[] = []
  let run: string[] = []
  let headerFirst = false

  // Emit plain text, peeling off pipe tables and trees wherever they appear.
  const emit = (raw: string[], hf = false): void => {
    const body = trimBlankEdges(raw)
    if (!body.length) return
    const pi = body.findIndex((l) => PIPE_ROW.test(l))
    if (pi >= 0) {
      let pj = pi
      while (pj < body.length && PIPE_ROW.test(body[pj])) pj++
      if (pj - pi >= 2) {
        emit(body.slice(0, pi), hf)
        const rows = body
          .slice(pi, pj)
          .filter((l) => !/^[\s|:\-─+]*$/.test(l))
          .map((l) => l.trim().replace(/^\||\|$/g, '').split('|').map(clean))
        blocks.push({ type: 'grid', rows, header: true })
        emit(body.slice(pj))
        return
      }
      // A single "| a | b | c |" line is a list of column names, not a table.
      body[pi] = body[pi].replace(/^(\s*)\|(.*)\|\s*$/, (_, s, inner) => s + inner.split('|').map(clean).join(' · '))
    }
    const bi = body.findIndex((l) => BRANCH_LINE.test(l))
    if (bi >= 0) {
      let ri = bi - 1
      while (ri >= 0 && isBlank(body[ri])) ri--
      const start = ri >= 0 && !BRANCH_LINE.test(body[ri]) ? ri : bi
      const t = parseTree(dedent(body.slice(start)))
      if (t) {
        emit(body.slice(0, start), hf)
        blocks.push({ type: 'tree', roots: t.roots })
        emit(t.rest)
        return
      }
    }
    const grid = asGrid(dedent(body), hf)
    if (grid) blocks.push(grid)
    else {
      const items = parseItems(dedent(body))
      if (items.length) blocks.push({ type: 'list', items })
    }
  }
  const flush = () => {
    const hf = headerFirst
    headerFirst = false
    const r = run
    run = []
    emit(r, hf)
  }
  const arrow = (label?: string) => {
    flush()
    const last = blocks[blocks.length - 1]
    if (last?.type === 'arrow') last.label ??= label
    else if (blocks.length) blocks.push({ type: 'arrow', label })
  }

  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]
    if (RULE.test(l)) continue
    if (isConnector(l)) {
      arrow()
      continue
    }
    const label = arrowLabel(lines, i)
    if (label) {
      arrow(label)
      continue
    }
    if (lines[i + 1] !== undefined && COL_RULE.test(lines[i + 1]) && !isBlank(l)) {
      flush()
      headerFirst = true
      run.push(l)
      continue
    }
    if (isHeadingLine(l, lines[i + 1])) {
      flush()
      blocks.push({ type: 'heading', text: l.trim().replace(/:$/, '') })
      continue
    }
    run.push(l)
  }
  flush()
  // An arrow pointing at nothing is noise.
  while (blocks[blocks.length - 1]?.type === 'arrow') blocks.pop()
  return blocks
}

/** Split on box separators into sections; a section's leading heading becomes its title. */
function parseSections(lines: string[]): Section[] {
  const chunks: string[][] = [[]]
  for (const l of lines) {
    if (l === SEP) chunks.push([])
    else chunks[chunks.length - 1].push(l)
  }
  const sections: Section[] = []
  for (const chunk of chunks) {
    const body = trimBlankEdges(chunk)
    if (!body.length) continue
    const blocks = parseSectionBody(body)
    if (!blocks.length) continue
    const [first, ...rest] = blocks
    // Within a section, every heading starts a new section (cards read better than inline headings).
    let current: Section = first.type === 'heading' ? { heading: first.text, blocks: [] } : { blocks: [first] }
    for (const b of rest) {
      if (b.type === 'heading') {
        sections.push(current)
        current = { heading: b.text, blocks: [] }
      } else current.blocks.push(b)
    }
    sections.push(current)
  }
  return sections.filter((s) => s.blocks.length || s.heading)
}

// ---------------------------------------------------------------------------
// Trees (├── / └──)

const NOTE = /\s*(?:◄|<)[─━=-]+\s*(.+)$|\s+(?:←|<==|<--)\s*(.+)$/

function splitNote(t: string): { text: string; note?: string } {
  const m = t.match(NOTE)
  if (!m) return { text: t.trim() }
  return { text: t.slice(0, m.index).trim(), note: clean(m[1] ?? m[2]) }
}

function parseTree(lines: string[]): { roots: TreeNode[]; rest: string[]; restStart: number } | null {
  const roots: TreeNode[] = []
  const stack: { col: number; node: TreeNode }[] = []
  let last: TreeNode | null = null
  let i = 0
  for (; i < lines.length; i++) {
    const l = lines[i]
    if (isBlank(l) || /^[\s│|┃]+$/.test(l)) continue
    const b = l.match(/^([\s│|┃]*?)([├└┣┗]\s*[─━-]+|[+|`]-{2,})[►>]?\s?(.*)$/)
    if (b) {
      const col = b[1].length
      const { text, note } = splitNote(b[3])
      const node: TreeNode = { text, note, detail: [], children: [] }
      while (stack.length && stack[stack.length - 1].col >= col) stack.pop()
      const parent = stack[stack.length - 1]?.node
      if (parent) parent.children.push(node)
      else if (roots.length) roots[roots.length - 1].children.push(node)
      else roots.push(node)
      stack.push({ col, node })
      last = node
      continue
    }
    const cont = l.match(/^([\s│|┃]+)(\S.*)$/)
    if (cont && last && cont[1].length > 0 && /[│|┃]/.test(cont[1])) {
      last.detail.push(clean(cont[2]))
      continue
    }
    if (indentOf(l) === 0 || roots.length === 0 || !last) {
      // A new root line — only if a branch follows before the next root/blank-run.
      const nextBranch = lines.slice(i + 1).find((x) => !isBlank(x))
      const hasKids = nextBranch && BRANCH_LINE.test(nextBranch)
      if (hasKids || roots.length === 0) {
        if (!hasKids && roots.length === 0) return null
        const { text, note } = splitNote(l)
        const node: TreeNode = { text: text.replace(/:$/, ''), note, detail: [], children: [] }
        roots.push(node)
        stack.length = 0
        stack.push({ col: -1, node })
        last = node
        continue
      }
      break
    }
    // Indented plain text under the last node (wrapped description).
    if (last && indentOf(l) > 0) {
      last.detail.push(clean(l))
      continue
    }
    break
  }
  if (!roots.length || (!roots.some((r) => r.children.length) && roots.length < 2)) return null
  return { roots, rest: lines.slice(i), restStart: i }
}

// ---------------------------------------------------------------------------
// Connectors (│ / v / ▼ between blocks)

function isConnector(l: string): boolean {
  if (isBlank(l)) return false
  return CONNECTOR.test(l) && /[│|┃v▼↓]/.test(l) && l.trim().length <= 3
}

/** Remove rails drawn down the side of a diagram, which mean nothing once it is redrawn. */
function stripRails(lines: string[]): string[] {
  // A long return bar on the right: many lines ending in "   |" at about the same column.
  const tails = lines.filter((l) => /\S\s{3,}[|│]\s*$/.test(l)).length
  if (tails >= 4) lines = lines.map((l) => l.replace(/(\S)\s{3,}[|│]\s*$/, '$1').replace(/\s*[─━-]{6,}[►>]\s*$/, ''))
  // A rail down the left ("│  Step 1: …"), unless the text is a label on an arrow.
  const railed = lines.filter((l) => /^\s*[│┃]\s+\S/.test(l) && !BRANCH_LINE.test(l)).length
  if (railed >= 2) {
    lines = lines.map((l, i) =>
      /^\s*[│┃]\s+\S/.test(l) && !BRANCH_LINE.test(l) && !arrowLabel(lines, i) ? l.replace(/[│┃]/, ' ') : l,
    )
  }
  return lines
}

// ---------------------------------------------------------------------------
// Tables

function parseTable(lines: string[]): { head: string[]; rows: string[][]; after: string[] } | null {
  const sepIdx = lines.findIndex((l) => /[-─]{3,}[+┼|][-─]{3,}/.test(l))
  if (sepIdx < 1) return null
  const isRow = (l: string) => /\S\s*[|│]\s*\S|[|│]\s{2,}\S|\S\s{2,}[|│]/.test(l)
  const split = (l: string) => l.replace(/^\s*[|│]/, '').split(/[|│]/).map((c) => c.trim())
  const headLines = lines.slice(0, sepIdx).filter((l) => !isBlank(l) && isRow(l))
  if (!headLines.length) return null
  const fit = (cells: string[], n: number) => {
    while (cells.length > n && !cells[cells.length - 1]) cells.pop()
    while (cells.length < n) cells.push('')
    return cells.length === n ? cells : null
  }
  const first = split(headLines[0])
  while (first.length > 2 && !first[first.length - 1]) first.pop()
  const cols = first.length
  if (cols < 2) return null
  const head = Array.from({ length: cols }, (_, i) => clean(headLines.map((l) => split(l)[i] ?? '').join(' ')))
  const rows: string[][] = []
  let i = sepIdx + 1
  for (; i < lines.length; i++) {
    const l = lines[i]
    if (/^[\s\-─+┼|]*$/.test(l) && /[-─]/.test(l)) continue
    if (isBlank(l) || !isRow(l)) break
    const cells = fit(split(l), cols)
    if (!cells) return null
    if (rows.length && !cells[0]) cells.forEach((c, j) => c && (rows[rows.length - 1][j] += ` ${c}`))
    else rows.push(cells)
  }
  if (!rows.length) return null
  return { head, rows, after: lines.slice(i) }
}

/** Grid tables drawn with +----+----+ borders and | cells |. */
function parseGridTable(lines: string[]): { pre: string[]; head: string[]; rows: string[][]; after: string[] } | null {
  const border = /^\s*\+(?:[-=]{2,}\+){2,}\s*$/
  const first = lines.findIndex((l) => border.test(l))
  if (first < 0) return null
  let last = first
  for (let i = first; i < lines.length; i++) {
    if (border.test(lines[i])) last = i
    else if (!/^\s*\|/.test(lines[i])) break
  }
  if (last === first) return null
  const plus = [...lines[first]].flatMap((c, i) => (c === '+' ? [i] : []))
  const groups: string[][][] = []
  let cur: string[][] = []
  for (let i = first + 1; i <= last; i++) {
    const l = lines[i]
    if (border.test(l)) {
      if (cur.length) groups.push(cur)
      cur = []
      continue
    }
    cur.push(plus.slice(0, -1).map((p, k) => l.slice(p + 1, plus[k + 1]).trim()))
  }
  // One row per bordered group; within a group, wrapped lines continue the cells.
  const merged = groups.map((g) => g[0].map((_, c) => clean(g.map((r) => r[c] ?? '').join(' '))))
  const borders = lines.slice(first, last + 1).filter((l) => border.test(l)).length
  // With borders between every row, each group is a row; otherwise each line is.
  const rowsAll =
    borders >= groups.length + 1
      ? merged
      : groups.flatMap((g) => {
          const out: string[][] = []
          for (const r of g) {
            if (out.length && !r[0]) r.forEach((c, j) => c && (out[out.length - 1][j] += ` ${c}`))
            else out.push([...r])
          }
          return out
        })
  if (rowsAll.length < 2) return null
  return { pre: lines.slice(0, first), head: rowsAll[0], rows: rowsAll.slice(1), after: lines.slice(last + 1) }
}

// ---------------------------------------------------------------------------

/** Why the last parse returned null (for debugging the converter). */
export let lastFailure = ''

/** Characters that mean "this text still contains drawing" — the parse missed something. */
function hasLeftoverArt(d: AsciiDiagram): boolean {
  const texts: string[] = []
  const items = (xs: Item[]) => xs.forEach((x) => (texts.push(x.text, x.key ?? '', ...(x.more ?? [])), items(x.children)))
  const nodes = (ns: TreeNode[]) => ns.forEach((n) => (texts.push(n.text, ...n.detail), nodes(n.children)))
  const sections = (ss: Section[]) =>
    ss.forEach((s) => {
      texts.push(s.heading ?? '')
      for (const b of s.blocks) {
        if (b.type === 'list') items(b.items)
        else if (b.type === 'grid') texts.push(...b.rows.flat())
        else if (b.type === 'tree') nodes(b.roots)
        else if (b.type === 'heading') texts.push(b.text)
        else texts.push(b.label ?? '')
      }
    })
  if (d.kind === 'sections') sections(d.sections)
  if (d.kind === 'table') {
    texts.push(...d.head, ...d.rows.flat())
    sections(d.after)
  }
  const bad = texts.find(
    (t) =>
      ART.test(t) ||
      /[+|]-{3,}|-{3,}\+/.test(t) ||
      /^\s*\|.*\|\s*$/.test(t) ||
      /[▼▲]/.test(t) ||
      // Loose connector strokes: " --- ", diagonal "\" or "/" lines.
      /(^|\s)-{3,}(\s|\/|\\|$)/.test(t) ||
      /\\(\s|-|$)|\s{2,}\/\s*$|^\s*\/\s|\/-{2,}/.test(t),
  )
  if (bad !== undefined) lastFailure = `${d.kind}: leftover "${bad.slice(0, 70)}"`
  return bad !== undefined
}

export function parseAsciiDiagram(source: string): AsciiDiagram | null {
  lastFailure = 'no shape matched'
  try {
    let lines = trimBlankEdges(source.replace(/\r/g, '').replace(/\t/g, '    ').split('\n'))
    if (lines.length < 2) return null
    let title: string | undefined
    let subtitle: string[] | undefined

    // A title underlined with ==== on top of anything.
    const titled = (ls: string[]) => {
      const d = dedent(ls)
      if (d.length > 2 && /^\s*[=═]{3,}\s*$/.test(d[1]) && !/^\s*[+|]/.test(d[0])) {
        title = clean(d[0])
        return d.slice(2)
      }
      return d
    }

    // Grid tables first: their borders look like boxes.
    const g = parseGridTable(dedent(lines))
    if (g) {
      const pre = trimBlankEdges(titled(g.pre))
      const head = pre.length && !title ? ((title = clean(pre[0])), pre.slice(1)) : pre
      const result: AsciiDiagram = {
        kind: 'table',
        title,
        head: g.head,
        rows: g.rows,
        after: parseSections([...head, ...(head.length ? [''] : []), ...g.after]),
      }
      return hasLeftoverArt(result) ? null : result
    }

    const box = unbox(lines)
    lines = stripInnerBoxes(box.lines).map((l) =>
      l === SEP
        ? l
        : tidyArrows(l)
            .replace(/\s{2,}[│|║]\s*$/, '')
            // Brace strokes drawn beside grouped lines ("\", ">", "/" with wide gaps around them).
            .replace(/\s{2,}[\\/>](?=\s{2,}|\s*$)/g, '   '),
    )

    // Title: the text above the first inner border of a box, or a line underlined with ====.
    if (box.boxed) {
      const sep = lines.indexOf(SEP)
      const head = sep >= 0 ? trimBlankEdges(lines.slice(0, sep)) : []
      if (sep >= 0 && head.length >= 1 && head.length <= 3 && isCapsy(head[0])) {
        title = clean(head[0])
        subtitle = head.slice(1).map(clean)
        lines = lines.slice(sep + 1)
      } else {
        const firstText = lines.findIndex((l) => !isBlank(l) && l !== SEP)
        const after = lines.slice(firstText + 1).find((l) => l !== SEP)
        if (firstText >= 0 && isCapsy(lines[firstText]) && !/:$/.test(lines[firstText].trim()) && (after === undefined || isBlank(after))) {
          title = clean(lines[firstText])
          lines = lines.slice(firstText + 1)
        }
      }
    } else lines = titled(lines)

    lines = trimBlankEdges(lines.filter((l, i, a) => !(l === SEP && (i === 0 || a[i - 1] === SEP))))
    if (!lines.length) return null
    lines = stripRails(lines)
    const meta = { title, subtitle: subtitle?.length ? subtitle : undefined }

    let result: AsciiDiagram | null = null
    const flat = lines.filter((l) => l !== SEP)
    if (!flat.some(isConnector)) {
      const t = parseTable(dedent(flat))
      if (t) result = { kind: 'table', ...meta, head: t.head, rows: t.rows, after: parseSections(t.after) }
    }
    if (!result) {
      const sections = parseSections(lines)
      if (sections.length) result = { kind: 'sections', ...meta, sections }
    }
    if (!result || hasLeftoverArt(result)) return null
    return result
  } catch (e) {
    lastFailure = `error: ${String(e)}`
    return null
  }
}

/** Quick test for "is this code block ASCII art rather than code?" */
export function looksLikeAsciiArt(source: string): boolean {
  return /[+|]-{3,}|[┌└│─═║╔╚▼▲►◄]|\+={3,}|\|\s{3,}\||^\s*[=═]{5,}\s*$|[├└]──/m.test(source)
}
