import type { Task } from "../types/task";

export function filterTasksByTitle(tasks: Task[], query: string): Task[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return tasks;
  }

  return tasks.filter((task) =>
    task.title.toLowerCase().includes(normalized)
  );
}
