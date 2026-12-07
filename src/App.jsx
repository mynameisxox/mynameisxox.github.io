import { lazy, Suspense } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Projects from './pages/Projects'
import Writeups from './pages/Writeups'

// The Markdown renderer is most of the code; only a writeup's page loads it.
const Writeup = lazy(() => import('./pages/Writeup'))

// Hash routes, because GitHub Pages serves no fallback page for client-side paths.
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="writeups" element={<Writeups />} />
          <Route
            path="writeups/:slug"
            element={
              <Suspense fallback={null}>
                <Writeup />
              </Suspense>
            }
          />
          <Route path="projects" element={<Projects />} />
          <Route path="tools" element={<Navigate to="/projects" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
