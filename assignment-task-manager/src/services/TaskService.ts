import { injectable, inject } from "tsyringe";
import TaskRepository from "../repositories/TaskRepository";

@injectable()
class TaskService {
  constructor(@inject("TaskRepository") private taskRepo: TaskRepository) {}

  async createTask(data: any) {
    return this.taskRepo.createTask(data);
  }

  async getTasks(filter: any, sort: any) {
    return this.taskRepo.getTasks(filter, sort);
  }

  async getTaskById(id: string) {
    return this.taskRepo.getTaskById(id);
  }

  async updateTask(id: string, data: any) {
    return this.taskRepo.updateTask(id, data);
  }

  async deleteTask(id: string) {
    return this.taskRepo.deleteTask(id);
  }

  async countByCategory() {
    return this.taskRepo.countByCategory();
  }
}

export default TaskService;
