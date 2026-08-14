import React from 'react';
import { TraceStep } from '../../types';
import { CheckCircle2, Eye, GitCommit, Wrench, Shield, CheckCheck } from 'lucide-react';
import { Badge } from '../common/Badge';

interface TraceViewerProps {
  steps: TraceStep[];
  isOpen: boolean;
  onClose: () => void;
}

export const TraceViewer: React.FC<TraceViewerProps> = ({ steps, isOpen, onClose }) => {
  if (!isOpen) return null;

  const stepIcons = {
    perception: <Eye className="w-3.5 h-3.5 text-accent" />,
    plan: <GitCommit className="w-3.5 h-3.5 text-purple-500" />,
    tool_call: <Wrench className="w-3.5 h-3.5 text-warning" />,
    observation: <CheckCircle2 className="w-3.5 h-3.5 text-success" />,
    reflection: <Shield className="w-3.5 h-3.5 text-accent" />,
    final: <CheckCheck className="w-3.5 h-3.5 text-success" />,
  };

  return (
    <div className="bg-page border-l border-border w-96 flex flex-col h-full overflow-hidden select-none animate-slide-left shadow-2xl">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between bg-surface">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-success shadow-[0_0_6px_rgba(16,185,129,0.4)]" />
          <h3 className="text-xs font-mono font-bold text-primary uppercase tracking-wider">
            Agent Reactive Execution Trace
          </h3>
        </div>
        <button onClick={onClose} className="text-xs text-muted hover:text-primary font-mono">
          [Close]
        </button>
      </div>

      {/* Connected Steps Diagram */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {steps.length === 0 ? (
          <div className="text-center py-12 text-muted font-mono text-xs">
            No trace log steps generated yet. Execute an agent prompt to view steps.
          </div>
        ) : (
          steps.map((step, idx) => {
            const isLast = idx === steps.length - 1;
            return (
              <div key={step.step} className="relative flex items-start gap-3 group">
                {!isLast && (
                  <div className="absolute left-3.5 top-8 bottom-0 w-[1.5px] bg-border group-hover:bg-accent transition-colors" />
                )}

                <div className="w-7 h-7 rounded-full bg-surface border border-border flex items-center justify-center shrink-0 z-10 group-hover:border-accent transition-colors">
                  {stepIcons[step.type] || <GitCommit className="w-3.5 h-3.5 text-secondary" />}
                </div>

                <div className="flex-1 bg-surface border border-border rounded-lg p-3 space-y-1.5 hover:border-border-hover transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-semibold text-primary truncate">
                      Step {step.step}: {step.name}
                    </span>
                    <span className="text-[10px] font-mono text-muted">{step.timestamp}</span>
                  </div>

                  <p className="text-xs text-secondary font-sans leading-relaxed">
                    {step.description}
                  </p>

                  <div className="pt-1 flex items-center justify-between border-t border-border/40">
                    <span className="text-[10px] font-mono uppercase text-muted">TYPE: {step.type}</span>
                    <Badge variant={step.status === 'success' ? 'success' : (step.status === 'running' ? 'warning' : 'error')}>
                      {step.status}
                    </Badge>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
