import { db } from "../database/db.js";
import type { CreateTaskInput, Task, TaskStatus, UpdateTaskInput } from "../types/task.js";

function mapRow(row: Record<string, unknown>): Task {
  return {
    id: Number(row.id),
    title: String(row.title),
    description: String(row.description),
    status: row.status as TaskStatus,
  };
}

export class TaskRepository {
  findAll(): Task[] {
    const rows = db
      .prepare("SELECT id, title, description, status FROM tasks ORDER BY id DESC")
      .all();

    return rows.map(mapRow);
  }

  findById(id: number): Task | null {
    const row = db
      .prepare("SELECT id, title, description, status FROM tasks WHERE id = ?")
      .get(id);

    return row ? mapRow(row) : null;
  }

  create(input: CreateTaskInput): Task {
    const result = db
      .prepare(
        "INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)"
      )
      .run(
        input.title,
        input.description ?? "",
        input.status ?? "TODO"
      );

    const task = this.findById(Number(result.lastInsertRowid));
    if (!task) {
      throw new Error("Failed to create task");
    }

    return task;
  }

  update(id: number, input: UpdateTaskInput): Task | null {
    const existing = this.findById(id);
    if (!existing) {
      return null;
    }

    const updated: Task = {
      id,
      title: input.title ?? existing.title,
      description: input.description ?? existing.description,
      status: input.status ?? existing.status,
    };

    db.prepare(
      "UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?"
    ).run(updated.title, updated.description, updated.status, id);

    return updated;
  }

  delete(id: number): boolean {
    const result = db.prepare("DELETE FROM tasks WHERE id = ?").run(id);
    return result.changes > 0;
  }
}

export const taskRepository = new TaskRepository();
