import { useState, useEffect } from 'react'
import Column from './Column'
import { TaskModal, ConfirmModal } from './Modal'
import '../styles/Board.css'

const STORAGE_KEY = 'kanban_data_v1'

const DEFAULT_DATA = {
  columns: [
    { id: 'col-1', title: 'Backlog' },
    { id: 'col-2', title: 'In Progress' },
    { id: 'col-3', title: 'Review' },
    { id: 'col-4', title: 'Done' },
  ],
  tasks: [
    { id: 't-1', columnId: 'col-1', title: 'Research user requirements', description: 'Interview stakeholders and gather feedback for the new feature set.', priority: 'high', tags: ['research', 'ux'], createdAt: Date.now() },
    { id: 't-2', columnId: 'col-1', title: 'Set up project scaffolding', description: 'Initialize repo, CI/CD pipeline, and dev environments.', priority: 'medium', tags: ['devops'], createdAt: Date.now() },
    { id: 't-3', columnId: 'col-2', title: 'Design system components', description: 'Build reusable button, input, and card components.', priority: 'high', tags: ['design', 'ui'], createdAt: Date.now() },
    { id: 't-4', columnId: 'col-2', title: 'API integration', description: 'Connect frontend to REST endpoints with proper error handling.', priority: 'medium', tags: ['backend'], createdAt: Date.now() },
    { id: 't-5', columnId: 'col-3', title: 'Write unit tests', description: 'Achieve 80%+ coverage for core modules.', priority: 'medium', tags: ['testing'], createdAt: Date.now() },
    { id: 't-6', columnId: 'col-4', title: 'Deploy to staging', description: 'All checks passed.', priority: 'low', tags: ['devops'], createdAt: Date.now() },
  ],
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return DEFAULT_DATA
}

function saveData(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)) } catch {}
}

function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
}

export default function Board() {
  const [data, setData] = useState(loadData)
  const [modal, setModal] = useState(null)
  // { type: 'add', columnId } | { type: 'edit', task } | { type: 'confirmDeleteTask', taskId } | { type: 'confirmDeleteColumn', columnId }
  const [draggingTaskId, setDraggingTaskId] = useState(null)

  useEffect(() => saveData(data), [data])

  const totalTasks = data.tasks.length

  // Column actions
  const addColumn = () => {
    const col = { id: 'col-' + uid(), title: 'New Column' }
    setData(d => ({ ...d, columns: [...d.columns, col] }))
  }

  const deleteColumn = (colId) => {
    setData(d => ({
      columns: d.columns.filter(c => c.id !== colId),
      tasks: d.tasks.filter(t => t.columnId !== colId),
    }))
    setModal(null)
  }

  const renameColumn = (colId, title) => {
    setData(d => ({ ...d, columns: d.columns.map(c => c.id === colId ? { ...c, title } : c) }))
  }

  // Task actions
  const saveTask = (taskData) => {
    if (modal?.type === 'add') {
      const task = { id: 't-' + uid(), columnId: modal.columnId, createdAt: Date.now(), ...taskData }
      setData(d => ({ ...d, tasks: [...d.tasks, task] }))
    } else if (modal?.type === 'edit') {
      setData(d => ({ ...d, tasks: d.tasks.map(t => t.id === modal.task.id ? { ...t, ...taskData } : t) }))
    }
    setModal(null)
  }

  const deleteTask = (taskId) => {
    setData(d => ({ ...d, tasks: d.tasks.filter(t => t.id !== taskId) }))
    setModal(null)
  }

  // Drag & drop
  const handleDragStart = (taskId) => setDraggingTaskId(taskId)
  const handleDragEnd = () => setDraggingTaskId(null)

  const handleDrop = (targetColumnId) => {
    if (!draggingTaskId) return
    setData(d => ({
      ...d,
      tasks: d.tasks.map(t => t.id === draggingTaskId ? { ...t, columnId: targetColumnId } : t),
    }))
    setDraggingTaskId(null)
  }

  return (
    <div className="board-wrapper">
      {/* Header */}
      <header className="board-header">
        <div className="board-logo">
          <div className="board-logo-icon">
            <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="11" rx="1"/><rect x="13" y="3" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/></svg>
          </div>
          <span className="board-title">Kanban</span>
        </div>
        <div className="board-header-right">
          <span className="task-count">{totalTasks} task{totalTasks !== 1 ? 's' : ''}</span>
          <button className="btn-primary" onClick={addColumn}>
            <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>
            Add Column
          </button>
        </div>
      </header>

      {/* Columns */}
      <div className="board-columns-wrapper">
        <div className="board-columns">
          {data.columns.map((col, i) => (
            <Column
              key={col.id}
              column={col}
              colorIndex={i}
              tasks={data.tasks.filter(t => t.columnId === col.id)}
              onAddTask={(colId) => setModal({ type: 'add', columnId: colId })}
              onEditTask={(task) => setModal({ type: 'edit', task })}
              onDeleteTask={(taskId) => setModal({ type: 'confirmDeleteTask', taskId })}
              onDeleteColumn={(colId) => setModal({ type: 'confirmDeleteColumn', columnId: colId })}
              onRenameColumn={renameColumn}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              onDrop={handleDrop}
              draggingTaskId={draggingTaskId}
            />
          ))}
          <button className="btn-add-column" onClick={addColumn}>
            <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>
            New Column
          </button>
        </div>
      </div>

      {/* Modals */}
      {(modal?.type === 'add' || modal?.type === 'edit') && (
        <TaskModal
          task={modal.type === 'edit' ? modal.task : null}
          onSave={saveTask}
          onClose={() => setModal(null)}
        />
      )}
      {modal?.type === 'confirmDeleteTask' && (
        <ConfirmModal
          message="This task will be permanently deleted."
          onConfirm={() => deleteTask(modal.taskId)}
          onClose={() => setModal(null)}
        />
      )}
      {modal?.type === 'confirmDeleteColumn' && (
        <ConfirmModal
          message={`This column and all ${data.tasks.filter(t => t.columnId === modal.columnId).length} task(s) in it will be deleted.`}
          onConfirm={() => deleteColumn(modal.columnId)}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  )
}
