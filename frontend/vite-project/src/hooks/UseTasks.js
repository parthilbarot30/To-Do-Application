import { useState, useEffect, useCallback } from 'react';
import { taskAPI } from '/src/api';
import toast from 'react-hot-toast';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = useCallback(async () => {
    try {
      const { data } = await taskAPI.getAll();
      setTasks(data.data);
    } catch {
      toast.error('Failed to load tasks.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const addTask = useCallback(async ({ title, description }) => {
    // Optimistic: create temp task immediately
    const tempId = `temp_${Date.now()}`;
    const tempTask = { _id: tempId, title, description, isCompleted: false, createdAt: new Date() };
    setTasks((prev) => [tempTask, ...prev]);

    try {
      const { data } = await taskAPI.create({ title, description });
      setTasks((prev) => prev.map((t) => (t._id === tempId ? data.data : t)));
      toast.success('Task added.');
    } catch (err) {
      setTasks((prev) => prev.filter((t) => t._id !== tempId));
      toast.error(err.response?.data?.message || 'Could not add task.');
    }
  }, []);

  const toggleTask = useCallback(async (id, currentStatus) => {
    // Optimistic toggle
    setTasks((prev) =>
      prev.map((t) => (t._id === id ? { ...t, isCompleted: !currentStatus } : t))
    );
    try {
      await taskAPI.update(id, { isCompleted: !currentStatus });
    } catch {
      setTasks((prev) =>
        prev.map((t) => (t._id === id ? { ...t, isCompleted: currentStatus } : t))
      );
      toast.error('Could not update task.');
    }
  }, []);

  const editTask = useCallback(async (id, updates) => {
    const original = tasks.find((t) => t._id === id);
    setTasks((prev) => prev.map((t) => (t._id === id ? { ...t, ...updates } : t)));

    try {
      await taskAPI.update(id, updates);
      toast.success('Task updated.');
    } catch {
      setTasks((prev) => prev.map((t) => (t._id === id ? original : t)));
      toast.error('Could not update task.');
    }
  }, [tasks]);

  const removeTask = useCallback(async (id) => {
    const snapshot = tasks;
    setTasks((prev) => prev.filter((t) => t._id !== id));

    try {
      await taskAPI.delete(id);
      toast.success('Task deleted.');
    } catch {
      setTasks(snapshot);
      toast.error('Could not delete task.');
    }
  }, [tasks]);

  return { tasks, loading, addTask, toggleTask, editTask, removeTask };
};