import React, { useState } from 'react';
import { Badge } from '../components/common/Badge';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';
import { Button } from '../components/common/Button';
import { Eye, Edit3, Trash2, ChevronRight, ChevronDown, CheckSquare, Square, Clock, ShieldCheck, AlertOctagon, Terminal } from 'lucide-react';

export interface Item {
  id: number;
  title: string;
  description: string;
  status: 'active' | 'archived';
  created_at: string;
  updated_at: string;
}

interface ItemTableProps {
  items: Item[];
  selectedIds: number[];
  onSelectRow: (id: number) => void;
  onSelectAll: () => void;
  onViewItem: (item: Item) => void;
  onDeleteItem: (id: number) => void;
  isLoading?: boolean;
}

export const ItemTable: React.FC<ItemTableProps> = ({
  items,
  selectedIds,
  onSelectRow,
  onSelectAll,
  onViewItem,
  onDeleteItem,
  isLoading = false,
}) => {
  const [expandedIds, setExpandedIds] = useState<number[]>([]);
  const isAllSelected = items.length > 0 && selectedIds.length === items.length;

  const toggleExpansion = (id: number) => {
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
    <div className="bg-surface border border-border rounded-xl overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-elevated text-secondary font-mono uppercase text-[10px] tracking-wider border-b border-border">
            <tr>
              <th className="px-3 py-3 w-8"></th>
              <th className="px-3 py-3 w-10">
                <button onClick={onSelectAll} className="text-muted hover:text-primary">
                  {isAllSelected ? <CheckSquare className="w-4 h-4 text-accent" /> : <Square className="w-4 h-4" />}
                </button>
              </th>
              <th className="px-4 py-3 font-medium">TXN ID</th>
              <th className="px-4 py-3 font-medium">Transaction & Anomaly Details</th>
              <th className="px-4 py-3 font-medium">Risk Status</th>
              <th className="px-4 py-3 font-medium">Timestamp</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40 text-primary font-sans">
            {items.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-secondary">
                  No payment transactions found. Click "Inject Test Transaction" to simulate live fraud telemetry.
                </td>
              </tr>
            ) : (
              items.map((item) => {
                const isSelected = selectedIds.includes(item.id);
                const isExpanded = expandedIds.includes(item.id);
                const isFlagged = item.status === 'active';

                return (
                  <React.Fragment key={item.id}>
                    <tr className={`transition-colors ${isSelected ? 'bg-accent/10 border-l-2 border-accent' : 'hover:bg-elevated/40'}`}>
                      <td className="px-3 py-3 text-center">
                        <button
                          onClick={() => toggleExpansion(item.id)}
                          className="p-1 rounded text-muted hover:text-primary hover:bg-elevated transition-colors"
                          title="Expand Anomaly Signals"
                        >
                          {isExpanded ? <ChevronDown className="w-4 h-4 text-accent" /> : <ChevronRight className="w-4 h-4" />}
                        </button>
                      </td>
                      <td className="px-3 py-3">
                        <button onClick={() => onSelectRow(item.id)} className="text-muted hover:text-primary">
                          {isSelected ? <CheckSquare className="w-4 h-4 text-accent" /> : <Square className="w-4 h-4" />}
                        </button>
                      </td>
                      <td className="px-4 py-3 font-mono text-accent font-semibold whitespace-nowrap">
                        TXN-{(10400 + item.id).toString()}
                      </td>
                      <td className="px-4 py-3 max-w-md">
                        <p className="font-semibold text-primary">{item.title}</p>
                        <p className="text-xs text-secondary truncate">{item.description}</p>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <Badge variant={isFlagged ? 'warning' : 'success'}>
                          {isFlagged ? 'FLAGGED (HIGH RISK)' : 'CLEARED (LEGITIMATE)'}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 font-mono text-muted text-[11px] whitespace-nowrap">
                        {new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })} • {new Date(item.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => onViewItem(item)}
                            className="p-1.5 rounded text-secondary hover:text-accent hover:bg-elevated"
                            title="Inspect & Edit Transaction"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onDeleteItem(item.id)}
                            className="p-1.5 rounded text-secondary hover:text-error hover:bg-elevated"
                            title="Delete / Expunge Record"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>

                    {isExpanded && (
                      <tr className="bg-elevated/30 border-b border-border">
                        <td colSpan={7} className="p-4 pl-12">
                          <div className="bg-surface border border-border rounded-xl p-4 space-y-3 text-xs">
                            <div className="flex items-center justify-between font-mono text-muted text-[11px]">
                              <span className="flex items-center gap-1.5 font-semibold text-accent">
                                <Terminal className="w-3.5 h-3.5" /> FRAUD ANOMALY & RISK TELEMETRY
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" /> Evaluated: {new Date(item.updated_at).toLocaleString()}
                              </span>
                            </div>
                            <p className="text-secondary leading-relaxed">{item.description}</p>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-border/50 text-[11px] font-mono">
                              <div className="p-2 bg-elevated/50 rounded border border-border/40">
                                <span className="text-muted block text-[10px]">RISK STATUS</span>
                                <span className={isFlagged ? "text-warning font-semibold" : "text-success font-semibold"}>
                                  {isFlagged ? "ANOMALY DETECTED" : "VERIFIED & PASSED"}
                                </span>
                              </div>
                              <div className="p-2 bg-elevated/50 rounded border border-border/40">
                                <span className="text-muted block text-[10px]">GATEWAY DECISION</span>
                                <span className="text-primary font-semibold">
                                  {isFlagged ? "MFA CHALLENGE TRIGGERED" : "AUTO-AUTHORIZED"}
                                </span>
                              </div>
                              <div className="p-2 bg-elevated/50 rounded border border-border/40">
                                <span className="text-muted block text-[10px]">LATENCY</span>
                                <span className="text-accent font-semibold">16.4ms inference</span>
                              </div>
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

