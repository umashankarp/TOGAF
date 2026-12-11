import { NavLink } from 'react-router-dom'
import { useProgress } from '../hooks/useProgress'
import { topicGroups, topicsInGroup } from '../utils/content'

const primary = [
  { to: '/', label: 'Overview', end: true },
  { to: '/exams', label: 'Mock exams' },
  { to: '/practice', label: 'Practice questions' },
  { to: '/flashcards', label: 'Flashcards' },
  { to: '/glossary', label: 'Glossary' },
]

const navClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-2 rounded px-3 py-2 text-sm lg:py-1.5 ${
    isActive ? 'bg-accent-soft font-medium text-ink' : 'text-muted hover:bg-sunken hover:text-ink'
  }`

export function Sidebar() {
  const { isComplete } = useProgress()
  return (
    <nav aria-label="Main" className="px-3 py-5">
      <ul className="space-y-0.5">
        {primary.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to} end={item.end} className={navClass}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>

      {topicGroups.map((group) => (
        <div key={group.id} className="mt-6">
          <h2 className="px-3 pb-1.5 text-xs font-semibold text-muted">{group.title}</h2>
          <ul className="space-y-0.5">
            {topicsInGroup(group.id).map((topic) => {
              const done = isComplete(topic.slug)
              return (
                <li key={topic.slug}>
                  <NavLink to={`/topics/${topic.slug}`} className={navClass}>
                    <span className="w-5 shrink-0 text-xs tabular-nums text-muted">{topic.number}</span>
                    <span className="min-w-0 flex-1 truncate">{topic.shortTitle}</span>
                    {done && (
                      <svg width="14" height="14" viewBox="0 0 16 16" className="shrink-0 text-pass" role="img" aria-label="Studied">
                        <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
