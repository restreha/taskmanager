import { useState } from 'react'
import { useProjects } from '../hooks/useProjects'
import ProjectCard from '../components/ProjectCard'
import ProjectForm from '../components/ProjectForm'
import { PageLoader, ErrorBanner, EmptyState, ConfirmDialog } from '../components/ui'

export default function ProjectsPage() {
  const { projects, loading, error, refetch, createProject, updateProject, deleteProject } = useProjects()

  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const handleSubmit = async (data) => {
    if (editing) await updateProject(editing.id, data)
    else await createProject(data)
  }

  const handleDelete = async () => {
    setDeleteLoading(true)
    try {
      await deleteProject(deleting.id)
      setDeleting(null)
    } finally {
      setDeleteLoading(false)
    }
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-mono text-blue-900 mb-1 tracking-widest uppercase">Gestión</p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-surface-900 tracking-tight">
            Proyectos
          </h1>
          {!loading && !error && (
            <p className="text-sm text-surface-400 mt-1">
              {projects.length} {projects.length === 1 ? 'proyecto activo' : 'proyectos activos'}
            </p>
          )}
        </div>
        <button
          className="btn-primary shrink-0"
          onClick={() => { setEditing(null); setFormOpen(true) }}
        >
          <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
            <path d="M8.75 3.75a.75.75 0 00-1.5 0v3.5h-3.5a.75.75 0 000 1.5h3.5v3.5a.75.75 0 001.5 0v-3.5h3.5a.75.75 0 000-1.5h-3.5v-3.5z" />
          </svg>
          Nuevo proyecto
        </button>
      </div>

      {/* States */}
      {loading && <PageLoader />}

      {!loading && error && (
        <ErrorBanner message={error} onRetry={refetch} />
      )}

      {!loading && !error && projects.length === 0 && (
        <EmptyState
          icon="🗂️"
          title="Sin proyectos aún"
          description="Crea tu primer proyecto para empezar a organizar tareas."
          action={
            <button className="btn-primary mt-2" onClick={() => { setEditing(null); setFormOpen(true) }}>
              Crear primer proyecto
            </button>
          }
        />
      )}

      {!loading && !error && projects.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-slide-up">
          {projects.map(p => (
            <ProjectCard
              key={p.id}
              project={p}
              onEdit={proj => { setEditing(proj); setFormOpen(true) }}
              onDelete={proj => setDeleting(proj)}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      <ProjectForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
        initial={editing}
      />

      <ConfirmDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title="Eliminar proyecto"
        description={`¿Eliminar "${deleting?.name}"? Esta acción también eliminará todas sus tareas.`}
        loading={deleteLoading}
      />
    </main>
  )
}
