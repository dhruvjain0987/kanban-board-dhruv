import { useState, useCallback } from 'react';
import { Plus } from 'lucide-react';
import { Task, COLUMNS, ColumnId } from '@/types/kanban';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import Header from '@/components/kanban/Header';
import KanbanColumn from '@/components/kanban/KanbanColumn';
import TaskModal from '@/components/kanban/TaskModal';
import InsightsModal from '@/components/kanban/InsightsModal';
import StickyNotesPanel from '@/components/kanban/StickyNotes';

const Index = () => {
  const [tasks, setTasks] = useLocalStorage<Task[]>('kanban-tasks', []);
  const [isDark, setIsDark] = useLocalStorage('kanban-dark', false);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [insightsOpen, setInsightsOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const toggleTheme = useCallback(() => {
    setIsDark((prev: boolean) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      return next;
    });
  }, [setIsDark]);

  useState(() => {
    document.documentElement.classList.toggle('dark', isDark);
  });

  const handleSave = (data: Omit<Task, 'id' | 'createdAt'> & { id?: string }) => {
    if (data.id) {
      setTasks((prev) => prev.map((t) => (t.id === data.id ? { ...t, ...data } as Task : t)));
    } else {
      const newTask: Task = { ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
      setTasks((prev) => [...prev, newTask]);
    }
  };

  const handleDelete = (id: string) => setTasks((prev) => prev.filter((t) => t.id !== id));

  const handleDrop = (taskId: string, columnId: ColumnId) => {
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, columnId } : t)));
  };

  const handleDragStart = (e: React.DragEvent, task: Task) => {
    e.dataTransfer.setData('taskId', task.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const openEdit = (task: Task) => { setEditingTask(task); setTaskModalOpen(true); };
  const openCreate = () => { setEditingTask(null); setTaskModalOpen(true); };

  return (
    <div className="flex min-h-screen flex-col bg-background bg-dotted-grid">
      <Header isDark={isDark} onToggleTheme={toggleTheme} onOpenInsights={() => setInsightsOpen(true)} />

      <main className="mx-auto flex w-full max-w-5xl flex-1 gap-4 px-4 pb-24 pt-4 md:px-6">
        {COLUMNS.map((col) => (
          <KanbanColumn
            key={col.id}
            column={col}
            tasks={tasks.filter((t) => t.columnId === col.id)}
            onEdit={openEdit}
            onDelete={handleDelete}
            onDrop={handleDrop}
            onDragStart={handleDragStart}
          />
        ))}
      </main>

      <button onClick={openCreate} className="fixed bottom-6 right-6 z-40 rounded-full bg-primary p-3.5 text-primary-foreground shadow-lg transition-shadow hover:shadow-xl">
        <Plus className="h-5 w-5" strokeWidth={2} />
      </button>

      <StickyNotesPanel />
      <TaskModal open={taskModalOpen} onClose={() => { setTaskModalOpen(false); setEditingTask(null); }} onSave={handleSave} editTask={editingTask} />
      <InsightsModal open={insightsOpen} onClose={() => setInsightsOpen(false)} tasks={tasks} />
    </div>
  );
};

export default Index;
