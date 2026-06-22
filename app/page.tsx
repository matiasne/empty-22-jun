import { container } from "@infrastructure/container";
import { TaskList } from "@interfaces/web/components/TaskList";

/**
 * Home page (server component).
 *
 * This file lives inside Next.js's mandatory `app/` directory.
 * It acts as a thin bootstrap: it pulls a use case out of the composition
 * root and passes its DTO output to a presentational component from the
 * interfaces layer. No business logic here.
 */
export default async function HomePage() {
  const tasks = await container.listTasks.execute();

  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">rr2</h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Next.js + TypeScript + Tailwind, structured with Clean Architecture.
        </p>
      </header>

      <section className="mb-10">
        <h2 className="mb-3 text-lg font-semibold">Tasks</h2>
        <TaskList tasks={tasks} />
      </section>

      <section className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="mb-2 font-semibold">Try the API</h2>
        <pre className="overflow-x-auto whitespace-pre-wrap break-words text-xs leading-relaxed text-gray-700 dark:text-gray-300">
{`# create a task
curl -X POST http://localhost:3000/api/tasks \\
  -H "content-type: application/json" \\
  -d '{"title":"Read the CLAUDE.md files"}'

# list tasks
curl http://localhost:3000/api/tasks

# complete
curl -X POST http://localhost:3000/api/tasks/<id>/complete

# delete
curl -X DELETE http://localhost:3000/api/tasks/<id>`}
        </pre>
      </section>
    </main>
  );
}
