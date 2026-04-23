import { useState, useEffect } from 'react'
import { Modal, Spinner } from './ui'

const STATUS_OPTIONS = [
  { value: 0, label: 'Pendiente' },
  { value: 1, label: 'En Progreso' },
  { value: 2, label: 'Completada' },
]

export default function TaskForm({ open, onClose, onSubmit, initial, projectId }) {
  const [form, setForm] = useState({ title: '', description: '', status: 0, dueDate: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState(null)

  useEffect(() => {
    if (open) {
      setForm(initial
        ? {
            title: initial.title,
            description: initial.description || '',
            status: initial.statusCode,
            dueDate: initial.dueDate ? initial.dueDate.split('T')[0] : ''
          }
        : { title: '', description: '', status: 0, dueDate: '' })
      setErrors({})
      setApiError(null)
    }
  }, [open, initial])

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'El título es requerido.'
    else if (form.title.length > 300) e.title = 'Máximo 300 caracteres.'
    if (form.description.length > 2000) e.description = 'Máximo 2000 caracteres.'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    setApiError(null)
    try {
      await onSubmit({
        title: form.title.trim(),
        description: form.description.trim() || null,
        status: Number(form.status),
        dueDate: form.dueDate || null,
        projectId,
      })
      onClose()
    } catch (err) {
      setApiError(err.userMessage || 'Error al guardar la tarea.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={initial ? 'Editar tarea' : 'Nueva tarea'}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="label">Título <span className="text-red-400">*</span></label>
          <input
            className={`input ${errors.title ? 'input-error' : ''}`}
            placeholder="Ej. Diseño de arquitectura del sistema"
            value={form.title}
            onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
            disabled={loading}
            maxLength={300}
            autoFocus
          />
          {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
        </div>

        <div>
          <label className="label">Descripción</label>
          <textarea
            className={`input resize-none ${errors.description ? 'input-error' : ''}`}
            rows={3}
            placeholder="Detalles de la tarea…"
            value={form.description}
            onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
            disabled={loading}
            maxLength={2000}
          />
          {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Estado</label>
            <select
              className="input"
              value={form.status}
              onChange={e => setForm(p => ({ ...p, status: Number(e.target.value) }))}
              disabled={loading}
            >
              {STATUS_OPTIONS.map(s => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Fecha límite</label>
            <input
              type="date"
              className="input"
              value={form.dueDate}
              onChange={e => setForm(p => ({ ...p, dueDate: e.target.value }))}
              disabled={loading}
            />
          </div>
        </div>

        {apiError && <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{apiError}</p>}

        <div className="flex gap-3 justify-end pt-2">
          <button type="button" className="btn-secondary" onClick={onClose} disabled={loading}>Cancelar</button>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading && <Spinner size="sm" />}
            {initial ? 'Guardar cambios' : 'Crear tarea'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
