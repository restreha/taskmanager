import { useState, useEffect, useMemo, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { projectsApi } from '../services/api'
import { useTasks } from '../hooks/useTasks'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'
import { PageLoader, ErrorBanner, EmptyState, ConfirmDialog } from '../components/ui'

const STATUS_FILTERS = [
  { label: 'Todas', value: '' },
  { label: 'Pendiente', value: 0 },
  { label: 'En Progreso', value: 1 },
  { label: 'Completada', value: 2 },
]

export default function ProjectDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const projectId = Number(id)

  const [project, setProject] = useState(null)
  const [projectLoading, setProjectLoading] = useState(true)
  const [projectError, setProjectError] = useState(null)

  const [statusFilter, setStatusFilter] = useState('')
  const [page, setPage] = useState(1)

  const filters = useMemo(
    () => ({ page, pageSize: 9, ...(statusFilter !== '' ? { status: statusFilter } : {}) }),
    [page, statusFilter]
  )

  const { items, totalCount, totalPages, loading, error, refetch, createTask, updateTask, updateStatus, deleteTask } = useTasks(projectId, filters)

  const [formOpen, setFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [deletingTask, setDeletingTask] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const refetchProject = useCallback(() => {
    projectsApi.getById(projectId)
      .then(setProject)
      .catch(() => {})
  }, [projectId])

  useEffect(() => {
    setProjectLoading(true)
    projectsApi.getById(projectId)
      .then(setProject)
      .catch(err => setProjectError(err.userMessage || 'Proyecto no encontrado.'))
      .finally(() => setProjectLoading(false))
  }, [projectId])

  // If we deleted the last task on the current page, step back one page
  useEffect(() => {
    if (!loading && items.length === 0 && page > 1 && totalCount > 0) {
      setPage(p => Math.max(1, p - 1))
    }
  }, [items.length, loading, page, totalCount])

  const handleTaskSubmit = async (data) => {
    if (editingTask) await updateTask(editingTask.id, data)
    else await createTask(data)
    refetchProject()
  }

  const handleStatusChange = async (taskId, newStatus) => {
    await updateStatus(taskId, newStatus)
    refetchProject()
  }

  const handleDeleteTask = async () => {
    setDeleteLoading(true)
    try {
      await deleteTask(deletingTask.id)
      refetchProject()
      setDeletingTask(null)
    } finally {
      setDeleteLoading(false)
    }
  }

  if (projectLoading) return <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8"><PageLoader /></main>
  if (projectError) return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <ErrorBanner message={projectError} onRetry={() => navigate('/')} />
    </main>
  )

  const progress = project.taskCount > 0
    ? Math.round((project.completedTaskCount / project.taskCount) * 100)
    : 0

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Project header */}
      <div className="card p-6 mb-6 animate-slide-up">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-mono text-blue-900 mb-1 tracking-widest uppercase">Proyecto</p>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-surface-900 tracking-tight mb-2">
              {project.name}
            </h1>
            {project.description && (
              <p className="text-sm text-surface-400 leading-relaxed max-w-2xl">{project.description}</p>
            )}
          </div>
          <button
            className="btn-primary shrink-0"
            onClick={() => { setEditingTask(null); setFormOpen(true) }}
          >
            <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
              <path d="M8.75 3.75a.75.75 0 00-1.5 0v3.5h-3.5a.75.75 0 000 1.5h3.5v3.5a.75.75 0 001.5 0v-3.5h3.5a.75.75 0 000-1.5h-3.5v-3.5z" />
            </svg>
            Nueva tarea
          </button>
        </div>

        {/* Progress */}
        <div className="mt-5 pt-5 border-t border-surface-100">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-surface-400 font-sans">
              {project.completedTaskCount} de {project.taskCount} tareas completadas
            </span>
            <span className="font-mono font-medium text-blue-900">{progress}%</span>
          </div>
          <div className="h-2 bg-surface-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-700 to-blue-900 rounded-full transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        {STATUS_FILTERS.map(f => (
          <button
            key={f.label}
            onClick={() => { setStatusFilter(f.value); setPage(1) }}
            className={`text-xs px-3.5 py-1.5 rounded-full border font-medium font-sans transition-all duration-150
              ${statusFilter === f.value
                ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                : 'bg-white text-surface-600 border-surface-200 hover:border-blue-300 hover:text-blue-950'
              }`}
          >
            {f.label}
          </button>
        ))}
        <span className="ml-auto text-xs text-surface-300 font-mono">{totalCount} resultado{totalCount !== 1 ? 's' : ''}</span>
      </div>

      {/* Task grid */}
      {loading && <PageLoader />}

      {!loading && error && <ErrorBanner message={error} onRetry={refetch} />}

      {!loading && !error && items.length === 0 && (
        <EmptyState
          icon="✅"
          title={statusFilter !== '' ? 'Sin tareas con ese estado' : 'Sin tareas aún'}
          description={statusFilter !== '' ? 'Prueba cambiando el filtro.' : 'Agrega la primera tarea a este proyecto.'}
          action={statusFilter === '' && (
            <button className="btn-primary mt-2" onClick={() => { setEditingTask(null); setFormOpen(true) }}>
              Crear primera tarea
            </button>
          )}
        />
      )}

      {!loading && !error && items.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(t => (
            <TaskCard
              key={t.id}
              task={t}
              onEdit={task => { setEditingTask(task); setFormOpen(true) }}
              onDelete={task => setDeletingTask(task)}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          <button
            className="btn-secondary px-3 py-1.5 text-xs"
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            ← Anterior
          </button>
          <span className="text-xs font-mono text-surface-400">
            Página {page} de {totalPages}
          </span>
          <button
            className="btn-secondary px-3 py-1.5 text-xs"
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
          >
            Siguiente →
          </button>
        </div>
      )}

      {/* Modals */}
      <TaskForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleTaskSubmit}
        initial={editingTask}
        projectId={Number(id)}
      />

      <ConfirmDialog
        open={!!deletingTask}
        onClose={() => setDeletingTask(null)}
        onConfirm={handleDeleteTask}
        title="Eliminar tarea"
        description={`¿Eliminar "${deletingTask?.title}"? Esta acción no se puede deshacer.`}
        loading={deleteLoading}
      />
    </main>
  )
}
