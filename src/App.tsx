import { HashRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ExamPage } from './pages/ExamPage'
import { ExamsPage } from './pages/ExamsPage'
import { FlashcardsPage } from './pages/FlashcardsPage'
import { GlossaryPage } from './pages/GlossaryPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PracticePage } from './pages/PracticePage'
import { SearchPage } from './pages/SearchPage'
import { TopicRoute } from './pages/TopicRoute'

// HashRouter keeps routes after the "#", so static hosts like GitHub Pages
// never need to know about them (no 404s on refresh).
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="topics/:slug" element={<TopicRoute />} />
          <Route path="glossary" element={<GlossaryPage />} />
          <Route path="flashcards" element={<FlashcardsPage />} />
          <Route path="exams" element={<ExamsPage />} />
          <Route path="exams/:examId" element={<ExamPage />} />
          <Route path="practice" element={<PracticePage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
