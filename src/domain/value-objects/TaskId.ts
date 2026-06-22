/**
 * TaskId — Value Object
 *
 * Immutable identifier for a Task. Equality is by value.
 * Encapsulates invariants for what makes a valid id.
 */
export class TaskId {
  private readonly value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error("TaskId cannot be empty");
    }
    this.value = value;
  }

  toString(): string {
    return this.value;
  }

  equals(other: TaskId): boolean {
    return this.value === other.value;
  }

  static generate(): TaskId {
    // Native crypto via globalThis to keep domain free of imports
    const cryptoObj = (globalThis as { crypto?: { randomUUID?: () => string } })
      .crypto;
    const id =
      cryptoObj && typeof cryptoObj.randomUUID === "function"
        ? cryptoObj.randomUUID()
        : `task_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
    return new TaskId(id);
  }
}
