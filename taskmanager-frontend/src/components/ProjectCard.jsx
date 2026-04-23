import { useNavigate } from 'react-router-dom'

export default function ProjectCard({ project, onEdit, onDelete }) {
  const navigate = useNavigate()
  const progress = project.taskCount > 0
    ? Math.round((project.completedTaskCount / project.taskCount) * 100)
    : 0

  return (
    <div className="card-hover cursor-pointer group" onClick={() => navigate(`/projects/${project.id}`)}>
      {/* Progress bar accent top */}
      <div className="h-1 rounded-t-2xl overflow-hidden bg-surface-100">
        <div
          className="h-full bg-gradient-to-r from-blue-700 to-blue-900 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-display font-semibold text-surface-900 text-base leading-snug group-hover:text-blue-950 transition-colors line-clamp-2">
            {project.name}
          </h3>
          {/* Action buttons — stop propagation so click doesn't navigate */}
          <div
            className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="btn-ghost p-1.5 rounded-lg"
              title="Editar proyecto"
              onClick={() => onEdit(project)}
            >
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5 text-surface-400">
                <path d="M11.013 1.427a1.75 1.75 0 012.474 0l1.086 1.086a1.75 1.75 0 010 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 01-.927-.928l.929-3.25c.081-.286.235-.547.445-.758l8.61-8.609z" />
              </svg>
            </button>
            <button
              className="btn-ghost p-1.5 rounded-lg"
              title="Eliminar proyecto"
              onClick={() => onDelete(project)}
            >
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5 text-red-400">
                <path d="M5 3.25V4H2.75a.75.75 0 000 1.5h.3l.815 8.15A1.5 1.5 0 005.357 15h5.285a1.5 1.5 0 001.493-1.35l.815-8.15h.3a.75.75 0 000-1.5H11v-.75A2.25 2.25 0 008.75 1h-1.5A2.25 2.25 0 005 3.25zm2.25-.75a.75.75 0 00-.75.75V4h3v-.75a.75.75 0 00-.75-.75h-1.5zM6.05 6a.75.75 0 01.787.713l.275 5.5a.75.75 0 01-1.498.075l-.275-5.5A.75.75 0 016.05 6zm3.9 0a.75.75 0 01.712.787l-.275 5.5a.75.75 0 01-1.498-.075l.275-5.5a.75.75 0 01.786-.711z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Description */}
        {project.description && (
          <p className="text-sm text-surface-400 line-clamp-2 mb-4 leading-relaxed">
            {project.description}
          </p>
        )}

        {/* Footer stats */}
        <div className="flex items-center justify-between pt-3 border-t border-surface-100">
          <div className="flex items-center gap-3">
            <span className="text-xs text-surface-400 font-mono">
              {project.completedTaskCount}/{project.taskCount} tareas
            </span>
          </div>
          <span className="text-xs font-medium text-blue-900 font-mono">{progress}%</span>
        </div>
      </div>
    </div>
  )
}
