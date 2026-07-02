import express from "express";
import TaskController from "../controllers/task/task.controller.js";
import MongoTaskRepository from "../infrastructure/MongoTaskRepository.js";
import CreateTaskUseCase from "../Use cases/task/create.js";
import ListTaskUseCase from "../Use cases/task/listTasks.js";
import FindByIdUseCase from "../Use cases/findById.js";
import EditTaskUseCase from "../Use cases/task/edit.js";

const router = express.Router();

const taskRepository = new MongoTaskRepository();
const createTaskUseCase = new CreateTaskUseCase(taskRepository);
const listTaskUseCase = new ListTaskUseCase(taskRepository);
const findByIdUseCase = new FindByIdUseCase(taskRepository);
const editTaskUseCase = new EditTaskUseCase(taskRepository);

const taskController = new TaskController(
  createTaskUseCase,
  listTaskUseCase,
  findByIdUseCase,
  editTaskUseCase,
);

router.route("/").get(taskController.getAll.bind(taskController)).post(taskController.create.bind(taskController));
router.route("/:id").get(taskController.findById.bind(taskController)).put(taskController.editTask.bind(taskController));



export default router;