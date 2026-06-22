import { TaskNotFoundError } from "../../domain/errors/DomainError";
import { TaskRepository } from "../../domain/repositories/TaskRepository";
import { TaskId } from "../../domain/value-objects/TaskId";
import { CompleteTaskInput, TaskDTO } from "../dtos/TaskDTO";
import { TaskMapper } from "../mappers/TaskMapper";

/**
 * CompleteTaskUseCase — marks a task as completed.
 */
export class CompleteTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(input: CompleteTaskInput): Promise<TaskDTO> {
    const id = new TaskId(input.id);
    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new TaskNotFoundError(input.id);
    }
    task.markCompleted();
    await this.taskRepository.save(task);
    return TaskMapper.toDTO(task);
  }
}
