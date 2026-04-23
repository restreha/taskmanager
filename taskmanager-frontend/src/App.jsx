import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import ProjectsPage from './pages/ProjectsPage'
import ProjectDetailPage from './pages/ProjectDetailPage'

export default function App() {
  return (
    <div className="min-h-dvh flex flex-col">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <footer className="py-4 text-center text-xs font-mono border-t border-gray-200 mt-auto"
              style={{ color: '#6b7280' }}>
        <span style={{ color: '#0d2147', fontWeight: 600 }}>Institución Universitaria Visión de las Américas</span>
        {' · '}TaskManager · Fullstack .NET 9 + React
      </footer>
    </div>
  )
}
