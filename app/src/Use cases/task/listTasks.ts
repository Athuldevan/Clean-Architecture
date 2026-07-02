import type Task from "../../Entities/task.js";
import type { ITaskRepository } from "../../interfaces/task/task.js";

export default class ListTaskUseCase {
  constructor(private taskRepository: ITaskRepository) {}
  async execute(): Promise<Task[]> {
    return await this.taskRepository.listAll();
  }
}
