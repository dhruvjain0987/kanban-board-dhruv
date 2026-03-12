import { X } from 'lucide-react';
import { Task } from '@/types/kanban';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface InsightsModalProps {
  open: boolean;
  onClose: () => void;
  tasks: Task[];
}

const InsightsModal = ({ open, onClose, tasks }: InsightsModalProps) => {
  if (!open) return null;

  const todo = tasks.filter((t) => t.columnId === 'todo').length;
  const inProgress = tasks.filter((t) => t.columnId === 'in-progress').length;
  const done = tasks.filter((t) => t.columnId === 'done').length;
  const total = tasks.length || 1;

  const data = [
    { name: 'To Do', value: todo, color: 'hsl(115, 18%, 70%)' },
    { name: 'In Progress', value: inProgress, color: 'hsl(205, 18%, 67%)' },
    { name: 'Done', value: done, color: 'hsl(37, 42%, 66%)' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-xl border border-border bg-popover p-6 shadow-xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-base font-medium text-foreground">
            Insights
          </h2>

          <button
            onClick={onClose}
            className="rounded p-1 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {tasks.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No tasks yet
          </p>
        ) : (
          <>
            <div className="mx-auto h-48 w-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {data.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>

                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--popover))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      fontSize: "12px",
                      color: "hsl(205, 40%, 40%)",
                    }}
                    labelStyle={{ color: "hsl(205, 40%, 40%)" }}
                    itemStyle={{ color: "hsl(205, 40%, 40%)" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 space-y-2">
              {data.map((d) => (
                <div
                  key={d.name}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: d.color }}
                    />

                    {/* FIXED COLOR */}
                    <span className="text-foreground">
                      {d.name}
                    </span>
                  </div>

                  <span className="text-muted-foreground">
                    {d.value} ({Math.round((d.value / total) * 100)}%)
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default InsightsModal;