/**
 * TaskList — presentational React component.
 *
 * Receives DTOs from a use case (via a server component) and renders them.
 * Contains zero business logic.
 */
interface TaskDTO {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  completedAt: string | null;
}

interface TaskListProps {
  tasks: TaskDTO[];
}

export function TaskList({ tasks }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <p className="text-sm text-gray-500 dark:text-gray-400">
        No tasks yet. Create one via{" "}
        <code className="rounded bg-gray-100 px-1 py-0.5 dark:bg-gray-800">
          POST /api/tasks
        </code>
        .
      </p>
    );
  }

  return (
    <ul className="divide-y divide-gray-200 rounded-lg border border-gray-200 dark:divide-gray-800 dark:border-gray-800">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex items-center justify-between gap-3 px-4 py-3"
        >
          <div className="min-w-0">
            <p
              className={`truncate text-sm font-medium ${
                task.completed
                  ? "text-gray-400 line-through dark:text-gray-500"
                  : "text-gray-900 dark:text-gray-100"
              }`}
            >
              {task.title}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Created {new Date(task.createdAt).toLocaleString()}
            </p>
          </div>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
              task.completed
                ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"
                : "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300"
            }`}
          >
            {task.completed ? "Completed" : "Open"}
          </span>
        </li>
      ))}
    </ul>
  );
}
