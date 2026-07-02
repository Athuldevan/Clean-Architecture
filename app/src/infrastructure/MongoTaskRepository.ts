import type Task from "../Entities/task.js";
import type { ITaskRepository } from "../interfaces/task/task.js";
import { TaskModel } from "./task.model.js";

export default class MongoTaskRepository implements ITaskRepository {
  async create(task: Task): Promise<Task> {
    const newTask = await TaskModel.create(task);
    return newTask;
  }

  async listAll(): Promise<Task[]> {
    const tasks = await TaskModel.find({});
    return tasks;
  }

  async findById(_id: string): Promise<Task | undefined> {
    const task = await TaskModel.findById(_id);
    if (!task) throw new Error("Task not found");
    return task;
  }

  async delete(_id: string): Promise<boolean> {
    const task = await TaskModel.findById(_id);
    if (!task) {
      throw new Error("Task not found");
    }
    await TaskModel.findByIdAndDelete(_id);
    return true;
  }

  async  updateTask(_id:string, body:Partial<Task>): Promise<Task> {
    const task = await TaskModel.findByIdAndUpdate(_id, body, { new: true });
    if (!task) throw new Error("Task not found");
    return task;
  }
}
