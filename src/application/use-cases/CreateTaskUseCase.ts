import { Task } from "../../domain/entities/Task";
import { TaskRepository } from "../../domain/repositories/TaskRepository";
import { TaskTitle } from "../../domain/value-objects/TaskTitle";
import { CreateTaskInput, TaskDTO } from "../dtos/TaskDTO";
import { TaskMapper } from "../mappers/TaskMapper";

/**
 * CreateTaskUseCase
 *
 * Orchestrates creation of a new Task. Knows nothing about HTTP or DB.
 */
export class CreateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(input: CreateTaskInput): Promise<TaskDTO> {
    const title = new TaskTitle(input.title);
    const task = Task.create(title);
    await this.taskRepository.save(task);
    return TaskMapper.toDTO(task);
  }
}
