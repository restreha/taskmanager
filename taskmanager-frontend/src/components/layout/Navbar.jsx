import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const { pathname } = useLocation()
  const onProject = pathname.startsWith('/projects/')

  return (
    <header className="sticky top-0 z-40 border-b border-blue-950" style={{ background: '#0d2147' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">

        {/* Logo UAM oficial */}
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <img
            src="/logo-uam.svg"
            alt="Institución Universitaria Visión de las Américas"
            className="h-8 w-auto object-contain"
            onError={e => { e.target.style.display = 'none' }}
          />

          {/* Separador */}
          <div className="w-px h-7 bg-blue-700 mx-1 hidden sm:block" />

          {/* App name */}
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="text-white font-display font-semibold text-sm">
              Task<span style={{ color: '#f07800' }}>Manager</span>
            </span>
            <span className="text-blue-300 font-sans" style={{ fontSize: '10px', letterSpacing: '0.05em' }}>
              GESTIÓN DE PROYECTOS
            </span>
          </div>
        </Link>

        {/* Breadcrumb back */}
        {onProject && (
          <Link
            to="/"
            className="flex items-center gap-1.5 text-blue-200 hover:text-white transition-colors text-xs font-sans ml-2"
          >
            <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
              <path fillRule="evenodd" d="M9.78 4.22a.75.75 0 010 1.06L7.06 8l2.72 2.72a.75.75 0 11-1.06 1.06L5.47 8.53a.75.75 0 010-1.06l3.25-3.25a.75.75 0 011.06 0z" clipRule="evenodd" />
            </svg>
            Todos los proyectos
          </Link>
        )}

        <div className="flex items-center gap-2 ml-auto">
          <span className="hidden sm:inline text-xs text-blue-400 font-mono border border-blue-700 px-2 py-1 rounded-lg">
            v1.0.0
          </span>
        </div>
      </div>

      {/* Franja naranja — sello UAM */}
      <div className="h-0.5 w-full" style={{ background: 'linear-gradient(90deg, #f07800 0%, #ffb347 50%, #f07800 100%)' }} />
    </header>
  )
}
