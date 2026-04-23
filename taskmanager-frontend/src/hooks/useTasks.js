import { useState, useEffect, useCallback } from 'react'
import { tasksApi } from '../services/api'

export function useTasks(projectId, filters = {}) {
  const [data, setData] = useState({ items: [], totalCount: 0, page: 1, pageSize: 10, totalPages: 1 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchTasks = useCallback(async () => {
    if (!projectId) return
    try {
      setLoading(true)
      setError(null)
      const result = await tasksApi.getByProject(projectId, filters)
      setData(result)
    } catch (err) {
      setError(err.userMessage || 'Error al cargar tareas')
    } finally {
      setLoading(false)
    }
  }, [projectId, JSON.stringify(filters)])

  useEffect(() => { fetchTasks() }, [fetchTasks])

  const createTask = async (taskData) => {
    const created = await tasksApi.create(taskData)
    fetchTasks()
    return created
  }

  const updateTask = async (id, taskData) => {
    const updated = await tasksApi.update(id, taskData)
    setData(prev => ({ ...prev, items: prev.items.map(t => t.id === id ? updated : t) }))
    return updated
  }

  const updateStatus = async (id, status) => {
    const updated = await tasksApi.updateStatus(id, status)
    setData(prev => ({ ...prev, items: prev.items.map(t => t.id === id ? updated : t) }))
    return updated
  }

  const deleteTask = async (id) => {
    await tasksApi.remove(id)
    fetchTasks()
  }

  return { ...data, loading, error, refetch: fetchTasks, createTask, updateTask, updateStatus, deleteTask }
}
