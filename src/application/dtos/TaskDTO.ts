/**
 * TaskDTO — Data Transfer Object
 *
 * Plain shape returned by use cases. Never expose domain entities directly.
 */
export interface TaskDTO {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  completedAt: string | null;
}

export interface CreateTaskInput {
  title: string;
}

export interface CompleteTaskInput {
  id: string;
}

export interface DeleteTaskInput {
  id: string;
}

export interface GetTaskInput {
  id: string;
}
