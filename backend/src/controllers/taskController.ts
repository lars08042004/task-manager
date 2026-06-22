import type { Request, Response } from "express";
import { taskService } from "../services/taskService.js";

export class TaskController {
  getAll(_req: Request, res: Response): void {
    const tasks = taskService.getAllTasks();
    res.json(tasks);
  }

  create(req: Request, res: Response): void {
    try {
      const task = taskService.createTask(req.body);
      res.status(201).json(task);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to create task";
      res.status(400).json({ error: message });
    }
  }

  update(req: Request, res: Response): void {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      res.status(400).json({ error: "Invalid task id" });
      return;
    }

    try {
      const task = taskService.updateTask(id, req.body);
      if (!task) {
        res.status(404).json({ error: "Task not found" });
        return;
      }

      res.json(task);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to update task";
      res.status(400).json({ error: message });
    }
  }

  delete(req: Request, res: Response): void {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      res.status(400).json({ error: "Invalid task id" });
      return;
    }

    const deleted = taskService.deleteTask(id);
    if (!deleted) {
      res.status(404).json({ error: "Task not found" });
      return;
    }

    res.status(204).send();
  }
}

export const taskController = new TaskController();
