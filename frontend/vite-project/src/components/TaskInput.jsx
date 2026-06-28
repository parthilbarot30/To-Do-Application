import { useState } from 'react';
import toast from 'react-hot-toast';

const TaskInput = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error('Task title cannot be empty.');
      return;
    }
    onAdd({ title: title.trim(), description: description.trim() });
    setTitle('');
    setDescription('');
    setExpanded(false);
  };

  return (
    <form onSubmit={handleSubmit} className="task-input-form">
      <div className="task-input-row">
        <input
          type="text"
          className="task-title-input"
          placeholder="Add a new task…"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setExpanded(true)}
          maxLength={200}
        />
        <button type="submit" className="btn-add" aria-label="Add task">+</button>
      </div>

      {expanded && (
        <textarea
          className="task-desc-input"
          placeholder="Add a description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          maxLength={1000}
        />
      )}
    </form>
  );
};

export default TaskInput;