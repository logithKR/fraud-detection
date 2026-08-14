import React, { useState } from 'react';
import { Badge } from '../common/Badge';
import { ArrowRight, Clock, Zap, ChevronRight, ChevronDown, Bot, Terminal } from 'lucide-react';
import { AgentRun } from '../../types';

interface RecentActivityTableProps {
  runs: AgentRun[];
  onViewTrace: (run: AgentRun) => void;
  isLoading?: boolean;
}

export const RecentActivityTable: React.FC<RecentActivityTableProps> = ({
  runs,
  onViewTrace,
  isLoading = false,
}) => {
  const [expandedIds, setExpandedIds] = useState<number[]>([]);

  const toggleRowExpansion = (id: number) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-surface border border-border rounded-[10px] overflow-hidden">
      <div className="p-4 border-b border-border flex items-center justify-between bg-elevated/40">
        <div>
          <h3 className="text-sm font-bold text-primary">Recent Agent Execution Runs</h3>
          <p className="text-xs text-secondary">Live operational logs and reactive trace runs</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-elevated text-secondary font-mono uppercase text-[10px] tracking-wider border-b border-border">
            <tr>
              <th className="px-3 py-3 w-8"></th>
              <th className="px-4 py-3 font-medium">Session ID</th>
              <th className="px-4 py-3 font-medium">Input Prompt</th>
              <th className="px-4 py-3 font-medium">Steps</th>
              <th className="px-4 py-3 font-medium">Confidence</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Latency</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40 text-primary font-mono">
            {runs.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-secondary font-sans">
                  No agent runs recorded yet. Start a new session in the AI Agent Studio.
                </td>
              </tr>
            ) : (
              runs.map((run) => {
                const isExpanded = expandedIds.includes(run.id);

                return (
                  <React.Fragment key={run.id}>
                    <tr className="hover:bg-elevated/40 transition-colors">
                      <td className="px-3 py-3 text-center">
                        <button
                          onClick={() => toggleRowExpansion(run.id)}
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

                      <td className="px-4 py-3 text-accent font-semibold">{run.session_id}</td>
                      <td className="px-4 py-3 font-sans text-primary truncate max-w-xs">{run.input_prompt}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 bg-elevated px-2 py-0.5 rounded text-[11px] text-secondary">
                          <Zap className="w-3 h-3 text-accent" />
                          {run.step_count} steps
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant={run.confidence === 'HIGH' ? 'success' : (run.confidence === 'MEDIUM' ? 'warning' : 'error')}>
                          {run.confidence}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant={run.status === 'COMPLETED' ? 'success' : 'error'}>
                          {run.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-muted text-[11px]">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 text-muted" />
                          {run.execution_time_ms}ms
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => onViewTrace(run)}
                          className="inline-flex items-center gap-1 text-xs text-accent hover:text-accent-hover font-sans font-medium hover:underline"
                        >
                          View Trace
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>

                    {/* Expandable Dropdown Row Details */}
                    {isExpanded && (
                      <tr className="bg-elevated/30 border-b border-border">
                        <td colSpan={8} className="p-4 pl-12 font-sans">
                          <div className="bg-surface border border-border rounded-xl p-4 space-y-3">
                            <div className="flex items-center justify-between border-b border-border/40 pb-2 font-mono text-xs">
                              <span className="text-accent font-semibold flex items-center gap-2">
                                <Terminal className="w-4 h-4" />
                                AGENT SESSION EXECUTION DROPDOWN LOGS
                              </span>
                              <span className="text-muted text-[10px]">
                                LATENCY: {run.execution_time_ms}ms
                              </span>
                            </div>

                            <div className="space-y-2 text-xs">
                              <div>
                                <span className="font-mono text-muted text-[10px] uppercase block mb-0.5">
                                  FULL INPUT PROMPT:
                                </span>
                                <p className="text-primary font-mono bg-elevated p-2 rounded border border-border/60">
                                  {run.input_prompt}
                                </p>
                              </div>

                              <div>
                                <span className="font-mono text-muted text-[10px] uppercase block mb-0.5">
                                  FINAL AGENT OUTPUT RESPONSE:
                                </span>
                                <p className="text-secondary leading-relaxed bg-elevated/50 p-2.5 rounded border border-border/60">
                                  {run.final_output || 'No output text produced.'}
                                </p>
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
