import { randomUUID } from "crypto";
import Task from "../../Entities/task.js";
import type { ITaskRepository } from "../../interfaces/task/task.js";

export default class CreateTaskUseCase {
  constructor(private taskRepository: ITaskRepository) {}
  async execute(title: string): Promise<Task> {
    const newTask = new Task(title, false);
    return await this.taskRepository.create(newTask);
  }
}
