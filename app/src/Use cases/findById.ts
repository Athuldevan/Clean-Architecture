import type Task from "../Entities/task.js";

export default class FindByIdUseCase {
  constructor(private taskRepository: any) {}
  async execute(id: string): Promise<Task> {
    return await this.taskRepository.findById(id);
  }
}
