import { useSearchParams } from 'react-router-dom'
import { Glossary } from '../components/Glossary'
import { glossary } from '../utils/content'

export function GlossaryPage() {
  const [params] = useSearchParams()
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 lg:px-10">
      <h1 className="text-3xl font-semibold tracking-tight">Glossary</h1>
      <p className="mt-2 max-w-2xl font-serif text-lg leading-relaxed text-muted">
        Every term from the “Key Terms” tables across the guide, with the definition the exam expects and the idea it is most
        often confused with.
      </p>
      <div className="mt-6">
        <Glossary entries={glossary} highlightId={params.get('term')} />
      </div>
    </div>
  )
}
