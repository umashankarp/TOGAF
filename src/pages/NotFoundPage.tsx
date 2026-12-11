import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="mt-3 text-muted">This address doesn’t match a topic, paper or page in the study guide.</p>
      <Link to="/" className="mt-6 inline-block rounded bg-accent px-4 py-2 font-medium text-accent-ink">
        Go to the overview
      </Link>
    </div>
  )
}
