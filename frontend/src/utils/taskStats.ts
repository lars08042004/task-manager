import type { Task } from "../types/task";

export interface TaskStats {
  total: number;
  todo: number;
  inProgress: number;
  completed: number;
}

export function computeTaskStats(tasks: Task[]): TaskStats {
  return tasks.reduce(
    (stats, task) => {
      stats.total += 1;
      if (task.status === "TODO") stats.todo += 1;
      if (task.status === "IN_PROGRESS") stats.inProgress += 1;
      if (task.status === "DONE") stats.completed += 1;
      return stats;
    },
    { total: 0, todo: 0, inProgress: 0, completed: 0 }
  );
}
