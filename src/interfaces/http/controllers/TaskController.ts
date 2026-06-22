import { CompleteTaskUseCase } from "../../../application/use-cases/CompleteTaskUseCase";
import { CreateTaskUseCase } from "../../../application/use-cases/CreateTaskUseCase";
import { DeleteTaskUseCase } from "../../../application/use-cases/DeleteTaskUseCase";
import { ListTasksUseCase } from "../../../application/use-cases/ListTasksUseCase";

/**
 * TaskController
 *
 * HTTP adapter for Task use cases. Thin: validate input → call use case →
 * return a serialisable response with an appropriate status code.
 *
 * It depends only on application use cases (never on infrastructure).
 */
export class TaskController {
  constructor(
    private readonly createTask: CreateTaskUseCase,
    private readonly listTasks: ListTasksUseCase,
    private readonly completeTask: CompleteTaskUseCase,
    private readonly deleteTask: DeleteTaskUseCase,
  ) {}

  async list(): Promise<ControllerResult> {
    const tasks = await this.listTasks.execute();
    return { status: 200, body: { tasks } };
  }

  async create(body: unknown): Promise<ControllerResult> {
    if (!isCreateBody(body)) {
      return {
        status: 400,
        body: { error: "Body must be { title: string }" },
      };
    }
    try {
      const task = await this.createTask.execute({ title: body.title });
      return { status: 201, body: { task } };
    } catch (err) {
      return mapError(err);
    }
  }

  async complete(id: string): Promise<ControllerResult> {
    try {
      const task = await this.completeTask.execute({ id });
      return { status: 200, body: { task } };
    } catch (err) {
      return mapError(err);
    }
  }

  async remove(id: string): Promise<ControllerResult> {
    try {
      await this.deleteTask.execute({ id });
      return { status: 204, body: null };
    } catch (err) {
      return mapError(err);
    }
  }
}

export interface ControllerResult {
  status: number;
  body: unknown;
}

function isCreateBody(body: unknown): body is { title: string } {
  return (
    typeof body === "object" &&
    body !== null &&
    "title" in body &&
    typeof (body as { title: unknown }).title === "string"
  );
}

function mapError(err: unknown): ControllerResult {
  const message = err instanceof Error ? err.message : "Unknown error";
  const name = err instanceof Error ? err.name : "";

  if (name === "TaskNotFoundError") {
    return { status: 404, body: { error: message } };
  }
  // Anything else from the domain is treated as a validation problem
  return { status: 400, body: { error: message } };
}
