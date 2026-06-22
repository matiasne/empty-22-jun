import { NextResponse } from "next/server";

import { container } from "@infrastructure/container";
import { TaskController } from "@interfaces/http/controllers/TaskController";

const controller = new TaskController(
  container.createTask,
  container.listTasks,
  container.completeTask,
  container.deleteTask,
);

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } },
) {
  const result = await controller.remove(params.id);
  if (result.status === 204) {
    return new NextResponse(null, { status: 204 });
  }
  return NextResponse.json(result.body, { status: result.status });
}
