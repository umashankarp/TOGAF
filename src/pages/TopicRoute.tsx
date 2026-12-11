import { useParams } from 'react-router-dom'
import { TopicPage } from '../components/TopicPage'
import { getTopic } from '../utils/content'
import { NotFoundPage } from './NotFoundPage'

export function TopicRoute() {
  const { slug } = useParams()
  const topic = getTopic(slug)
  if (!topic) return <NotFoundPage />
  // key resets scroll-dependent state when moving between topics
  return <TopicPage key={topic.slug} topic={topic} />
}
