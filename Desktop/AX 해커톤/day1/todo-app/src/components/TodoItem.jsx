import { useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleEdit = () => {
    if (editing) {
      onEdit(todo.id, editText)
      setEditing(false)
    } else {
      setEditing(true)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleEdit()
    if (e.key === 'Escape') {
      setEditText(todo.text)
      setEditing(false)
    }
  }

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
      />

      {editing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          className="todo-edit-input"
        />
      ) : (
        <span className="todo-text" onDoubleClick={() => setEditing(true)}>
          {todo.text}
        </span>
      )}

      <div className="todo-actions">
        <button onClick={handleEdit} className="btn btn-sm">
          {editing ? '저장' : '수정'}
        </button>
        <button onClick={() => onDelete(todo.id)} className="btn btn-sm btn-danger">
          삭제
        </button>
      </div>
    </li>
  )
}
