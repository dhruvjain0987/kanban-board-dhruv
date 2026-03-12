import { useState } from 'react';
import { StickyNote, X } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';

const StickyNotesPanel = () => {
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useLocalStorage('kanban-sticky-notes', '');

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 left-6 z-40 rounded-full bg-container p-3 shadow-lg transition-shadow hover:shadow-xl border border-border text-muted-foreground hover:text-foreground"
      >
        <StickyNote className="h-5 w-5" strokeWidth={1.5} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-sm rounded-xl border border-border bg-popover p-5 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-medium text-foreground">Quick Notes</h2>
              <button onClick={() => setOpen(false)} className="rounded p-1 text-muted-foreground hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={8}
              placeholder="Jot down your thoughts..."
              className="w-full resize-none rounded-lg border border-border bg-secondary/50 px-3 py-2 font-serif text-sm text-foreground placeholder:text-muted-foreground focus:border-highlight focus:outline-none focus:ring-1 focus:ring-highlight"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default StickyNotesPanel;
