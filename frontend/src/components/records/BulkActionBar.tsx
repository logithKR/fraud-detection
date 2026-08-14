import React from 'react';
import { Bot, X } from 'lucide-react';
import { Button } from '../common/Button';
import { useAuthStore } from '../../store/authStore';

interface BulkActionBarProps {
  selectedCount: number;
  onBulkTriage: () => void;
  onClearSelection: () => void;
  isLoading?: boolean;
}

export const BulkActionBar: React.FC<BulkActionBarProps> = ({
  selectedCount,
  onBulkTriage,
  onClearSelection,
  isLoading = false,
}) => {
  const { hasRole } = useAuthStore();
  const isAdmin = hasRole(['admin']);

  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-surface border border-accent/40 rounded-xl px-5 py-3 shadow-2xl backdrop-blur-lg flex items-center gap-6 animate-bounce-short">
      <div className="flex items-center gap-2 text-xs font-mono text-primary">
        <span className="w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center font-bold text-xs">
          {selectedCount}
        </span>
        <span>Incidents Selected</span>
      </div>

      <div className="flex items-center gap-2">
        {isAdmin ? (
          <Button
            variant="primary"
            size="sm"
            onClick={onBulkTriage}
            isLoading={isLoading}
            icon={<Bot className="w-4 h-4 text-white" />}
          >
            Auto-Triage Selected
          </Button>
        ) : (
          <span className="text-xs font-mono text-warning bg-warning-bg border border-warning-border px-2.5 py-1 rounded">
            Admin role required for bulk actions
          </span>
        )}

        <button
          onClick={onClearSelection}
          className="p-1.5 text-muted hover:text-primary rounded hover:bg-elevated transition-colors"
          title="Deselect All"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
