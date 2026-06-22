import type { Task, TaskStatus } from "../types/task";
import { STATUS_LABELS, TASK_STATUSES } from "../types/task";

interface TaskItemProps {
  task: Task;
  onStatusChange: (id: number, status: TaskStatus) => Promise<void>;
  onDeleteRequest: (task: Task) => void;
}

export function TaskItem({
  task,
  onStatusChange,
  onDeleteRequest,
}: TaskItemProps) {
  return (
    <article className={`task-item status-${task.status.toLowerCase()}`}>
      <div className="task-content">
        <div className="task-header">
          <h3>{task.title}</h3>
          <span className={`status-badge status-${task.status.toLowerCase()}`}>
            {STATUS_LABELS[task.status]}
          </span>
        </div>
        {task.description && (
          <p className="task-description">{task.description}</p>
        )}
      </div>
      <div className="task-actions">
        <select
          value={task.status}
          onChange={(event) =>
            onStatusChange(task.id, event.target.value as TaskStatus)
          }
          aria-label={`Change status for ${task.title}`}
        >
          {TASK_STATUSES.map((status) => (
            <option key={status} value={status}>
              {STATUS_LABELS[status]}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => onDeleteRequest(task)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
