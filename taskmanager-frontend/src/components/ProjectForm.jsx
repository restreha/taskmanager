import { useState, useEffect } from 'react'
import { Modal, Spinner } from './ui'

export default function ProjectForm({ open, onClose, onSubmit, initial }) {
  const [form, setForm] = useState({ name: '', description: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState(null)

  useEffect(() => {
    if (open) {
      setForm(initial ? { name: initial.name, description: initial.description || '' } : { name: '', description: '' })
      setErrors({})
      setApiError(null)
    }
  }, [open, initial])

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'El nombre es requerido.'
    else if (form.name.length > 200) e.name = 'Máximo 200 caracteres.'
    if (form.description.length > 1000) e.description = 'Máximo 1000 caracteres.'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    setApiError(null)
    try {
      await onSubmit({ name: form.name.trim(), description: form.description.trim() || null })
      onClose()
    } catch (err) {
      setApiError(err.userMessage || 'Error al guardar el proyecto.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={initial ? 'Editar proyecto' : 'Nuevo proyecto'}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="label">Nombre <span className="text-red-400">*</span></label>
          <input
            className={`input ${errors.name ? 'input-error' : ''}`}
            placeholder="Ej. Portal Web Institucional"
            value={form.name}
            onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
            disabled={loading}
            maxLength={200}
            autoFocus
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="label">Descripción</label>
          <textarea
            className={`input resize-none ${errors.description ? 'input-error' : ''}`}
            rows={3}
            placeholder="Descripción opcional del proyecto…"
            value={form.description}
            onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
            disabled={loading}
            maxLength={1000}
          />
          <div className="flex justify-between mt-1">
            {errors.description
              ? <p className="text-xs text-red-500">{errors.description}</p>
              : <span />}
            <span className="text-xs text-surface-300 font-mono">{form.description.length}/1000</span>
          </div>
        </div>

        {apiError && <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{apiError}</p>}

        <div className="flex gap-3 justify-end pt-2">
          <button type="button" className="btn-secondary" onClick={onClose} disabled={loading}>Cancelar</button>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading && <Spinner size="sm" />}
            {initial ? 'Guardar cambios' : 'Crear proyecto'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
