import { CompleteTaskUseCase } from "../application/use-cases/CompleteTaskUseCase";
import { CreateTaskUseCase } from "../application/use-cases/CreateTaskUseCase";
import { DeleteTaskUseCase } from "../application/use-cases/DeleteTaskUseCase";
import { ListTasksUseCase } from "../application/use-cases/ListTasksUseCase";
import { InMemoryTaskRepository } from "./repositories/InMemoryTaskRepository";

/**
 * Composition Root
 *
 * The ONE place where concrete implementations are wired into use cases.
 * Interfaces (controllers / route handlers) import use cases from here.
 *
 * Note: a module-level singleton repository is used so that data persists
 * across requests within a single Node.js process (suitable for dev only).
 */
const taskRepository = new InMemoryTaskRepository();

export const container = {
  createTask: new CreateTaskUseCase(taskRepository),
  listTasks: new ListTasksUseCase(taskRepository),
  completeTask: new CompleteTaskUseCase(taskRepository),
  deleteTask: new DeleteTaskUseCase(taskRepository),
} as const;

export type Container = typeof container;
