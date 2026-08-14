import React from 'react';
import { Terminal, CheckCircle2, Wrench, AlertTriangle, ArrowUpRight } from 'lucide-react';

interface ActionCardProps {
  tool: string;
  status: string;
  summary: string;
  ticket_code?: string;
}

export const ActionCard: React.FC<ActionCardProps> = ({
  tool,
  status,
  summary,
  ticket_code,
}) => {
  const isSuccess = status === 'EXECUTED' || status === 'COMPLETED';
  const isRunning = status === 'RUNNING';

  return (
    <div className="bg-elevated border border-border rounded-lg p-3.5 space-y-2 font-mono text-xs shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-accent font-semibold">
          <Wrench className="w-3.5 h-3.5 text-accent" />
          <span>TOOL_EXECUTION: {tool}</span>
        </div>

        <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
          isSuccess ? 'text-success bg-success-bg border-success-border' :
          isRunning ? 'text-warning bg-warning-bg border-warning-border animate-pulse' :
          'text-error bg-error-bg border-error-border'
        }`}>
          {status}
        </span>
      </div>

      <p className="text-secondary font-sans text-xs leading-relaxed">{summary}</p>

      {ticket_code && (
        <div className="flex items-center gap-1.5 pt-1.5 border-t border-border/60 text-[11px] text-accent">
          <Terminal className="w-3 h-3" />
          <span>TICKET_REF: {ticket_code}</span>
        </div>
      )}
    </div>
  );
};
