import { Pencil, Trash2 } from 'lucide-react';
import { Task } from '@/types/kanban';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onDragStart: (e: React.DragEvent, task: Task) => void;
}

const priorityClasses: Record<string, string> = {
  Low: 'text-priority-low',
  Medium: 'text-priority-medium',
  High: 'text-priority-high',
};

function getDeadlineStatus(task: Task): 'overdue' | 'completed' | null {
  if (!task.deadline) return null;
  const now = new Date();
  const dl = new Date(task.deadline);
  if (task.columnId === 'done') return 'completed';
  if (dl < now) return 'overdue';
  return null;
}

const TaskCard = ({ task, onEdit, onDelete, onDragStart }: TaskCardProps) => {
  const deadlineStatus = getDeadlineStatus(task);

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task)}
      className="group cursor-grab rounded-lg border border-border bg-task-card p-3.5"
    >
      <div className="mb-1.5 flex items-start justify-between gap-2">
        <h3
  className={
    task.columnId === "done"
      ? "text-sm font-medium leading-snug text-foreground line-through opacity-60"
      : "text-sm font-medium leading-snug text-foreground"
  }
>
  {task.title}
</h3>
        <div className="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            onClick={() => onEdit(task)}
            className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <Pencil className="h-3 w-3" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="rounded p-1 text-muted-foreground hover:bg-destructive/20 hover:text-destructive"
          >
            <Trash2 className="h-3 w-3" />
          </button>
        </div>
      </div>
      {task.description && (
        <p className="mb-2 font-serif text-xs leading-relaxed text-muted-foreground line-clamp-2">{task.description}</p>
      )}
      <div className="flex items-center gap-2">
        <span className={`text-[11px] font-medium ${priorityClasses[task.priority]}`}>{task.priority}</span>
        {task.deadline && (
          <span
            className={`text-[11px] ${
              deadlineStatus === 'overdue' ? 'text-priority-high' : deadlineStatus === 'completed' ? 'text-priority-low' : 'text-muted-foreground'
            }`}
          >
            {new Date(task.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
