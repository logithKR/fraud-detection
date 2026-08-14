import React from 'react';
import { MessageSquare, Plus } from 'lucide-react';
import { Button } from '../common/Button';

interface SessionSidebarProps {
  activeSessionId: string;
  onSelectSession: (id: string) => void;
  onNewSession: () => void;
}

export const SessionSidebar: React.FC<SessionSidebarProps> = ({
  activeSessionId,
  onSelectSession,
  onNewSession,
}) => {
  const sampleSessions = [
    { id: activeSessionId, name: 'Active Triage Session', time: 'Just now' },
    { id: 'sess_prod_db_101', name: 'Triage INC-101 (Prod DB Pool)', time: '10m ago' },
    { id: 'sess_payment_102', name: 'Triage INC-102 (Webhook Timeout)', time: '1h ago' },
    { id: 'sess_sso_103', name: 'Triage INC-103 (Okta Token Expiry)', time: '3h ago' },
  ];

  return (
    <div className="w-60 bg-sidebar border-r border-border flex flex-col h-full shrink-0 select-none">
      <div className="p-3 border-b border-border bg-surface">
        <Button
          variant="primary"
          size="sm"
          className="w-full justify-start gap-2"
          onClick={onNewSession}
          icon={<Plus className="w-4 h-4" />}
        >
          New Triage Session
        </Button>
      </div>

      <div className="p-2 text-[10px] font-mono uppercase text-muted tracking-wider font-semibold px-3 pt-3">
        Active Sessions
      </div>

      <div className="flex-1 overflow-y-auto px-2 space-y-1">
        {sampleSessions.map((s) => {
          const isActive = s.id === activeSessionId;
          return (
            <button
              key={s.id}
              onClick={() => onSelectSession(s.id)}
              className={`w-full flex items-start gap-2.5 p-2.5 rounded-r-md text-left transition-all ${
                isActive
                  ? 'border-l-2 border-accent bg-surface text-primary font-medium'
                  : 'border-l-2 border-transparent text-secondary hover:text-primary hover:bg-surface/50'
              }`}
            >
              <MessageSquare className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${isActive ? 'text-accent' : 'text-muted'}`} />
              <div className="overflow-hidden flex-1">
                <p className="text-xs truncate">{s.name}</p>
                <span className="text-[10px] font-mono text-muted block mt-0.5">{s.time}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
