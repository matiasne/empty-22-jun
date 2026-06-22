import { NextResponse } from "next/server";

import { container } from "@infrastructure/container";
import { TaskController } from "@interfaces/http/controllers/TaskController";

const controller = new TaskController(
  container.createTask,
  container.listTasks,
  container.completeTask,
  container.deleteTask,
);

export async function POST(
  _req: Request,
  { params }: { params: { id: string } },
) {
  const result = await controller.complete(params.id);
  return NextResponse.json(result.body, { status: result.status });
}
