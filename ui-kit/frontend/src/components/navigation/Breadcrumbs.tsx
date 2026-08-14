import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  showHome?: boolean;
  onHomeClick?: () => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  showHome = true,
  onHomeClick,
}) => {
  return (
    <nav className="flex items-center gap-1.5 text-xs font-mono text-secondary">
      {showHome && (
        <>
          <button
            onClick={onHomeClick}
            className="flex items-center gap-1 hover:text-accent transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
          </button>
          <ChevronRight className="w-3 h-3 text-muted" />
        </>
      )}

      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={idx}>
            {isLast ? (
              <span className="font-semibold text-primary">{item.label}</span>
            ) : (
              <button
                onClick={item.onClick}
                className="hover:text-accent transition-colors"
              >
                {item.label}
              </button>
            )}
            {!isLast && <ChevronRight className="w-3 h-3 text-muted" />}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
