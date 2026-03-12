export type Priority = 'Low' | 'Medium' | 'High';
export type ColumnId = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  deadline?: string;
  columnId: ColumnId;
  createdAt: string;
}

export interface Column {
  id: ColumnId;
  title: string;
  accentClass: string;
}

export const COLUMNS: Column[] = [
  { id: 'todo', title: 'To Do', accentClass: 'border-t-accent-sage' },
  { id: 'in-progress', title: 'In Progress', accentClass: 'border-t-accent-blue' },
  { id: 'done', title: 'Done', accentClass: 'border-t-accent-amber' },
];
