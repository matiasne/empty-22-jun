import { NextRequest, NextResponse } from "next/server";

import { container } from "@infrastructure/container";
import { TaskController } from "@interfaces/http/controllers/TaskController";

/**
 * Next.js route handler — thin bootstrap that wires the container into the
 * interface-layer controller. No business logic lives here.
 */
const controller = new TaskController(
  container.createTask,
  container.listTasks,
  container.completeTask,
  container.deleteTask,
);

export async function GET() {
  const result = await controller.list();
  return NextResponse.json(result.body, { status: result.status });
}

export async function POST(req: NextRequest) {
  let body: unknown = null;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 },
    );
  }
  const result = await controller.create(body);
  return NextResponse.json(result.body, { status: result.status });
}
