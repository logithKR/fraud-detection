import React from 'react';
import { Search, Filter, RefreshCw } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Select } from '../components/common/Select';

interface ItemFilterBarProps {
  search: string;
  onSearchChange: (val: string) => void;
  statusFilter: string;
  onStatusChange: (val: string) => void;
  onReset: () => void;
}

export const ItemFilterBar: React.FC<ItemFilterBarProps> = ({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  onReset,
}) => {
  const statusOptions = [
    { value: 'ALL', label: 'ALL RISK STATUSES' },
    { value: 'active', label: 'FLAGGED (HIGH RISK)' },
    { value: 'archived', label: 'CLEARED (LEGITIMATE)' },
  ];

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 bg-surface border border-border rounded-xl shadow-sm">
      <div className="relative flex-1">
        <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by TXN ID, cardholder, IP, merchant, or risk reason..."
          className="w-full pl-9 pr-4 py-2 bg-elevated border border-border rounded-lg text-xs text-primary placeholder-muted focus:outline-none focus:border-accent font-sans transition-colors"
        />
      </div>

      <div className="flex items-center gap-2.5">
        <Select
          label="RISK LEVEL"
          options={statusOptions}
          value={statusFilter}
          onChange={onStatusChange}
          icon={<Filter className="w-3.5 h-3.5" />}
        />

        <Button
          variant="secondary"
          size="sm"
          onClick={onReset}
          icon={<RefreshCw className="w-3.5 h-3.5" />}
        >
          Reset Filters
        </Button>
      </div>
    </div>
  );
};

