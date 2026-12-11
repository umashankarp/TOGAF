import type { ReactNode } from 'react'
import type { AsciiDiagram, Block, Item, Section, TreeNode } from '../utils/asciiDiagram'

// Draws a diagram parsed from the guide's ASCII art in the site's own style:
// titled figure, section cards, connected trees, arrows between steps, tables.

const ARROW_ONLY = /^[→←↔⇒⇐]$/

/** Small, safe inline formatting: "quoted" terms and leading labels such as "Pros:". */
function Text({ children }: { children: string }) {
  const label = children.match(/^([A-Z][A-Za-z /&()-]{1,28}):\s+(.+)$/)
  if (label) {
    return (
      <>
        <span className="font-semibold">{label[1]}:</span> {label[2]}
      </>
    )
  }
  return <>{children}</>
}

function Marker({ item, index }: { item: Item; index: number }) {
  switch (item.marker) {
    case 'number':
      return (
        <span className="mt-0.5 flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-accent px-1 text-[0.7rem] font-semibold text-accent-ink">
          {item.label ?? index + 1}
        </span>
      )
    case 'check':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" className="mt-1 shrink-0 text-pass" aria-label="Yes">
          <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'cross':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" className="mt-1 shrink-0 text-fail" aria-label="No">
          <path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )
    case 'bullet':
      return <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
    default:
      return null
  }
}

function ItemList({ items, nested = false }: { items: Item[]; nested?: boolean }) {
  const plain = items.every((i) => i.marker === 'none' && !i.key && !i.children.length)
  return (
    <ul className={`${nested ? 'mt-1.5 border-l border-line pl-3' : ''} ${plain ? 'space-y-1' : 'space-y-1.5'}`}>
      {items.map((item, i) => {
        const here = /YOU ARE HERE/i.test(item.text)
        return (
          <li key={i}>
            <div className={`flex gap-2.5 ${here ? '-mx-2 rounded bg-accent-soft px-2 py-1 font-medium' : ''}`}>
              <Marker item={item} index={i} />
              <div className="min-w-0 flex-1">
                {item.key ? (
                  <>
                    <span className="font-semibold">{item.key}</span>
                    <span className="text-muted"> — </span>
                    {item.text}
                  </>
                ) : (
                  <Text>{item.text}</Text>
                )}
                {item.more?.map((m, j) => (
                  <p key={j} className="mt-0.5 text-muted">
                    <Text>{m}</Text>
                  </p>
                ))}
                {item.children.length > 0 && <ItemList items={item.children} nested />}
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function Grid({ rows, header }: { rows: string[][]; header: boolean }) {
  const [head, ...body] = header ? rows : [null, ...rows]
  const cell = (c: string) => (ARROW_ONLY.test(c) ? <span className="text-accent">{c}</span> : c)
  return (
    <div className="-mx-1 overflow-x-auto px-1">
      <table className="w-full border-collapse text-left text-[0.8125rem]">
        {head && (
          <thead>
            <tr>
              {head.map((c, i) => (
                <th key={i} className="border-b-2 border-line px-2.5 py-1.5 align-bottom font-semibold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {body.map((r, i) => (
            <tr key={i} className="border-b border-line last:border-0">
              {r!.map((c, j) => (
                <td key={j} className={`px-2.5 py-1.5 align-top ${j === 0 ? 'font-medium' : ''} ${ARROW_ONLY.test(c) ? 'text-center' : ''}`}>
                  {cell(c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function TreeBranch({ nodes }: { nodes: TreeNode[] }) {
  return (
    <ul className="ml-3 border-l border-line">
      {nodes.map((n, i) => (
        <li key={i} className="relative pl-5 pt-2 before:absolute before:left-0 before:top-[1.15rem] before:w-3.5 before:border-t before:border-line last:before:bg-surface">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className={n.children.length ? 'font-semibold' : ''}>
              <Text>{n.text}</Text>
            </span>
            {n.note && <span className="rounded bg-flag-soft px-1.5 py-px text-xs font-medium text-flag">{n.note}</span>}
          </div>
          {n.detail.length > 0 && <p className="text-[0.8125rem] text-muted">{n.detail.join(' ')}</p>}
          {n.children.length > 0 && <TreeBranch nodes={n.children} />}
        </li>
      ))}
    </ul>
  )
}

function Tree({ roots }: { roots: TreeNode[] }) {
  return (
    <div className="space-y-4">
      {roots.map((r, i) => (
        <div key={i}>
          <div className="inline-flex flex-wrap items-baseline gap-x-2 rounded-md border border-accent bg-accent-soft px-3 py-1.5 font-semibold">
            <Text>{r.text}</Text>
            {r.note && <span className="rounded bg-flag-soft px-1.5 py-px text-xs font-medium text-flag">{r.note}</span>}
          </div>
          {r.detail.length > 0 && <p className="ml-3 mt-1 text-[0.8125rem] text-muted">{r.detail.join(' ')}</p>}
          {r.children.length > 0 && <TreeBranch nodes={r.children} />}
        </div>
      ))}
    </div>
  )
}

function Arrow({ label }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-1.5 text-muted" role="presentation">
      <svg width="14" height="26" viewBox="0 0 14 26" aria-hidden="true" className="text-accent">
        <path d="M7 1v21M2 17l5 6 5-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label && <span className="text-xs italic">{label}</span>}
    </div>
  )
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'heading':
      return <p className="pt-1 text-xs font-semibold uppercase tracking-wide text-accent">{block.text}</p>
    case 'list':
      return <ItemList items={block.items} />
    case 'grid':
      return <Grid rows={block.rows} header={block.header} />
    case 'tree':
      return <Tree roots={block.roots} />
    case 'arrow':
      return <Arrow label={block.label} />
  }
}

const textSize = (s: Section) => JSON.stringify(s).length

function SectionBody({ section }: { section: Section }) {
  // Arrows split a section into steps: draw each step as its own card.
  if (section.blocks.some((b) => b.type === 'arrow')) {
    const steps: { blocks: Block[]; via?: string }[] = [{ blocks: [] }]
    for (const b of section.blocks) {
      if (b.type === 'arrow') steps.push({ blocks: [], via: b.label })
      else steps[steps.length - 1].blocks.push(b)
    }
    return (
      <div className="mx-auto max-w-xl">
        {steps
          .filter((s) => s.blocks.length)
          .map((s, i) => (
            <div key={i}>
              {i > 0 && <Arrow label={s.via} />}
              <div className="space-y-2 rounded-md border border-line bg-paper p-3 [&>ul:first-child>li:first-child]:font-semibold">
                {s.blocks.map((b, j) => (
                  <BlockView key={j} block={b} />
                ))}
              </div>
            </div>
          ))}
      </div>
    )
  }
  return (
    <div className="space-y-2.5">
      {section.blocks.map((b, j) => (
        <BlockView key={j} block={b} />
      ))}
    </div>
  )
}

function Sections({ sections }: { sections: Section[] }) {
  if (sections.length === 1 && !sections[0].heading) return <SectionBody section={sections[0]} />
  // Short sections sit side by side as cards; long ones stack.
  const compact = sections.length > 1 && sections.every((s) => textSize(s) < 900 && !s.blocks.some((b) => b.type === 'grid'))
  return (
    <div className={compact ? 'grid gap-3 sm:grid-cols-2' : 'space-y-3'}>
      {sections.map((s, i) => (
        <section key={i} className={s.heading ? 'rounded-md border border-line bg-paper p-3.5' : 'px-0.5'}>
          {s.heading && <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-accent">{s.heading}</h4>}
          <SectionBody section={s} />
        </section>
      ))}
    </div>
  )
}

export interface FigureSource {
  /** e.g. "TOGAF Standard — Architecture Content" */
  label: string
  url: string
}

export function Figure({
  title,
  subtitle,
  source,
  children,
}: {
  title?: string
  subtitle?: string[]
  source?: FigureSource
  children: ReactNode
}) {
  return (
    <figure className="not-prose my-8 overflow-hidden rounded-lg border border-line bg-surface font-sans text-sm leading-relaxed text-ink shadow-[0_1px_0_var(--line)]">
      {title && (
        <figcaption className="flex items-start gap-2.5 border-b border-line bg-sunken px-4 py-2.5">
          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-sm bg-accent" aria-hidden="true" />
          <span>
            <span className="block font-semibold tracking-tight">{title}</span>
            {subtitle?.map((s, i) => (
              <span key={i} className="block text-xs text-muted">
                {s}
              </span>
            ))}
          </span>
        </figcaption>
      )}
      <div className="p-4 sm:p-5">{children}</div>
      {source && (
        <p className="border-t border-line bg-sunken px-4 py-2 text-xs text-muted">
          Redrawn from the {source.label}.{' '}
          <a href={source.url} target="_blank" rel="noreferrer" className="font-medium text-accent underline-offset-2 hover:underline">
            View the official figure ↗
          </a>
        </p>
      )}
    </figure>
  )
}

/** Title case for SHOUTED titles ("ADM CYCLE — REVISION SHEET" → "ADM Cycle — Revision Sheet"). */
function tidyTitle(t?: string): string | undefined {
  if (!t || /[a-z]/.test(t)) return t
  const keep = /^(ADM|TOGAF|EA|IT|ABB|SBB|ABBS|SBBS|ADD|SOAW|TRM|III-RM|SIB|PPTCG|REAP|RACI|KPI|KPIS|ACMM|CMMI|BIAN|API|APIS|SLA|ROI|CIO|CTO|CEO|COTS|SOA|UML|BPMN|GDPR|II|III|IV|A|B|C|D|E|F|G|H|A-D|B-D|E-H|AWS|SWOT|IT4IT|ARB|CIA|DR|RFP|RTO|RPO|TCO|SME|NIST|ISO|ITIL|COBIT|SAFE|DPIA|HL7|FHIR|SSO|PII|MDM|ERP|CRM|SCM)$/
  const small = /^(OF|AND|THE|IN|TO|FOR|VS|A|AN|ON|AS|BY|OR|WITH|FROM|AT)$/
  return t
    .split(/(\s+|—|-|\/|\(|\))/)
    .map((w, i) => {
      const bare = w.replace(/[^A-Z0-9-]/g, '')
      if (!bare || keep.test(bare)) return w
      if (i > 0 && small.test(bare)) return w.toLowerCase()
      return w.charAt(0) + w.slice(1).toLowerCase()
    })
    .join('')
}

export function Diagram({ diagram }: { diagram: AsciiDiagram }) {
  return (
    <Figure title={tidyTitle(diagram.title)} subtitle={diagram.subtitle}>
      {diagram.kind === 'table' ? (
        <div className="space-y-4">
          <Grid rows={[diagram.head, ...diagram.rows]} header />
          {diagram.after.length > 0 && <Sections sections={diagram.after} />}
        </div>
      ) : (
        <Sections sections={diagram.sections} />
      )}
    </Figure>
  )
}
