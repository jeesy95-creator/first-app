const FILTERS = [
  { key: 'all', label: '전체' },
  { key: 'active', label: '미완료' },
  { key: 'completed', label: '완료' },
]

export default function TodoFilter({ current, onChange }) {
  return (
    <div className="todo-filter">
      {FILTERS.map((f) => (
        <button
          key={f.key}
          onClick={() => onChange(f.key)}
          className={`btn btn-filter ${current === f.key ? 'active' : ''}`}
        >
          {f.label}
        </button>
      ))}
    </div>
  )
}
