import { TaskRepository } from "../../domain/repositories/TaskRepository";
import { TaskDTO } from "../dtos/TaskDTO";
import { TaskMapper } from "../mappers/TaskMapper";

/**
 * ListTasksUseCase — returns all tasks as DTOs.
 */
export class ListTasksUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(): Promise<TaskDTO[]> {
    const tasks = await this.taskRepository.findAll();
    return tasks.map(TaskMapper.toDTO);
  }
}
