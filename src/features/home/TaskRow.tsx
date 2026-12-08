import { Calendar } from "lucide-react";
import type { Task } from "./tasksApi";

function formatDue(value: string | null | undefined): string | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return undefined;
  return date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

export function TaskRow({ task }: { task: Task }) {
  const due = formatDue(task.dueDate);
  return (
    <li className="task-row">
      {due ? (
        <span className="task-due"><Calendar size={14} /> {due}</span>
      ) : null}
      <span className="task-title">{task.title}</span>
    </li>
  );
}
