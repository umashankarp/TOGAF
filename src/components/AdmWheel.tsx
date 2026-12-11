import { useNavigate } from 'react-router-dom'

// The ADM cycle as a navigable diagram: Preliminary above, phases A–H
// clockwise from the top, Requirements Management at the centre. Phases you
// have marked as studied are filled.

interface Phase {
  letter: string
  name: string
  slug: string
}

const phases: Phase[] = [
  { letter: 'A', name: 'Vision', slug: '07_Phase_A_Architecture_Vision' },
  { letter: 'B', name: 'Business', slug: '08_Phase_B_Business_Architecture' },
  { letter: 'C', name: 'Info Systems', slug: '09_Phase_C_Data_Architecture' },
  { letter: 'D', name: 'Technology', slug: '11_Phase_D_Technology_Architecture' },
  { letter: 'E', name: 'Opportunities', slug: '12_Phase_E_Opportunities_Solutions' },
  { letter: 'F', name: 'Migration', slug: '13_Phase_F_Migration_Planning' },
  { letter: 'G', name: 'Governance', slug: '14_Phase_G_Implementation_Governance' },
  { letter: 'H', name: 'Change', slug: '15_Phase_H_Change_Management' },
]

const PRELIM = '06_Preliminary_Phase'
const REQS = '16_Requirements_Management'
const CX = 200
const CY = 252
const R = 162
const r = 74

function polar(radius: number, deg: number): [number, number] {
  const rad = (deg * Math.PI) / 180
  return [CX + radius * Math.cos(rad), CY + radius * Math.sin(rad)]
}

function segmentPath(i: number): string {
  const mid = -90 + i * 45
  const a0 = mid - 22.5 + 1.2
  const a1 = mid + 22.5 - 1.2
  const [x0, y0] = polar(R, a0)
  const [x1, y1] = polar(R, a1)
  const [x2, y2] = polar(r, a1)
  const [x3, y3] = polar(r, a0)
  return `M${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1} L${x2},${y2} A${r},${r} 0 0 0 ${x3},${y3} Z`
}

export function AdmWheel({ completed }: { completed: string[] }) {
  const navigate = useNavigate()
  const done = (slug: string) => completed.includes(slug)

  const nodeProps = (slug: string, label: string) => ({
    role: 'link',
    tabIndex: 0,
    'aria-label': `${label}${done(slug) ? ', studied' : ''}`,
    onClick: () => navigate(`/topics/${slug}`),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        navigate(`/topics/${slug}`)
      }
    },
    className: 'group cursor-pointer outline-none',
  })

  const fill = (slug: string) => (done(slug) ? 'var(--accent)' : 'var(--surface)')
  const text = (slug: string) => (done(slug) ? 'var(--accent-ink)' : 'var(--ink)')

  return (
    <svg viewBox="0 0 400 430" className="h-auto w-full max-w-[26rem]" role="group" aria-label="ADM cycle: choose a phase to study">
      <style>{`
        .adm-shape { stroke: var(--line); stroke-width: 1.5; transition: stroke .15s; }
        .group:hover .adm-shape, .group:focus-visible .adm-shape { stroke: var(--accent); stroke-width: 3; }
      `}</style>

      {/* Arrow ring showing the direction of the cycle */}
      <circle cx={CX} cy={CY} r={R + 12} fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 5" />

      <g {...nodeProps(PRELIM, 'Preliminary Phase')}>
        <line x1={CX} y1={70} x2={CX} y2={CY - R} stroke="var(--line)" strokeWidth="1.5" />
        <circle className="adm-shape" cx={CX} cy={40} r={32} fill={fill(PRELIM)} />
        <text x={CX} y={38} textAnchor="middle" fontSize="12" fontWeight="600" fill={text(PRELIM)}>
          Prelim-
        </text>
        <text x={CX} y={52} textAnchor="middle" fontSize="12" fontWeight="600" fill={text(PRELIM)}>
          inary
        </text>
      </g>

      {phases.map((p, i) => {
        const [lx, ly] = polar((R + r) / 2, -90 + i * 45)
        return (
          <g key={p.letter} {...nodeProps(p.slug, `Phase ${p.letter}: ${p.name}`)}>
            <path className="adm-shape" d={segmentPath(i)} fill={fill(p.slug)} />
            <text x={lx} y={ly - 2} textAnchor="middle" fontSize="26" fontWeight="600" fill={text(p.slug)}>
              {p.letter}
            </text>
            <text x={lx} y={ly + 16} textAnchor="middle" fontSize="10.5" fill={text(p.slug)} opacity={0.85}>
              {p.name}
            </text>
          </g>
        )
      })}

      <g {...nodeProps(REQS, 'Requirements Management')}>
        <circle className="adm-shape" cx={CX} cy={CY} r={r - 8} fill={fill(REQS)} />
        <text x={CX} y={CY - 3} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={text(REQS)}>
          Requirements
        </text>
        <text x={CX} y={CY + 12} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={text(REQS)}>
          Management
        </text>
      </g>
    </svg>
  )
}
