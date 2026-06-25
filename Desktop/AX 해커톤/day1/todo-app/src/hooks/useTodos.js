import { useState, useEffect, useCallback } from 'react'
import { todoService } from '../services/todoService'

export function useTodos() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true)
      const data = await todoService.getAll()
      setTodos(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchTodos()
  }, [fetchTodos])

  const addTodo = async (text) => {
    if (!text.trim()) return
    try {
      const newTodo = await todoService.create(text.trim())
      setTodos((prev) => [newTodo, ...prev])
    } catch (e) {
      setError(e.message)
    }
  }

  const toggleTodo = async (id) => {
    const todo = todos.find((t) => t.id === id)
    if (!todo) return
    try {
      const updated = await todoService.update(id, { completed: !todo.completed })
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)))
    } catch (e) {
      setError(e.message)
    }
  }

  const deleteTodo = async (id) => {
    try {
      await todoService.remove(id)
      setTodos((prev) => prev.filter((t) => t.id !== id))
    } catch (e) {
      setError(e.message)
    }
  }

  const editTodo = async (id, text) => {
    if (!text.trim()) return
    try {
      const updated = await todoService.update(id, { text: text.trim() })
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)))
    } catch (e) {
      setError(e.message)
    }
  }

  return { todos, loading, error, addTodo, toggleTodo, deleteTodo, editTodo }
}
