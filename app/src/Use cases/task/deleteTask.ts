import type { ITaskRepository } from "../../interfaces/task/task.js";

export default class DeleteTaskUseCase {
    constructor(private taskRepository: ITaskRepository) {}
    async execute(id: string): Promise<boolean> {
        const task = await this.taskRepository.findById(id);
        if (!task) {
            throw new Error("Task not found");
        }
        return await this.taskRepository.delete(id);
    }
}