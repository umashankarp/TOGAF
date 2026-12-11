// One-off helper: turns src/content/26_Mock_Exam.md into JSON exam files in src/data.
// Run with:  node scripts/extract-exams.mjs
// After that, edit the JSON files directly — this script is only for re-importing.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const src = readFileSync(resolve(here, '../src/content/26_Mock_Exam.md'), 'utf8').replace(/\r\n/g, '\n')
const lines = src.split('\n')

const clean = (s) => s.replace(/\*\*/g, '').replace(/\s*✓.*$/, '').trim()
const slugOf = (file) => file.replace(/\.md$/, '')

function sliceBetween(startRe, endRe) {
  const start = lines.findIndex((l) => startRe.test(l))
  const end = lines.findIndex((l, i) => i > start && endRe.test(l))
  return lines.slice(start, end === -1 ? undefined : end)
}

/** Parses "**Qn.** stem" blocks followed by "- A) option" lines. */
function parseMcq(block, sectionFor) {
  const questions = []
  let current = null
  let section = null
  for (const line of block) {
    const sec = line.match(/^## Section \d+: (.+?) \(Q/)
    if (sec) section = sec[1]
    const q = line.match(/^\*\*Q(\d+)\.\*\*\s*(.*)$/)
    if (q) {
      current = { n: Number(q[1]), prompt: q[2].trim(), options: [], answer: null, section: sectionFor?.(section) ?? section }
      questions.push(current)
      continue
    }
    if (!current) continue
    const opt = line.match(/^- ([A-E])\)\s*(.*)$/)
    if (opt) {
      if (opt[2].includes('✓')) current.answer = opt[1]
      current.options.push({ key: opt[1], text: clean(opt[2]) })
    } else if (line.trim() && current.options.length === 0 && !line.startsWith('#')) {
      current.prompt += ' ' + line.trim()
    }
  }
  return questions
}

// ---------- Warm-up ----------
const warmBlock = sliceBetween(/^## Warm-Up Questions/, /^--- ANSWER KEY ---/)
const warmKey = sliceBetween(/^## Warm-Up — Answer Key/, /^### Warm-Up — What/)
const warmAnswers = {}
for (const row of warmKey) {
  const m = row.match(/^\|\s*(\d+)\s*\|\s*\*\*([A-E])\*\*\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|\s*\[\d+\]\(([^)]+)\)/)
  if (m) warmAnswers[m[1]] = { answer: m[2], explanation: m[3].replace(/\*\*/g, ''), section: m[4], topic: slugOf(m[5]) }
}
const warmup = parseMcq(warmBlock).map((q) => {
  const k = warmAnswers[q.n]
  return {
    id: `w${q.n}`,
    section: k.section,
    prompt: q.prompt,
    options: q.options,
    answer: k.answer,
    explanation: k.explanation,
    topic: k.topic,
  }
})

// ---------- Foundation ----------
const sectionTopics = {
  'TOGAF Overview and Context': '01_TOGAF_Overview',
  'Architecture Development Method — Phases': '02_ADM_Cycle_Overview',
  'Architecture Content Framework': '03_Architecture_Content_Framework',
  'Enterprise Continuum and Reference Models': '04_Enterprise_Continuum',
  'Governance, Principles, and Stakeholders': '25_Architecture_Governance',
  'Building Blocks and Architecture Maturity': '20_Building_Blocks',
}
const fBlock = sliceBetween(/^# PART A — FOUNDATION/, /^## Foundation Exam — Answer Key/)
const foundation = parseMcq(fBlock).map((q) => ({
  id: `f${q.n}`,
  section: q.section,
  prompt: q.prompt,
  options: q.options,
  answer: q.answer,
  topic: sectionTopics[q.section],
}))

// ---------- Practitioner ----------
const pBlock = sliceBetween(/^# PART B — PRACTITIONER/, /^## Practitioner Exam — Scoring Guide/)
const guide = sliceBetween(/^## Practitioner Exam — Scoring Guide/, /^## Key Definitions/)
const gradient = {}
for (const row of guide) {
  const m = row.match(/^\s+(\d)\s+([A-E]) \(5 pts\)\s+([A-E]) \(3 pts\)\s+([A-E]) \(1 pt\)/)
  if (m) gradient[m[1]] = { [m[2]]: 5, [m[3]]: 3, [m[4]]: 1 }
}
const practitioner = []
let cur = null
for (const line of pBlock) {
  const h = line.match(/^## Scenario (\d+): (.+)$/)
  if (h) {
    cur = { id: `p${h[1]}`, n: h[1], section: h[2].trim(), scenario: '', prompt: '', options: [], explanation: '' }
    practitioner.push(cur)
    continue
  }
  if (!cur) continue
  let m
  if ((m = line.match(/^\*\*Background:\*\*\s*(.*)$/))) cur.scenario = m[1]
  else if ((m = line.match(/^\*\*Question:\*\*\s*(.*)$/))) cur.prompt = m[1]
  else if ((m = line.match(/^\*\*Explanation:\*\*\s*(.*)$/))) cur.explanation = m[1]
  else if ((m = line.match(/^- ([A-E])\)\s*(.*)$/))) cur.options.push({ key: m[1], text: clean(m[2].replace(/\s*✓\s*\(\d+ points?\)/, '')) })
}
const practitionerQs = practitioner.map(({ n, ...q }) => {
  const scores = {}
  for (const o of q.options) scores[o.key] = gradient[n]?.[o.key] ?? 0
  return { ...q, scenario: q.scenario.replace(/\*\*/g, ''), scores }
})

// ---------- Write ----------
const exams = [
  {
    file: 'warmup.json',
    data: {
      id: 'warmup',
      title: 'Warm-up paper',
      description: 'Ten Foundation-style questions to get used to the format before a full paper.',
      scoring: 'standard',
      durationMinutes: 15,
      passPercent: 70,
      questions: warmup,
    },
  },
  {
    file: 'foundation.json',
    data: {
      id: 'foundation',
      title: 'Foundation mock 1 (60 questions)',
      description: 'Sixty multiple-choice questions across the whole Part 1 syllabus. The real paper is 40 questions in 60 minutes.',
      scoring: 'standard',
      durationMinutes: 60,
      passPercent: 60,
      questions: foundation,
    },
  },
  {
    file: 'practitioner.json',
    data: {
      id: 'practitioner',
      title: 'Practitioner mock 1',
      description: 'Eight scenario questions with gradient scoring: 5, 3 or 1 point for the best three answers, 0 for the rest.',
      scoring: 'gradient',
      durationMinutes: 90,
      passPercent: 60,
      questions: practitionerQs,
    },
  },
]

for (const { file, data } of exams) {
  const bad = data.questions.filter((q) => q.options.length < 4 || (data.scoring === 'standard' ? !q.answer : !Object.values(q.scores).includes(5)))
  if (bad.length) throw new Error(`${file}: incomplete questions ${bad.map((q) => q.id).join(', ')}`)
  writeFileSync(resolve(here, '../src/data', file), JSON.stringify(data, null, 2) + '\n')
  console.log(`${file}: ${data.questions.length} questions`)
}
