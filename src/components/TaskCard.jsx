import '../styles/TaskCard.css'

const TAG_COLORS = [
  { bg: 'rgba(108,138,255,0.15)', color: '#6c8aff' },
  { bg: 'rgba(244,162,97,0.15)', color: '#f4a261' },
  { bg: 'rgba(46,196,182,0.15)', color: '#2ec4b6' },
  { bg: 'rgba(232,67,147,0.15)', color: '#e84393' },
  { bg: 'rgba(167,139,250,0.15)', color: '#a78bfa' },
  { bg: 'rgba(52,211,153,0.15)', color: '#34d399' },
]

function getTagColor(tag) {
  let hash = 0
  for (let c of tag) hash = (hash * 31 + c.charCodeAt(0)) & 0xffffffff
  return TAG_COLORS[Math.abs(hash) % TAG_COLORS.length]
}

export default function TaskCard({ task, onEdit, onDelete, onDragStart, onDragEnd, isDragging }) {
  return (
    <div
      className={`task-card${isDragging ? ' dragging' : ''}`}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = 'move'
        onDragStart(task.id)
        // slight delay so original stays visible briefly
        setTimeout(() => {}, 0)
      }}
      onDragEnd={onDragEnd}
    >
      <div className="task-card-top">
        <span className="task-card-title">{task.title}</span>
        <div className="task-card-actions">
          <button className="task-card-btn" onClick={() => onEdit(task)} title="Edit">
            <svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button className="task-card-btn delete" onClick={() => onDelete(task.id)} title="Delete">
            <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>
          </button>
        </div>
      </div>

      {task.description && (
        <p className="task-card-description">{task.description}</p>
      )}

      <div className="task-card-footer">
        <div className="task-card-tags">
          {task.tags?.map(t => {
            const c = getTagColor(t)
            return <span key={t} className="task-tag" style={{ background: c.bg, color: c.color }}>{t}</span>
          })}
        </div>
        {task.priority && (
          <span className={`task-card-priority ${task.priority}`}>
            <span className="priority-dot" />
            {task.priority}
          </span>
        )}
      </div>
    </div>
  )
}
