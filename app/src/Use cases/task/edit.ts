import type Task from "../../Entities/task.js";
import type { ITaskRepository } from "../../interfaces/task/task.js";


export default class EditTaskUseCase {
  constructor(private taskRepository: ITaskRepository) {}

  async execute(id: string, body: Partial<Task>): Promise<Task> {
    return await this.taskRepository.updateTask(id, body);
  }
}
