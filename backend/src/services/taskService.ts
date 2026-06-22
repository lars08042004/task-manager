import { taskRepository } from "../repositories/taskRepository.js";
import type { CreateTaskInput, Task, UpdateTaskInput } from "../types/task.js";
import { TASK_STATUSES } from "../types/task.js";

export class TaskService {
  getAllTasks(): Task[] {
    return taskRepository.findAll();
  }

  getTaskById(id: number): Task | null {
    return taskRepository.findById(id);
  }

  createTask(input: CreateTaskInput): Task {
    const title = input.title?.trim();
    if (!title) {
      throw new Error("Title is required");
    }

    if (input.status && !TASK_STATUSES.includes(input.status)) {
      throw new Error("Invalid status");
    }

    return taskRepository.create({
      title,
      description: input.description?.trim() ?? "",
      status: input.status ?? "TODO",
    });
  }

  updateTask(id: number, input: UpdateTaskInput): Task | null {
    if (input.title !== undefined && !input.title.trim()) {
      throw new Error("Title cannot be empty");
    }

    if (input.status && !TASK_STATUSES.includes(input.status)) {
      throw new Error("Invalid status");
    }

    const normalized: UpdateTaskInput = {
      ...input,
      title: input.title?.trim(),
      description: input.description?.trim(),
    };

    return taskRepository.update(id, normalized);
  }

  deleteTask(id: number): boolean {
    return taskRepository.delete(id);
  }
}

export const taskService = new TaskService();
