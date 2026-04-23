import { useState, useEffect, useCallback } from 'react'
import { projectsApi } from '../services/api'

export function useProjects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await projectsApi.getAll()
      setProjects(data)
    } catch (err) {
      setError(err.userMessage || 'Error al cargar proyectos')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchProjects() }, [fetchProjects])

  const createProject = async (data) => {
    const created = await projectsApi.create(data)
    setProjects(prev => [created, ...prev])
    return created
  }

  const updateProject = async (id, data) => {
    const updated = await projectsApi.update(id, data)
    setProjects(prev => prev.map(p => p.id === id ? updated : p))
    return updated
  }

  const deleteProject = async (id) => {
    await projectsApi.remove(id)
    setProjects(prev => prev.filter(p => p.id !== id))
  }

  return { projects, loading, error, refetch: fetchProjects, createProject, updateProject, deleteProject }
}
