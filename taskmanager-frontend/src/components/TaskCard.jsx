import { useState } from 'react'
import { Spinner } from './ui'

const STATUS_OPTIONS = [
  { value: 0, label: 'Pendiente' },
  { value: 1, label: 'En Progreso' },
  { value: 2, label: 'Completada' },
]

function formatDate(dateStr) {
  if (!dateStr) return null
  const d = new Date(dateStr)
  return d.toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' })
}

function isOverdue(dateStr, statusCode) {
  if (!dateStr || statusCode === 2) return false
  return new Date(dateStr) < new Date()
}

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const [updatingStatus, setUpdatingStatus] = useState(false)

  const handleStatusChange = async (e) => {
    const newStatus = Number(e.target.value)
    if (newStatus === task.statusCode) return
    setUpdatingStatus(true)
    try {
      await onStatusChange(task.id, newStatus)
    } finally {
      setUpdatingStatus(false)
    }
  }

  const overdue = isOverdue(task.dueDate, task.statusCode)

  return (
    <div className="card group animate-fade-in">
      <div className="p-4">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <h4 className="font-sans font-medium text-surface-900 text-sm leading-snug flex-1 line-clamp-2">
            {task.title}
          </h4>
          <div
            className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
          >
            <button className="btn-ghost p-1 rounded-lg" title="Editar" onClick={() => onEdit(task)}>
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3 text-surface-400">
                <path d="M11.013 1.427a1.75 1.75 0 012.474 0l1.086 1.086a1.75 1.75 0 010 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 01-.927-.928l.929-3.25c.081-.286.235-.547.445-.758l8.61-8.609z" />
              </svg>
            </button>
            <button className="btn-ghost p-1 rounded-lg" title="Eliminar" onClick={() => onDelete(task)}>
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3 text-red-400">
                <path d="M5 3.25V4H2.75a.75.75 0 000 1.5h.3l.815 8.15A1.5 1.5 0 005.357 15h5.285a1.5 1.5 0 001.493-1.35l.815-8.15h.3a.75.75 0 000-1.5H11v-.75A2.25 2.25 0 008.75 1h-1.5A2.25 2.25 0 005 3.25zm2.25-.75a.75.75 0 00-.75.75V4h3v-.75a.75.75 0 00-.75-.75h-1.5zM6.05 6a.75.75 0 01.787.713l.275 5.5a.75.75 0 01-1.498.075l-.275-5.5A.75.75 0 016.05 6zm3.9 0a.75.75 0 01.712.787l-.275 5.5a.75.75 0 01-1.498-.075l.275-5.5a.75.75 0 01.786-.711z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Description */}
        {task.description && (
          <p className="text-xs text-surface-400 line-clamp-2 mb-3 leading-relaxed">{task.description}</p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between gap-2 pt-3 border-t border-surface-100">
          {/* Due date */}
          <span className={`text-xs font-mono ${overdue ? 'text-red-500 font-medium' : 'text-surface-300'}`}>
            {task.dueDate ? (overdue ? '⚠ ' : '') + formatDate(task.dueDate) : '—'}
          </span>

          {/* Status dropdown */}
          <div className="flex items-center gap-1.5">
            {updatingStatus && <Spinner size="sm" />}
            <select
              className="text-xs border border-surface-200 rounded-lg px-2 py-1 bg-white
                         text-surface-700 focus:outline-none focus:ring-2 focus:ring-blue-800
                         cursor-pointer font-sans"
              value={task.statusCode}
              onChange={handleStatusChange}
              disabled={updatingStatus}
            >
              {STATUS_OPTIONS.map(s => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
