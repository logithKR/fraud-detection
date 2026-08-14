import React from 'react';
import { Eye, GitCommit, Wrench, CheckCircle2, AlertTriangle, X } from 'lucide-react';
import { TraceStep } from '../../types';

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
    reflection: <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />,
  };

  return (
    <div className="h-full flex flex-col bg-surface font-sans text-xs">
      <div className="p-4 border-b border-border flex items-center justify-between bg-elevated/40">
        <div>
          <h3 className="font-bold text-primary font-mono text-sm">Agent Execution Trace</h3>
          <p className="text-secondary text-[11px]">Connected DAG node tree execution</p>
        </div>
        <button onClick={onClose} className="p-1 rounded text-secondary hover:text-primary hover:bg-elevated">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono">
        {steps.length === 0 ? (
          <p className="text-muted italic text-center py-8">No step traces recorded for this run.</p>
        ) : (
          steps.map((step, idx) => (
            <div key={idx} className="relative pl-6 pb-4 border-l border-border last:pb-0">
              <div className="absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-surface border border-border flex items-center justify-center">
                {stepIcons[step.type as keyof typeof stepIcons] || <GitCommit className="w-3.5 h-3.5 text-accent" />}
              </div>

              <div className="bg-elevated border border-border rounded-lg p-3 space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-accent uppercase">Step {step.step}: {step.name}</span>
                  <span className="text-muted text-[10px]">{step.duration_ms || 120}ms</span>
                </div>
                <p className="text-secondary font-sans text-xs leading-relaxed">{step.details}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
