import { Task, Column } from '@/types/kanban';
import TaskCard from './TaskCard';
import { useState } from 'react';

interface KanbanColumnProps {
  column: Column;
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onDrop: (taskId: string, columnId: Column['id']) => void;
  onDragStart: (e: React.DragEvent, task: Task) => void;
}

const KanbanColumn = ({ column, tasks, onEdit, onDelete, onDrop, onDragStart }: KanbanColumnProps) => {
  const [dragOver, setDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) onDrop(taskId, column.id);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      className={`flex w-full min-w-[280px] max-w-[360px] flex-1 flex-col rounded-xl border-t-2 bg-container p-3 transition-colors ${column.accentClass} ${
        dragOver ? 'ring-1 ring-highlight/40' : ''
      }`}
    >
      <div className="mb-3 flex items-center justify-between px-1">
        <h2 className="text-[13px] font-medium tracking-wide text-foreground">{column.title}</h2>
        <span className="text-[12px] font-normal text-muted-foreground">{tasks.length}</span>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto scrollbar-thin" style={{ maxHeight: 'calc(100vh - 200px)' }}>
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onDragStart={onDragStart}
          />
        ))}
        {tasks.length === 0 && (
          <p className="py-8 text-center text-xs text-muted-foreground/60">No tasks</p>
        )}
      </div>
    </div>
  );
};

export default KanbanColumn;
