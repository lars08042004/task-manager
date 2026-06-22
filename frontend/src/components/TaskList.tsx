import { useMemo, useState } from "react";
import type { Task, TaskStatus } from "../types/task";
import { filterTasksByTitle } from "../utils/filterTasks";
import { TaskItem } from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
  loading: boolean;
  onStatusChange: (id: number, status: TaskStatus) => Promise<void>;
  onDeleteRequest: (task: Task) => void;
}

export function TaskList({
  tasks,
  loading,
  onStatusChange,
  onDeleteRequest,
}: TaskListProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTasks = useMemo(
    () => filterTasksByTitle(tasks, searchQuery),
    [tasks, searchQuery]
  );

  const hasSearchQuery = searchQuery.trim().length > 0;

  if (loading) {
    return (
      <section className="card task-list">
        <p className="empty-state">Loading tasks...</p>
      </section>
    );
  }

  return (
    <section className="card task-list">
      <div className="list-header">
        <h2>Your tasks</h2>
        <span className="task-count">
          {hasSearchQuery
            ? `${filteredTasks.length} of ${tasks.length}`
            : `${tasks.length} total`}
        </span>
      </div>

      <div className="search-field">
        <label htmlFor="task-search">Search by title</label>
        <input
          id="task-search"
          type="search"
          placeholder="Filter tasks by title..."
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
      </div>

      {tasks.length === 0 ? (
        <p className="empty-state">
          No tasks yet. Create your first one above.
        </p>
      ) : filteredTasks.length === 0 ? (
        <p className="empty-state">
          No tasks match &ldquo;{searchQuery.trim()}&rdquo;.
        </p>
      ) : (
        <div className="task-grid">
          {filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onStatusChange={onStatusChange}
              onDeleteRequest={onDeleteRequest}
            />
          ))}
        </div>
      )}
    </section>
  );
}
