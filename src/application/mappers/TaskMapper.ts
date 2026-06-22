import { Task } from "../../domain/entities/Task";
import { TaskDTO } from "../dtos/TaskDTO";

/**
 * TaskMapper — converts domain Task ↔ TaskDTO.
 * Lives in application because it is a cross-cutting use case concern.
 */
export class TaskMapper {
  static toDTO(task: Task): TaskDTO {
    return {
      id: task.id.toString(),
      title: task.title.toString(),
      completed: task.completed,
      createdAt: task.createdAt.toISOString(),
      completedAt: task.completedAt ? task.completedAt.toISOString() : null,
    };
  }
}
