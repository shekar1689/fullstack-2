import { Request, Response } from "express";
import { container } from "tsyringe";
import TaskService from "../services/TaskService";

class TaskController {
  static async createTask(req: Request, res: Response) {
    const taskService = container.resolve(TaskService);
    const task = await taskService.createTask(req.body);
    res.status(201).json(task);
  }

  static async getTasks(req: Request, res: Response) {
    const taskService = container.resolve(TaskService);
    const { status, category, sorted } = req.query;
    const filter: any = {};
    if (status) filter.status = status;
    if (category) filter.category = category;
    const sort = sorted === "asc" ? { dueDate: 1 } : { dueDate: -1 };
    const tasks = await taskService.getTasks(filter, sort);
    res.json(tasks);
  }

  static async getTaskById(req: Request, res: Response) {
    const taskService = container.resolve(TaskService);
    const task = await taskService.getTaskById(req.params.id);
    res.json(task);
  }

  static async updateTask(req: Request, res: Response) {
    const taskService = container.resolve(TaskService);
    const task = await taskService.updateTask(req.params.id, req.body);
    res.json(task);
  }

  static async deleteTask(req: Request, res: Response) {
    const taskService = container.resolve(TaskService);
    await taskService.deleteTask(req.params.id);
    res.json({ message: "Task deleted" });
  }

  static async countByCategory(req: Request, res: Response) {
    const taskService = container.resolve(TaskService);
    const counts = await taskService.countByCategory();
    res.json(counts);
  }
}

export default TaskController;
