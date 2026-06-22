/**
 * TaskTitle — Value Object
 *
 * Enforces invariants on what constitutes a valid task title.
 */
export class TaskTitle {
  static readonly MIN_LENGTH = 1;
  static readonly MAX_LENGTH = 200;

  private readonly value: string;

  constructor(value: string) {
    const trimmed = (value ?? "").trim();
    if (trimmed.length < TaskTitle.MIN_LENGTH) {
      throw new Error("Task title cannot be empty");
    }
    if (trimmed.length > TaskTitle.MAX_LENGTH) {
      throw new Error(
        `Task title cannot exceed ${TaskTitle.MAX_LENGTH} characters`,
      );
    }
    this.value = trimmed;
  }

  toString(): string {
    return this.value;
  }

  equals(other: TaskTitle): boolean {
    return this.value === other.value;
  }
}
