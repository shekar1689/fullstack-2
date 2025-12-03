import Task from "../models/Task";

class TaskRepository {
  async createTask(data: any) {
    return await Task.create(data);
  }

  async getTasks(filter: any, sort: any) {
    return await Task.find(filter).sort(sort);
  }

  async getTaskById(id: string) {
    return await Task.findById(id);
  }

  async updateTask(id: string, data: any) {
    return await Task.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteTask(id: string) {
    return await Task.findByIdAndDelete(id);
  }

  async countByCategory() {
    return await Task.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
    ]);
  }
}

export default TaskRepository;
