import { BarChart3, Sun, Moon, Layout } from 'lucide-react';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenInsights: () => void;
}

const Header = ({ isDark, onToggleTheme, onOpenInsights }: HeaderProps) => {
  return (
    <header className="flex items-center justify-between px-6 py-4 md:px-10">
      <div className="flex items-center gap-2.5">
        <Layout className="h-5 w-5 text-muted-foreground" strokeWidth={1.5} />
        <h1 className="text-lg font-medium tracking-tight text-foreground">Kanban Board</h1>
      </div>
      <div className="flex items-center gap-1">
        <button
          onClick={onOpenInsights}
          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-normal text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <BarChart3 className="h-4 w-4" strokeWidth={1.5} />
          <span className="hidden sm:inline">Insights</span>
        </button>
        <button
          onClick={onToggleTheme}
          className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          {isDark ? <Sun className="h-4 w-4" strokeWidth={1.5} /> : <Moon className="h-4 w-4" strokeWidth={1.5} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
