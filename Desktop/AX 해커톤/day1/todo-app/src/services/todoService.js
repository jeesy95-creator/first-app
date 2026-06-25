// Supabase 연결 전 로컬 스토리지 기반 서비스
// 추후 Supabase로 교체할 때 이 파일만 수정하면 됩니다

let nextId = Date.now()

export const todoService = {
  async getAll() {
    const stored = localStorage.getItem('todos')
    return stored ? JSON.parse(stored) : []
  },

  async create(text) {
    const todos = await this.getAll()
    const newTodo = {
      id: nextId++,
      text,
      completed: false,
      created_at: new Date().toISOString(),
    }
    const updated = [newTodo, ...todos]
    localStorage.setItem('todos', JSON.stringify(updated))
    return newTodo
  },

  async update(id, changes) {
    const todos = await this.getAll()
    const updated = todos.map((t) => (t.id === id ? { ...t, ...changes } : t))
    localStorage.setItem('todos', JSON.stringify(updated))
    return updated.find((t) => t.id === id)
  },

  async remove(id) {
    const todos = await this.getAll()
    const updated = todos.filter((t) => t.id !== id)
    localStorage.setItem('todos', JSON.stringify(updated))
  },
}

/* Supabase 전환 시 아래처럼 교체:
import { supabase } from './supabaseClient'

export const todoService = {
  async getAll() {
    const { data, error } = await supabase.from('todos').select('*').order('created_at', { ascending: false })
    if (error) throw error
    return data
  },
  async create(text) {
    const { data, error } = await supabase.from('todos').insert({ text, completed: false }).select().single()
    if (error) throw error
    return data
  },
  async update(id, changes) {
    const { data, error } = await supabase.from('todos').update(changes).eq('id', id).select().single()
    if (error) throw error
    return data
  },
  async remove(id) {
    const { error } = await supabase.from('todos').delete().eq('id', id)
    if (error) throw error
  },
}
*/
