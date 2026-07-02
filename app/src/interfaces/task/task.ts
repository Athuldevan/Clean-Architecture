import type Task from "../../Entities/task.js";

export interface ITaskRepository {
  create(task: Task): Promise<Task>;
  listAll(): Promise<Task[]>;
  findById(id: string): Promise<Task | undefined>;
  delete(id: string): Promise<boolean>;
  updateTask(id:string, body:Partial<Task>):Promise<Task>;
}