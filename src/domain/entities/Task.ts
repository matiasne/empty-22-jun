import { TaskId } from "../value-objects/TaskId";
import { TaskTitle } from "../value-objects/TaskTitle";

/**
 * Task — Entity
 *
 * Has identity (TaskId) and lifecycle (created → completed).
 * Protects its own invariants. Knows nothing about persistence.
 */
export class Task {
  private constructor(
    public readonly id: TaskId,
    private _title: TaskTitle,
    private _completed: boolean,
    public readonly createdAt: Date,
    private _completedAt: Date | null,
  ) {}

  static create(title: TaskTitle): Task {
    return new Task(TaskId.generate(), title, false, new Date(), null);
  }

  /**
   * Rehydrate an existing Task (e.g. from a repository).
   * Use only inside repository implementations.
   */
  static rehydrate(props: {
    id: TaskId;
    title: TaskTitle;
    completed: boolean;
    createdAt: Date;
    completedAt: Date | null;
  }): Task {
    return new Task(
      props.id,
      props.title,
      props.completed,
      props.createdAt,
      props.completedAt,
    );
  }

  get title(): TaskTitle {
    return this._title;
  }

  get completed(): boolean {
    return this._completed;
  }

  get completedAt(): Date | null {
    return this._completedAt;
  }

  rename(newTitle: TaskTitle): void {
    if (this._completed) {
      throw new Error("Cannot rename a completed task");
    }
    this._title = newTitle;
  }

  markCompleted(): void {
    if (this._completed) {
      throw new Error("Task is already completed");
    }
    this._completed = true;
    this._completedAt = new Date();
  }

  reopen(): void {
    if (!this._completed) {
      throw new Error("Task is not completed");
    }
    this._completed = false;
    this._completedAt = null;
  }
}
