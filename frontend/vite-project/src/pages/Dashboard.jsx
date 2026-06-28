import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../hooks/useTasks';
import TaskInput from '../components/TaskInput';
import TaskList from '../components/TaskList';
import FilterBar from '../components/FilterBar';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { tasks, loading, addTask, toggleTask, editTask, removeTask } = useTasks();
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'completed'

  const filtered = tasks.filter((t) => {
    if (filter === 'active') return !t.isCompleted;
    if (filter === 'completed') return t.isCompleted;
    return true;
  });

  const completedCount = tasks.filter((t) => t.isCompleted).length;

  return (
    <div className="dashboard">
      <header className="dash-header">
        <div className="dash-logo">✓ doIt</div>
        <div className="dash-user">
          <span>Hi, {user?.username}</span>
          <button onClick={logout} className="btn-logout">Sign out</button>
        </div>
      </header>

      <main className="dash-main">
        <div className="dash-summary">
          <h2>Your tasks</h2>
          <span className="summary-badge">
            {completedCount} / {tasks.length} done
          </span>
        </div>

        <TaskInput onAdd={addTask} />

        <FilterBar current={filter} onChange={setFilter} counts={{
          all: tasks.length,
          active: tasks.length - completedCount,
          completed: completedCount,
        }} />

        <TaskList
          tasks={filtered}
          loading={loading}
          onToggle={toggleTask}
          onEdit={editTask}
          onDelete={removeTask}
          filter={filter}
        />
      </main>
    </div>
  );
};

export default Dashboard;