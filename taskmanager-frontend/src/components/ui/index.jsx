// ── Spinner ───────────────────────────────────────────────────────────────────
export function Spinner({ size = 'md', className = '' }) {
  const s = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' }[size]
  return (
    <svg className={`animate-spin-slow text-blue-900 ${s} ${className}`} viewBox="0 0 24 24" fill="none">
      <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
      <path className="opacity-80" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  )
}

// ── Page Loader ───────────────────────────────────────────────────────────────
export function PageLoader() {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-3">
      <Spinner size="lg" />
      <p className="text-sm text-surface-300 font-sans">Cargando…</p>
    </div>
  )
}

// ── Error Banner ──────────────────────────────────────────────────────────────
export function ErrorBanner({ message, onRetry }) {
  return (
    <div className="flex items-start gap-3 px-4 py-3.5 rounded-xl bg-red-50 border border-red-100 animate-fade-in">
      <span className="text-red-400 text-lg mt-0.5">⚠</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-red-700 font-medium">{message}</p>
      </div>
      {onRetry && (
        <button onClick={onRetry} className="text-xs text-red-500 hover:text-red-700 underline font-medium shrink-0">
          Reintentar
        </button>
      )}
    </div>
  )
}

// ── Empty State ───────────────────────────────────────────────────────────────
export function EmptyState({ icon = '📭', title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3 text-center animate-fade-in">
      <span className="text-4xl">{icon}</span>
      <p className="font-display font-semibold text-surface-800">{title}</p>
      {description && <p className="text-sm text-surface-300 max-w-xs">{description}</p>}
      {action}
    </div>
  )
}

// ── Modal ─────────────────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children }) {
  if (!open) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      style={{ background: 'rgba(13,14,29,0.5)', backdropFilter: 'blur(4px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-modal animate-scale-in overflow-hidden">
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-surface-100">
          <h2 className="font-display font-semibold text-surface-900 text-lg">{title}</h2>
          <button onClick={onClose} className="btn-ghost p-1.5 rounded-lg text-surface-400 hover:text-surface-700">
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  )
}

// ── Status Badge ──────────────────────────────────────────────────────────────
const STATUS_STYLES = {
  0: 'bg-amber-50 text-amber-700 border-amber-100',
  1: 'bg-blue-50 text-blue-700 border-blue-100',
  2: 'bg-emerald-50 text-emerald-700 border-emerald-100',
}
const STATUS_DOTS = { 0: 'bg-amber-400', 1: 'bg-blue-400', 2: 'bg-emerald-400' }

export function StatusBadge({ statusCode, label }) {
  return (
    <span className={`badge border ${STATUS_STYLES[statusCode] ?? 'bg-surface-100 text-surface-600 border-surface-200'}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOTS[statusCode] ?? 'bg-surface-400'}`} />
      {label}
    </span>
  )
}

// ── Confirm Dialog ────────────────────────────────────────────────────────────
export function ConfirmDialog({ open, onClose, onConfirm, title, description, loading }) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="text-sm text-surface-500 mb-6">{description}</p>
      <div className="flex gap-3 justify-end">
        <button className="btn-secondary" onClick={onClose} disabled={loading}>Cancelar</button>
        <button className="btn-danger" onClick={onConfirm} disabled={loading}>
          {loading ? <Spinner size="sm" /> : null}
          Eliminar
        </button>
      </div>
    </Modal>
  )
}
