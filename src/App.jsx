import { useState, useMemo } from 'react'
import { useTodos } from './hooks/useTodos'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import TodoFilter from './components/TodoFilter'
import './App.css'

function App() {
  const { todos, loading, error, addTodo, toggleTodo, deleteTodo, editTodo } = useTodos()
  const [filter, setFilter] = useState('all')

  const filtered = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed)
    if (filter === 'completed') return todos.filter((t) => t.completed)
    return todos
  }, [todos, filter])

  const stats = useMemo(() => ({
    total: todos.length,
    completed: todos.filter((t) => t.completed).length,
    active: todos.filter((t) => !t.completed).length,
  }), [todos])

  return (
    <div className="app">
      <div className="card">
        <h1 className="title">Todo App</h1>

        {error && <div className="error-banner">{error}</div>}

        <TodoInput onAdd={addTodo} />

        <div className="stats">
          <span>전체 {stats.total}</span>
          <span>미완료 {stats.active}</span>
          <span>완료 {stats.completed}</span>
        </div>

        <TodoFilter current={filter} onChange={setFilter} />

        {loading ? (
          <p className="loading">불러오는 중...</p>
        ) : (
          <TodoList
            todos={filtered}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        )}
      </div>
    </div>
  )
}

export default App
