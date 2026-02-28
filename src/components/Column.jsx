import { useState, useRef } from 'react'
import TaskCard from './TaskCard'
import '../styles/Column.css'

const COLUMN_COLORS = [
  '#6c8aff', '#f4a261', '#2ec4b6', '#e84393', '#a78bfa', '#34d399',
]

export default function Column({
  column, tasks, colorIndex,
  onAddTask, onEditTask, onDeleteTask, onDeleteColumn, onRenameColumn,
  onDragStart, onDragEnd, onDrop,
  draggingTaskId,
}) {
  const [isDragOver, setIsDragOver] = useState(false)
  const color = COLUMN_COLORS[colorIndex % COLUMN_COLORS.length]
  const softBg = color + '1e'

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setIsDragOver(true)
  }

  const handleDragLeave = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragOver(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragOver(false)
    onDrop(column.id)
  }

  return (
    <div className="column">
      <div className="column-color-bar" style={{ background: color }} />

      <div className="column-header">
        <div className="column-header-left">
          <input
            className="column-title-input"
            value={column.title}
            onChange={e => onRenameColumn(column.id, e.target.value)}
            style={{ color }}
            spellCheck={false}
          />
          <span
            className="column-badge"
            style={{ background: softBg, color }}
          >
            {tasks.length}
          </span>
        </div>
        <div className="column-header-actions">
          <button className="column-action-btn delete" onClick={() => onDeleteColumn(column.id)} title="Delete column">
            <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>
          </button>
        </div>
      </div>

      <div
        className={`column-tasks${isDragOver ? ' drag-over' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            isDragging={draggingTaskId === task.id}
          />
        ))}
        {isDragOver && draggingTaskId && !tasks.find(t => t.id === draggingTaskId) && (
          <div className="column-drop-placeholder">Drop here</div>
        )}
      </div>

      <button className="btn-add-task" onClick={() => onAddTask(column.id)}>
        <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>
        Add task
      </button>
    </div>
  )
}
