import React from 'react';
import { Terminal, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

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
  const isSuccess = status.toLowerCase() === 'success' || status.toLowerCase() === 'done';
  const isRunning = status.toLowerCase() === 'running';

  return (
    <div className="my-2 p-3 bg-elevated/40 border border-border rounded-md font-mono text-xs text-primary">
      <div className="flex items-center justify-between border-b border-border pb-2 mb-2">
        <div className="flex items-center gap-2 text-accent font-semibold">
          <Terminal className="w-3.5 h-3.5 text-accent shrink-0" />
          <span>TOOL_EXECUTION: <span className="text-primary font-bold">{tool}</span></span>
        </div>

        <div className="flex items-center gap-1.5">
          {isRunning ? (
            <span className="inline-flex items-center gap-1 text-[10px] text-warning bg-warning-bg px-2 py-0.5 rounded border border-warning-border">
              <Clock className="w-3 h-3 animate-spin text-warning" />
              RUNNING
            </span>
          ) : isSuccess ? (
            <span className="inline-flex items-center gap-1 text-[10px] text-success bg-success-bg px-2 py-0.5 rounded border border-success-border">
              <CheckCircle2 className="w-3 h-3 text-success" />
              EXECUTED
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[10px] text-error bg-error-bg px-2 py-0.5 rounded border border-error-border">
              <AlertCircle className="w-3 h-3 text-error" />
              FAILED
            </span>
          )}
        </div>
      </div>

      <div className="text-secondary space-y-1 font-mono text-[11px]">
        {ticket_code && (
          <div><span className="text-muted">TARGET:</span> <span className="text-accent font-semibold">{ticket_code}</span></div>
        )}
        <div><span className="text-muted">OBSERVATION:</span> {summary}</div>
      </div>
    </div>
  );
};
