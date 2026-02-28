import { useEffect, useRef, useState } from 'react'
import '../styles/Modal.css'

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

export function TaskModal({ task, onSave, onClose }) {
  const [title, setTitle] = useState(task?.title || '')
  const [description, setDescription] = useState(task?.description || '')
  const [priority, setPriority] = useState(task?.priority || 'medium')
  const [tags, setTags] = useState(task?.tags || [])
  const [tagInput, setTagInput] = useState('')
  const titleRef = useRef()

  useEffect(() => {
    titleRef.current?.focus()
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  const handleTagKeyDown = (e) => {
    if ((e.key === 'Enter' || e.key === ',') && tagInput.trim()) {
      e.preventDefault()
      const newTag = tagInput.trim().replace(/,/g, '')
      if (newTag && !tags.includes(newTag)) {
        setTags([...tags, newTag])
      }
      setTagInput('')
    } else if (e.key === 'Backspace' && !tagInput && tags.length) {
      setTags(tags.slice(0, -1))
    }
  }

  const removeTag = (t) => setTags(tags.filter(x => x !== t))

  const handleSubmit = () => {
    if (!title.trim()) { titleRef.current?.focus(); return }
    onSave({ title: title.trim(), description: description.trim(), priority, tags })
  }

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{task ? 'Edit Task' : 'New Task'}</h2>
          <button className="modal-close" onClick={onClose}>
            <svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label className="form-label">Title *</label>
            <input
              ref={titleRef}
              className="form-input"
              placeholder="What needs to be done?"
              value={title}
              onChange={e => setTitle(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              placeholder="Add more details..."
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Priority</label>
            <select className="form-select" value={priority} onChange={e => setPriority(e.target.value)}>
              <option value="low">🟢 Low</option>
              <option value="medium">🟡 Medium</option>
              <option value="high">🔴 High</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Tags</label>
            <div className="tags-input-wrapper" onClick={() => document.getElementById('tag-input')?.focus()}>
              {tags.map(t => {
                const c = getTagColor(t)
                return (
                  <span className="tag-chip" key={t} style={{ background: c.bg, color: c.color }}>
                    {t}
                    <button className="tag-chip-remove" onClick={() => removeTag(t)}>×</button>
                  </span>
                )
              })}
              <input
                id="tag-input"
                className="tags-text-input"
                placeholder={tags.length ? '' : 'Add tags, press Enter...'}
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyDown}
              />
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn-submit" onClick={handleSubmit}>{task ? 'Save Changes' : 'Create Task'}</button>
        </div>
      </div>
    </div>
  )
}

export function ConfirmModal({ message, onConfirm, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-body confirm">
          <div className="confirm-icon">
            <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>
          </div>
          <h3>Delete this?</h3>
          <p>{message}</p>
        </div>
        <div className="modal-footer">
          <button className="btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn-danger" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  )
}
