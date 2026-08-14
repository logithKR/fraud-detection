import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './Button';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  disabled = false,
}) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-between border-t border-border pt-4 px-1">
      <div className="text-xs text-secondary font-mono">
        Page <span className="text-primary font-semibold">{currentPage}</span> of{' '}
        <span className="text-primary font-semibold">{totalPages}</span>
      </div>

      <div className="flex items-center gap-1.5">
        <Button
          variant="secondary"
          size="sm"
          disabled={disabled || currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          icon={<ChevronLeft className="w-4 h-4" />}
        >
          Previous
        </Button>

        {pages.map((p) => (
          <button
            key={p}
            disabled={disabled}
            onClick={() => onPageChange(p)}
            className={`w-8 h-8 rounded-md text-xs font-mono font-medium transition-all ${
              p === currentPage
                ? 'bg-accent text-white font-semibold'
                : 'bg-surface hover:bg-elevated text-secondary border border-border'
            }`}
          >
            {p}
          </button>
        ))}

        <Button
          variant="secondary"
          size="sm"
          disabled={disabled || currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};
