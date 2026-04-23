import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

api.interceptors.response.use(
  res => res,
  err => {
    let message = 'Ocurrió un error inesperado.'

    if (err.code === 'ECONNABORTED') {
      message = 'La solicitud tardó demasiado. Verifica tu conexión.'
    } else if (!err.response) {
      message = 'No se puede conectar con el servidor. ¿Está el API corriendo?'
    } else if (err.response?.data?.message) {
      message = err.response.data.message
    } else if (err.response?.data?.title) {
      message = err.response.data.title
    } else if (err.response?.status === 400 && err.response?.data?.errors) {
      const errors = err.response.data.errors
      const firstKey = Object.keys(errors)[0]
      if (firstKey && Array.isArray(errors[firstKey]) && errors[firstKey][0]) {
        message = errors[firstKey][0]
      }
    } else if (err.response?.status === 404) {
      message = 'Recurso no encontrado.'
    } else if (err.response?.status >= 500) {
      message = 'Error interno del servidor. Intenta de nuevo más tarde.'
    }

    err.userMessage = message
    return Promise.reject(err)
  }
)

// ── Projects ──────────────────────────────────────────────────────────────────
export const projectsApi = {
  getAll: () => api.get('/projects').then(r => r.data),
  getById: (id) => api.get(`/projects/${id}`).then(r => r.data),
  create: (data) => api.post('/projects', data).then(r => r.data),
  update: (id, data) => api.put(`/projects/${id}`, data).then(r => r.data),
  remove: (id) => api.delete(`/projects/${id}`),
}

// ── Tasks ─────────────────────────────────────────────────────────────────────
export const tasksApi = {
  getByProject: (projectId, params = {}) =>
    api.get(`/tasks/project/${projectId}`, { params }).then(r => r.data),
  getById: (id) => api.get(`/tasks/${id}`).then(r => r.data),
  create: (data) => api.post('/tasks', data).then(r => r.data),
  update: (id, data) => api.put(`/tasks/${id}`, data).then(r => r.data),
  updateStatus: (id, status) => api.patch(`/tasks/${id}/status`, { status }).then(r => r.data),
  remove: (id) => api.delete(`/tasks/${id}`),
}
