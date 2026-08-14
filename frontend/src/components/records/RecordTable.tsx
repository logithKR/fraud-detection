import React, { useState } from 'react';
import { RecordItem } from '../../types';
import { Badge } from '../common/Badge';
import { LoadingSkeleton } from '../common/LoadingSkeleton';
import { Button } from '../common/Button';
import { Eye, CheckSquare, Square, ChevronRight, ChevronDown, Sparkles, Bot, Clock } from 'lucide-react';

interface RecordTableProps {
  records: RecordItem[];
  selectedIds: number[];
  onSelectRow: (id: number) => void;
  onSelectAll: () => void;
  onViewRecord: (record: RecordItem) => void;
  isLoading?: boolean;
}

export const RecordTable: React.FC<RecordTableProps> = ({
  records,
  selectedIds,
  onSelectRow,
  onSelectAll,
  onViewRecord,
  isLoading = false,
}) => {
  const [expandedIds, setExpandedIds] = useState<number[]>([]);
  const isAllSelected = records.length > 0 && selectedIds.length === records.length;

  const toggleRowExpansion = (id: number) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  if (isLoading) {
    return (
      <div className="bg-surface border border-border rounded-xl p-4 space-y-3">
        <LoadingSkeleton rows={5} className="h-10 w-full" />
      </div>
    );
  }

  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-elevated text-secondary font-mono uppercase text-[10px] tracking-wider border-b border-border">
            <tr>
              <th className="px-3 py-3 w-8"></th>
              <th className="px-3 py-3 w-10">
                <button
                  onClick={onSelectAll}
                  className="text-muted hover:text-primary transition-colors"
                  title="Select all incidents on this page"
                >
                  {isAllSelected ? <CheckSquare className="w-4 h-4 text-accent" /> : <Square className="w-4 h-4" />}
                </button>
              </th>
              <th className="px-4 py-3 font-medium">Ticket Code</th>
              <th className="px-4 py-3 font-medium">Title & Summary</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Severity</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Assignee</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40 text-primary">
            {records.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-4 py-12 text-center text-secondary font-sans">
                  No incident records matched your query.
                </td>
              </tr>
            ) : (
              records.map((r) => {
                const isSelected = selectedIds.includes(r.id);
                const isExpanded = expandedIds.includes(r.id);

                return (
                  <React.Fragment key={r.id}>
                    <tr
                      className={`transition-colors ${
                        isSelected ? 'bg-accent/10 border-l-2 border-accent' : 'hover:bg-elevated/40'
                      }`}
                    >
                      {/* Expand / Collapse Dropdown Button */}
                      <td className="px-3 py-3 text-center">
                        <button
                          onClick={() => toggleRowExpansion(r.id)}
                          className="p-1 rounded text-muted hover:text-primary hover:bg-elevated transition-colors"
                          title={isExpanded ? 'Collapse Row Details' : 'Expand Row Details'}
                        >
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4 text-accent" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </button>
                      </td>

                      {/* Select Checkbox */}
                      <td className="px-3 py-3">
                        <button onClick={() => onSelectRow(r.id)} className="text-muted hover:text-primary">
                          {isSelected ? <CheckSquare className="w-4 h-4 text-accent" /> : <Square className="w-4 h-4" />}
                        </button>
                      </td>

                      <td className="px-4 py-3 font-mono text-accent font-semibold">{r.ticket_code}</td>
                      <td className="px-4 py-3 max-w-sm">
                        <p className="font-semibold text-primary truncate">{r.title}</p>
                        {r.ai_summary && (
                          <p className="text-[11px] text-secondary truncate mt-0.5">{r.ai_summary}</p>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          variant={
                            r.status === 'RESOLVED' ? 'success' :
                            r.status === 'TRIAGED' ? 'info' :
                            r.status === 'ESCALATED' ? 'error' :
                            r.status === 'IN_PROGRESS' ? 'warning' : 'neutral'
                          }
                        >
                          {r.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          variant={
                            r.severity === 'CRITICAL' ? 'error' :
                            r.severity === 'HIGH' ? 'warning' : 'neutral'
                          }
                        >
                          {r.severity}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] text-muted">{r.ai_category || 'General IT'}</td>
                      <td className="px-4 py-3 text-secondary">{r.assignee}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => onViewRecord(r)}
                          className="inline-flex items-center gap-1 text-xs text-accent hover:text-accent-hover font-medium hover:underline"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Details
                        </button>
                      </td>
                    </tr>

                    {/* Expandable Dropdown Row Details */}
                    {isExpanded && (
                      <tr className="bg-elevated/30 border-b border-border">
                        <td colSpan={9} className="p-4 pl-12">
                          <div className="bg-surface border border-border rounded-xl p-4 space-y-3 font-sans">
                            <div className="flex items-center justify-between border-b border-border/40 pb-2">
                              <div className="flex items-center gap-2 font-mono text-xs text-accent font-semibold">
                                <Bot className="w-4 h-4" />
                                INCIDENT DROPDOWN DETAILS & AI SUMMARY
                              </div>
                              <span className="text-[10px] font-mono text-muted flex items-center gap-1">
                                <Clock className="w-3 h-3" /> Updated: {new Date(r.updated_at).toLocaleString()}
                              </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                              <div>
                                <span className="font-mono text-muted text-[10px] uppercase block mb-1">
                                  FULL DESCRIPTION
                                </span>
                                <p className="text-secondary leading-relaxed">{r.description}</p>
                              </div>

                              <div>
                                <span className="font-mono text-muted text-[10px] uppercase block mb-1">
                                  AI TRIAGE CATEGORY & ANALYSIS
                                </span>
                                {r.ai_summary ? (
                                  <div className="p-2.5 bg-accent/10 border border-accent/30 rounded-lg text-primary text-xs space-y-1">
                                    <div className="flex items-center gap-1.5 font-semibold text-accent text-[11px]">
                                      <Sparkles className="w-3.5 h-3.5" />
                                      Category: {r.ai_category || 'General IT'}
                                    </div>
                                    <p className="text-secondary text-[11px]">{r.ai_summary}</p>
                                  </div>
                                ) : (
                                  <p className="text-muted italic text-[11px]">
                                    No AI triage executed yet. Run agent triage prompt to populate summary.
                                  </p>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center justify-end gap-2 pt-2 border-t border-border/40">
                              <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => onViewRecord(r)}
                                icon={<Eye className="w-3.5 h-3.5" />}
                              >
                                Edit Record & View Timeline
                              </Button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
