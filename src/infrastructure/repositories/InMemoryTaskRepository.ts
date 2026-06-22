import { Task } from "../../domain/entities/Task";
import { TaskRepository } from "../../domain/repositories/TaskRepository";
import { TaskId } from "../../domain/value-objects/TaskId";

/**
 * InMemoryTaskRepository
 *
 * Implements the domain TaskRepository interface.
 * Storage is a process-local Map — good enough for boilerplate / dev.
 * Replace with a real DB-backed implementation (Postgres, Mongo, etc.)
 * by creating a new class that fulfills TaskRepository.
 */
export class InMemoryTaskRepository implements TaskRepository {
  private readonly store: Map<string, Task> = new Map();

  async save(task: Task): Promise<void> {
    this.store.set(task.id.toString(), task);
  }

  async findById(id: TaskId): Promise<Task | null> {
    return this.store.get(id.toString()) ?? null;
  }

  async findAll(): Promise<Task[]> {
    return Array.from(this.store.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );
  }

  async delete(id: TaskId): Promise<void> {
    this.store.delete(id.toString());
  }
}
