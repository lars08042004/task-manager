import { useCallback, useEffect, useState } from "react";
import {
  createTask,
  deleteTask,
  fetchTasks,
  updateTask,
} from "./api/tasks";
import { CreateTaskForm } from "./components/CreateTaskForm";
import { ConfirmDialog } from "./components/ConfirmDialog";
import { DashboardStats } from "./components/DashboardStats";
import { TaskList } from "./components/TaskList";
import type { CreateTaskInput, Task, TaskStatus } from "./types/task";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  const loadTasks = useCallback(async () => {
    setError(null);
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadTasks();
  }, [loadTasks]);

  async function handleCreate(input: CreateTaskInput) {
    setError(null);
    try {
      const task = await createTask(input);
      setTasks((current) => [task, ...current]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create task");
      throw err;
    }
  }

  async function handleStatusChange(id: number, status: TaskStatus) {
    setError(null);
    try {
      const updated = await updateTask(id, { status });
      setTasks((current) =>
        current.map((task) => (task.id === id ? updated : task))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update task");
    }
  }

  async function handleDelete(id: number) {
    setError(null);
    try {
      await deleteTask(id);
      setTasks((current) => current.filter((task) => task.id !== id));
      setTaskToDelete(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete task");
    }
  }

  function handleDeleteRequest(task: Task) {
    setTaskToDelete(task);
  }

  function handleDeleteCancel() {
    setTaskToDelete(null);
  }

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <p className="eyebrow">Task Manager</p>
          <h1>Stay organized, get things done</h1>
          <p className="subtitle">
            Create tasks, track progress, and mark them complete.
          </p>
        </div>
      </header>

      <main className="app-main">
        {error && <div className="alert alert-error">{error}</div>}
        <CreateTaskForm onCreate={handleCreate} />
        <DashboardStats tasks={tasks} loading={loading} />
        <TaskList
          tasks={tasks}
          loading={loading}
          onStatusChange={handleStatusChange}
          onDeleteRequest={handleDeleteRequest}
        />
      </main>

      {taskToDelete && (
        <ConfirmDialog
          title="Delete task?"
          message={`Are you sure you want to delete "${taskToDelete.title}"? This action cannot be undone.`}
          confirmLabel="Delete task"
          onConfirm={() => void handleDelete(taskToDelete.id)}
          onCancel={handleDeleteCancel}
        />
      )}
    </div>
  );
}
