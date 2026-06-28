import TaskItem from './TaskItem';

const TaskList = ({ tasks, loading, onToggle, onEdit, onDelete, filter }) => {
  if (loading) {
    return (
      <div className="task-list-state">
        {[1, 2, 3].map((i) => (
          <div key={i} className="skeleton-row" />
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    const emptyMessages = {
      all: { icon: '📋', text: 'No tasks yet. Add one above to get started.' },
      active: { icon: '🎉', text: 'No active tasks — you\'re all caught up!' },
      completed: { icon: '⏳', text: 'No completed tasks yet. Keep going!' },
    };
    const msg = emptyMessages[filter] || emptyMessages.all;

    return (
      <div className="task-list-empty">
        <span className="empty-icon">{msg.icon}</span>
        <p>{msg.text}</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};

export default TaskList;