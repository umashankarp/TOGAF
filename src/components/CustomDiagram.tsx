import type { ReactNode } from 'react'
import { useProgress } from '../hooks/useProgress'
import { AdmWheel } from './AdmWheel'
import { Figure, type FigureSource } from './Diagram'

// Hand-authored diagrams, written in the guide as ```diagram blocks holding JSON.
// Each shape below is drawn to match the site's style in light and dark themes.

type Tone = 'accent' | 'pass' | 'flag' | 'fail' | 'plain'

interface Card {
  title: string
  text?: string
  items?: string[]
  /** Small labelled tiles inside the card, e.g. services or heat-map cells. */
  chips?: (string | { label: string; tone?: Tone; note?: string })[]
  tone?: Tone
}

/** One step of a layered/flow diagram: a card, a row of cards, or parallel branches. */
type Layer =
  | (Card & { side?: string })
  | { row: Card[]; joiner?: string }
  | { branches: { label?: string; steps: Card[] }[] }

type Spec = (
  | { type: 'adm-wheel'; title?: string; caption?: string }
  | {
      type: 'quadrant'
      title?: string
      x: { label: string; low: string; high: string }
      y: { label: string; low: string; high: string }
      /** Top-left, top-right, bottom-left, bottom-right. */
      cells: [Card, Card, Card, Card]
      notes?: string[]
    }
  | { type: 'radar'; title?: string; max: number; axes: string[]; series: { name: string; values: number[] }[]; notes?: string[] }
  | { type: 'layers'; title?: string; intro?: string; layers: Layer[]; arrows?: (string | null)[]; notes?: string[] }
  | { type: 'nested'; title?: string; levels: Card[]; notes?: string[] }
  | { type: 'columns'; title?: string; heading?: string; columns: Card[]; notes?: string[] }
  | { type: 'spectrum'; title?: string; from: string; to: string; stops: Card[]; notes?: string[] }
  | {
      type: 'table'
      title?: string
      intro?: string
      head: string[]
      rows: string[][]
      /** Colour cells whose text starts with a key, e.g. {"NEW": "accent", "RETIRE": "fail"}. */
      cellTones?: Record<string, Tone>
      notes?: string[]
    }
) & { source?: FigureSource }

const tones: Record<Tone, string> = {
  accent: 'border-accent bg-accent-soft',
  pass: 'border-pass bg-pass-soft',
  flag: 'border-flag bg-flag-soft',
  fail: 'border-fail bg-fail-soft',
  plain: 'border-line bg-paper',
}
const titleTones: Record<Tone, string> = {
  accent: 'text-accent',
  pass: 'text-pass',
  flag: 'text-flag',
  fail: 'text-fail',
  plain: 'text-ink',
}

function CardView({ card, className = '' }: { card: Card; className?: string }) {
  const tone = card.tone ?? 'plain'
  return (
    <div className={`rounded-md border p-3 ${tones[tone]} ${className}`}>
      <p className={`font-semibold leading-snug ${titleTones[tone]}`}>{card.title}</p>
      {card.text && <p className="mt-1 text-[0.8125rem] text-muted">{card.text}</p>}
      {card.chips && card.chips.length > 0 && (
        <div className="mt-2 grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-1.5">
          {card.chips.map((c, i) => {
            const chip = typeof c === 'string' ? { label: c } : c
            return (
              <div key={i} className={`rounded border px-2 py-1.5 text-[0.8125rem] leading-snug ${tones[chip.tone ?? 'plain']}`}>
                <span className={chip.tone && chip.tone !== 'plain' ? `font-medium ${titleTones[chip.tone]}` : ''}>{chip.label}</span>
                {chip.note && <span className="block text-xs text-muted">{chip.note}</span>}
              </div>
            )
          })}
        </div>
      )}
      {card.items && card.items.length > 0 && (
        <ul className="mt-1.5 space-y-0.5 text-[0.8125rem]">
          {card.items.map((it, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-current opacity-60" aria-hidden="true" />
              <span className="min-w-0">{it}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Notes({ notes }: { notes?: string[] }) {
  if (!notes?.length) return null
  return (
    <ul className="mt-4 space-y-1 border-t border-line pt-3 text-[0.8125rem] text-muted">
      {notes.map((n, i) => (
        <li key={i}>{n}</li>
      ))}
    </ul>
  )
}

function DownArrow({ label }: { label?: string | null }) {
  return (
    <div className="flex items-center justify-center gap-2 py-1 text-muted">
      <svg width="14" height="22" viewBox="0 0 14 22" aria-hidden="true" className="text-accent">
        <path d="M7 1v17M2 13l5 6 5-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label && <span className="text-xs italic">{label}</span>}
    </div>
  )
}

/** Official TOGAF 10 names for the parts of the ADM cycle. */
const ADM_PARTS: [string, string][] = [
  ['Prelim.', 'Preliminary Phase'],
  ['A', 'Architecture Vision'],
  ['B', 'Business Architecture'],
  ['C', 'Information Systems Architectures (Data and Application)'],
  ['D', 'Technology Architecture'],
  ['E', 'Opportunities and Solutions'],
  ['F', 'Migration Planning'],
  ['G', 'Implementation Governance'],
  ['H', 'Architecture Change Management'],
  ['Centre', 'Requirements Management — active throughout every phase'],
]

function Wheel({ spec }: { spec: Extract<Spec, { type: 'adm-wheel' }> }) {
  const { progress } = useProgress()
  return (
    <Figure title={spec.title} source={spec.source}>
      <div className="flex flex-col items-center gap-5 md:flex-row md:items-center md:justify-center">
        <div className="w-full max-w-[22rem] shrink-0">
          <AdmWheel completed={progress.completedTopics} />
        </div>
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-[0.8125rem]">
          {ADM_PARTS.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-right font-semibold text-accent">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      {spec.caption && <p className="mt-4 border-t border-line pt-3 text-center text-[0.8125rem] text-muted">{spec.caption}</p>}
    </Figure>
  )
}

function Quadrant({ spec }: { spec: Extract<Spec, { type: 'quadrant' }> }) {
  const [tl, tr, bl, br] = spec.cells
  return (
    <Figure title={spec.title} source={spec.source}>
      <div className="grid grid-cols-[auto_1fr] gap-2">
        {/* Y axis */}
        <div className="flex flex-col items-center justify-between py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-muted">
          <span>{spec.y.high}</span>
          <span className="my-2 flex-1 border-l border-dashed border-line" aria-hidden="true" />
          <span className="[writing-mode:vertical-rl] rotate-180 normal-case tracking-normal">{spec.y.label}</span>
          <span className="my-2 flex-1 border-l border-dashed border-line" aria-hidden="true" />
          <span>{spec.y.low}</span>
        </div>
        <div>
          <div className="grid grid-cols-2 gap-2">
            <CardView card={tl} className="min-h-28" />
            <CardView card={tr} className="min-h-28" />
            <CardView card={bl} className="min-h-28" />
            <CardView card={br} className="min-h-28" />
          </div>
          {/* X axis */}
          <div className="mt-2 flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-wide text-muted">
            <span>{spec.x.low}</span>
            <span className="flex-1 border-t border-dashed border-line" aria-hidden="true" />
            <span className="normal-case tracking-normal">{spec.x.label}</span>
            <span className="flex-1 border-t border-dashed border-line" aria-hidden="true" />
            <span>{spec.x.high}</span>
          </div>
        </div>
      </div>
      <Notes notes={spec.notes} />
    </Figure>
  )
}

const SERIES = ['var(--accent)', 'var(--flag)', 'var(--pass)', 'var(--fail)']

function Radar({ spec }: { spec: Extract<Spec, { type: 'radar' }> }) {
  const n = spec.axes.length
  const cx = 160
  const cy = 150
  const R = 110
  const pt = (i: number, v: number) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n
    return [cx + (R * v * Math.cos(a)) / spec.max, cy + (R * v * Math.sin(a)) / spec.max] as const
  }
  const ring = (v: number) => spec.axes.map((_, i) => pt(i, v).join(',')).join(' ')
  return (
    <Figure title={spec.title} source={spec.source}>
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-center">
        <svg viewBox="-45 -5 410 310" className="h-auto w-full max-w-[24rem]" role="img" aria-label={`${spec.title ?? 'Radar chart'}: ${spec.series.map((s) => `${s.name} ${s.values.map((v, i) => `${spec.axes[i]} ${v}`).join(', ')}`).join('; ')}`}>
          {Array.from({ length: spec.max }, (_, k) => (
            <polygon key={k} points={ring(k + 1)} fill="none" stroke="var(--line)" strokeWidth={k + 1 === spec.max ? 1.5 : 1} />
          ))}
          {spec.axes.map((a, i) => {
            const [x, y] = pt(i, spec.max)
            const [lx, ly] = pt(i, spec.max + 0.75)
            return (
              <g key={a}>
                <line x1={cx} y1={cy} x2={x} y2={y} stroke="var(--line)" />
                <text x={lx} y={ly} textAnchor={Math.abs(lx - cx) < 8 ? 'middle' : lx > cx ? 'start' : 'end'} dominantBaseline="middle" fontSize="11" fontWeight="600" fill="var(--ink)">
                  {a}
                </text>
              </g>
            )
          })}
          {spec.series.map((s, k) => (
            <g key={s.name}>
              <polygon points={s.values.map((v, i) => pt(i, v).join(',')).join(' ')} fill={SERIES[k]} fillOpacity={0.15} stroke={SERIES[k]} strokeWidth="2" strokeDasharray={k ? '5 4' : undefined} />
              {s.values.map((v, i) => {
                const [x, y] = pt(i, v)
                return <circle key={i} cx={x} cy={y} r="3" fill={SERIES[k]} />
              })}
            </g>
          ))}
        </svg>
        <ul className="space-y-1.5 text-[0.8125rem]">
          {spec.series.map((s, k) => (
            <li key={s.name} className="flex items-center gap-2">
              <span className="h-0.5 w-5" style={{ background: SERIES[k] }} aria-hidden="true" />
              {s.name}
            </li>
          ))}
        </ul>
      </div>
      <Notes notes={spec.notes} />
    </Figure>
  )
}

const rowCols = (n: number) =>
  n >= 5 ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5' : n === 4 ? 'grid-cols-2 lg:grid-cols-4' : n === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'

function LayerView({ layer }: { layer: Layer }) {
  if ('row' in layer) {
    return (
      <div className={`grid gap-2 ${rowCols(layer.row.length)}`}>
        {layer.row.map((c, i) => (
          <CardView key={i} card={c} />
        ))}
      </div>
    )
  }
  if ('branches' in layer) {
    return (
      <div className={`grid gap-3 ${rowCols(layer.branches.length)}`}>
        {layer.branches.map((b, i) => (
          <div key={i} className="flex flex-col">
            {b.label && (
              <p className="mb-1 text-center text-xs font-semibold uppercase tracking-wide text-muted">{b.label}</p>
            )}
            {b.steps.map((st, j) => (
              <div key={j}>
                {j > 0 && <DownArrow />}
                <CardView card={st} />
              </div>
            ))}
          </div>
        ))}
      </div>
    )
  }
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
      <CardView card={layer} className="flex-1" />
      {layer.side && <p className="text-[0.8125rem] text-muted sm:w-44 sm:pt-3">{layer.side}</p>}
    </div>
  )
}

function Layers({ spec }: { spec: Extract<Spec, { type: 'layers' }> }) {
  const wide = spec.layers.some((l) => ('row' in l && l.row.length > 2) || 'branches' in l)
  return (
    <Figure title={spec.title} source={spec.source}>
      {spec.intro && <p className="mb-3 text-[0.8125rem] text-muted">{spec.intro}</p>}
      <div className={`mx-auto ${wide ? 'max-w-4xl' : 'max-w-2xl'}`}>
        {spec.layers.map((l, i) => (
          <div key={i}>
            {i > 0 && (spec.arrows ? <DownArrow label={spec.arrows[i - 1]} /> : <div className="h-2" />)}
            <LayerView layer={l} />
          </div>
        ))}
      </div>
      <Notes notes={spec.notes} />
    </Figure>
  )
}

function Nested({ spec }: { spec: Extract<Spec, { type: 'nested' }> }) {
  const render = (i: number): ReactNode => {
    const c = spec.levels[i]
    if (!c) return null
    return (
      <div className={`rounded-md border p-3 ${i % 2 ? 'border-line bg-surface' : 'border-accent/60 bg-accent-soft/60'}`}>
        <p className="font-semibold text-accent">{c.title}</p>
        {c.text && <p className="mt-0.5 text-[0.8125rem] text-muted">{c.text}</p>}
        {c.items && (
          <ul className="mt-1 space-y-0.5 text-[0.8125rem]">
            {c.items.map((it, k) => (
              <li key={k} className="flex gap-2">
                <span className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-current opacity-60" aria-hidden="true" />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        )}
        {spec.levels[i + 1] && <div className="mt-3">{render(i + 1)}</div>}
      </div>
    )
  }
  return (
    <Figure title={spec.title} source={spec.source}>
      {render(0)}
      <Notes notes={spec.notes} />
    </Figure>
  )
}

function Columns({ spec }: { spec: Extract<Spec, { type: 'columns' }> }) {
  const cols = spec.columns.length
  return (
    <Figure title={spec.title} source={spec.source}>
      {spec.heading && <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wide text-accent">{spec.heading}</p>}
      <div className={`grid gap-3 ${cols >= 4 ? 'grid-cols-2 lg:grid-cols-4' : cols === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
        {spec.columns.map((c, i) => (
          <CardView key={i} card={c} />
        ))}
      </div>
      <Notes notes={spec.notes} />
    </Figure>
  )
}

function Spectrum({ spec }: { spec: Extract<Spec, { type: 'spectrum' }> }) {
  return (
    <Figure title={spec.title} source={spec.source}>
      <div className="mb-3 flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-wide text-muted">
        <span>{spec.from}</span>
        <svg className="h-3 flex-1 text-accent" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
          <path d="M1 6h98M93 1l6 5-6 5M7 1L1 6l6 5" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <span>{spec.to}</span>
      </div>
      <div className={`grid gap-2 ${spec.stops.length >= 4 ? 'grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'}`}>
        {spec.stops.map((s, i) => (
          <CardView key={i} card={s} />
        ))}
      </div>
      <Notes notes={spec.notes} />
    </Figure>
  )
}

function TableView({ spec }: { spec: Extract<Spec, { type: 'table' }> }) {
  const toneOf = (c: string): Tone | undefined => {
    const key = Object.keys(spec.cellTones ?? {}).find((k) => c === k || c.startsWith(`${k} `) || c.startsWith(`${k}:`))
    return key ? spec.cellTones![key] : undefined
  }
  return (
    <Figure title={spec.title} source={spec.source}>
      {spec.intro && <p className="mb-3 text-[0.8125rem] text-muted">{spec.intro}</p>}
      <div className="-mx-1 overflow-x-auto px-1">
        <table className="w-full border-collapse text-left text-[0.8125rem]">
          <thead>
            <tr>
              {spec.head.map((h, i) => (
                <th key={i} className="border-b-2 border-line px-2.5 py-1.5 align-bottom font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {spec.rows.map((r, i) => (
              <tr key={i} className="border-b border-line last:border-0">
                {r.map((c, j) => {
                  const tone = j > 0 ? toneOf(c) : undefined
                  return (
                    <td key={j} className={`px-2.5 py-1.5 align-top ${j === 0 ? 'font-medium' : ''}`}>
                      {tone ? (
                        <span className={`inline-block rounded border px-1.5 py-px text-xs font-semibold ${tones[tone]} ${titleTones[tone]}`}>{c}</span>
                      ) : (
                        c
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Notes notes={spec.notes} />
    </Figure>
  )
}

export function CustomDiagram({ source }: { source: string }): ReactNode {
  let spec: Spec
  try {
    spec = JSON.parse(source) as Spec
  } catch {
    return <pre>{source}</pre>
  }
  switch (spec.type) {
    case 'adm-wheel':
      return <Wheel spec={spec} />
    case 'quadrant':
      return <Quadrant spec={spec} />
    case 'radar':
      return <Radar spec={spec} />
    case 'layers':
      return <Layers spec={spec} />
    case 'columns':
      return <Columns spec={spec} />
    case 'nested':
      return <Nested spec={spec} />
    case 'spectrum':
      return <Spectrum spec={spec} />
    case 'table':
      return <TableView spec={spec} />
    default:
      return <pre>{source}</pre>
  }
}
