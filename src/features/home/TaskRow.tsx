import { Calendar, RotateCcw } from "lucide-react";
import type { Task } from "./tasksApi";

function formatDue(value: string | null | undefined): string | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return undefined;
  return date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

export function TaskRow({
  task,
  onToggle,
  pending,
  doneLabel
}: {
  task: Task;
  onToggle: () => void;
  pending?: boolean;
  doneLabel?: string;
}) {
  const due = formatDue(task.dueDate);
  return (
    <li className={`task-row${task.done ? " is-done" : ""}`}>
      <label className="task-check">
        <input
          className="ds-check"
          type="checkbox"
          checked={Boolean(task.done)}
          disabled={pending}
          onChange={onToggle}
          aria-label={task.done ? doneLabel : undefined}
        />
      </label>
      <span className="task-title">{task.title}</span>
      {due ? (
        <span className="task-due"><Calendar size={14} /> {due}</span>
      ) : null}
      {task.done ? <RotateCcw className="task-undo" size={14} /> : null}
    </li>
  );
}
