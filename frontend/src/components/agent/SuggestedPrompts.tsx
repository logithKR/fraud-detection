import React from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';

interface SuggestedPromptsProps {
  onSelectPrompt: (prompt: string) => void;
}

export const SuggestedPrompts: React.FC<SuggestedPromptsProps> = ({ onSelectPrompt }) => {
  const prompts = [
    { title: 'Triage Critical Incident', text: 'Search for critical incidents and perform automated triage for INC-101' },
    { title: 'SLA Breach Assessment', text: 'Calculate SLA breach risk and priority escalation score for INC-102' },
    { title: 'Update Incident Status', text: 'Inspect incident INC-103 and update status to RESOLVED with triage summary' },
    { title: 'Escalate High Severity', text: 'Fetch high severity open incidents and escalate INC-105 to infrastructure team' },
  ];

  return (
    <div className="my-6 space-y-3">
      <div className="flex items-center gap-2 text-xs font-mono text-muted">
        <Sparkles className="w-3.5 h-3.5 text-accent" />
        <span>SUGGESTED OPERATIONAL AGENT PROMPTS:</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {prompts.map((p, i) => (
          <button
            key={i}
            onClick={() => onSelectPrompt(p.text)}
            className="p-3.5 bg-surface border border-border hover:border-border-hover rounded-xl text-left transition-all duration-200 group flex flex-col justify-between space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-primary group-hover:text-accent transition-colors">{p.title}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover:text-accent transition-colors" />
            </div>
            <p className="text-[11px] text-secondary line-clamp-2 leading-relaxed">{p.text}</p>
          </button>
        ))}
      </div>
    </div>
  );
};
