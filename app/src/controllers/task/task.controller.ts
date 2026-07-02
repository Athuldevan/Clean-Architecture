import type { Request, Response } from "express";
import type CreateTaskUseCase from "../../Use cases/task/create.js";
import type ListTaskUseCase from "../../Use cases/task/listTasks.js";
import type FindByIdUseCase from "../../Use cases/findById.js";
import type EditTaskUseCase from "../../Use cases/task/edit.js";

export default class TaskController {
  constructor(
    private createTaskUseCase: CreateTaskUseCase,
    private listAllTasksUseCase: ListTaskUseCase,
    private findByIdUseCase: FindByIdUseCase,
    private editTaskUseCase: EditTaskUseCase,
  ) {}

  async create(req: Request, res: Response): Promise<void> {
    try {
      const { title } = req.body;
      const task = await this.createTaskUseCase.execute(title);
      res.status(201).json(task);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const tasks = await this.listAllTasksUseCase.execute();
      res.status(200).json({
        status: "success",
        tasks: tasks || [],
      });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async findById(req: Request, res: Response): Promise<void> {
    const { id } = req.params as { id: string };
    const task = await this.findByIdUseCase.execute(id);
    if (!task) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.status(200).json(task);
  }

  async editTask(req: Request, res: Response): Promise<void> {
    const { id } = req.params as { id: string };
    const task = await this.editTaskUseCase.execute(id, req.body);
    res.status(200).json({
      status: "success",
      task: task || [],
    });
  }
}
