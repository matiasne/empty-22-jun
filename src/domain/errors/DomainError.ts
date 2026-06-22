/**
 * Base class for all domain-level errors.
 * Allows interfaces to map domain errors → HTTP status codes
 * without leaking implementation details.
 */
export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class TaskNotFoundError extends DomainError {
  constructor(id: string) {
    super(`Task with id "${id}" was not found`);
  }
}
