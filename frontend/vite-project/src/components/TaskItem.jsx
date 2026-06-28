import { useState } from 'react';

const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(task.description || '');

  const handleSave = () => {
    if (!editTitle.trim()) return;
    onEdit(task._id, { title: editTitle.trim(), description: editDesc.trim() });
    setEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSave(); }
    if (e.key === 'Escape') { setEditing(false); setEditTitle(task.title); setEditDesc(task.description || ''); }
  };

  if (editing) {
    return (
      <li className="task-item task-item--editing">
        <input
          className="task-edit-title"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          maxLength={200}
        />
        <textarea
          className="task-edit-desc"
          value={editDesc}
          onChange={(e) => setEditDesc(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={2}
          placeholder="Description (optional)"
          maxLength={1000}
        />
        <div className="task-edit-actions">
          <button onClick={handleSave} className="btn-save">Save</button>
          <button onClick={() => { setEditing(false); setEditTitle(task.title); setEditDesc(task.description || ''); }} className="btn-cancel">Cancel</button>
        </div>
      </li>
    );
  }

  return (
    <li className={`task-item ${task.isCompleted ? 'task-item--done' : ''}`}>
      <button
        className="task-check"
        onClick={() => onToggle(task._id, task.isCompleted)}
        aria-label={task.isCompleted ? 'Mark incomplete' : 'Mark complete'}
      >
        {task.isCompleted ? '✓' : ''}
      </button>

      <div className="task-content" onDoubleClick={() => setEditing(true)}>
        <span className="task-title">{task.title}</span>
        {task.description && <span className="task-desc">{task.description}</span>}
      </div>

      <div className="task-actions">
        <button onClick={() => setEditing(true)} className="btn-icon" aria-label="Edit task">✏️</button>
        <button onClick={() => onDelete(task._id)} className="btn-icon btn-icon--danger" aria-label="Delete task">🗑</button>
      </div>
    </li>
  );
};

export default TaskItem;