import React from 'react';
import { Search, Filter, RefreshCw } from 'lucide-react';
import { Button } from '../common/Button';
import { Select } from '../common/Select';

interface RecordFilterBarProps {
  search: string;
  onSearchChange: (val: string) => void;
  statusFilter: string;
  onStatusChange: (val: string) => void;
  severityFilter: string;
  onSeverityChange: (val: string) => void;
  onReset: () => void;
}

export const RecordFilterBar: React.FC<RecordFilterBarProps> = ({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  severityFilter,
  onSeverityChange,
  onReset,
}) => {
  const statusOptions = [
    { value: 'ALL', label: 'ALL STATUSES' },
    { value: 'OPEN', label: 'OPEN' },
    { value: 'IN_PROGRESS', label: 'IN_PROGRESS' },
    { value: 'TRIAGED', label: 'TRIAGED' },
    { value: 'RESOLVED', label: 'RESOLVED' },
    { value: 'ESCALATED', label: 'ESCALATED' },
  ];

  const severityOptions = [
    { value: 'ALL', label: 'ALL SEVERITIES' },
    { value: 'LOW', label: 'LOW' },
    { value: 'MEDIUM', label: 'MEDIUM' },
    { value: 'HIGH', label: 'HIGH' },
    { value: 'CRITICAL', label: 'CRITICAL' },
  ];

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 bg-surface border border-border rounded-xl">
      <div className="relative flex-1">
        <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search incidents by ticket code, title, or keywords..."
          className="w-full pl-9 pr-4 py-2 bg-elevated border border-border rounded-lg text-xs text-primary placeholder-muted focus:outline-none focus:border-accent font-mono transition-colors"
        />
      </div>

      <div className="flex items-center gap-2.5">
        <Select
          label="STATUS"
          options={statusOptions}
          value={statusFilter}
          onChange={onStatusChange}
          icon={<Filter className="w-3.5 h-3.5" />}
        />

        <Select
          label="SEVERITY"
          options={severityOptions}
          value={severityFilter}
          onChange={onSeverityChange}
        />

        <Button
          variant="secondary"
          size="sm"
          onClick={onReset}
          icon={<RefreshCw className="w-3.5 h-3.5" />}
        >
          Reset
        </Button>
      </div>
    </div>
  );
};
