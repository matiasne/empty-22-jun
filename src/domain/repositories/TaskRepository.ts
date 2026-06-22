import { Task } from "../entities/Task";
import { TaskId } from "../value-objects/TaskId";

/**
 * TaskRepository — Repository Interface
 *
 * Describes WHAT the application needs (not HOW).
 * Implementations live in src/infrastructure/.
 */
export interface TaskRepository {
  save(task: Task): Promise<void>;
  findById(id: TaskId): Promise<Task | null>;
  findAll(): Promise<Task[]>;
  delete(id: TaskId): Promise<void>;
}
