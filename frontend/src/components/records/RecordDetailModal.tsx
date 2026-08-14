import React, { useState, useEffect } from 'react';
import { RecordItem } from '../../types';
import { X, Save, Bot, Clock, Sparkles } from 'lucide-react';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

interface RecordDetailModalProps {
  record: RecordItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updated: Partial<RecordItem>) => void;
}

export const RecordDetailModal: React.FC<RecordDetailModalProps> = ({
  record,
  isOpen,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState(record?.title ?? '');
  const [description, setDescription] = useState(record?.description ?? '');
  const [status, setStatus] = useState(record?.status ?? 'OPEN');
  const [severity, setSeverity] = useState(record?.severity ?? 'MEDIUM');
  const [assignee, setAssignee] = useState(record?.assignee ?? '');

  useEffect(() => {
    if (record) {
      setTitle(record.title);
      setDescription(record.description);
      setStatus(record.status);
      setSeverity(record.severity);
      setAssignee(record.assignee);
    }
  }, [record]);

  if (!isOpen || !record) return null;

  const handleSave = () => {
    onSave({ title, description, status, severity, assignee });
    onClose();
  };

  const mockTraceTimeline = [
    { time: '10:14 AM', action: 'Automated AI Triage Executed', detail: 'SLA risk calculated: 95% breach probability. Flagged for priority resolution.', user: 'Agent-Run #256' },
    { time: '09:45 AM', action: 'Record Created via Webhook', detail: 'Ingested from US-East Monitoring Cluster alerts.', user: 'System' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-surface border border-border rounded-xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="p-5 border-b border-border flex items-center justify-between bg-elevated/40">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-bold text-accent">{record.ticket_code}</span>
            <Badge variant="neutral">{record.ai_category || 'General IT'}</Badge>
          </div>
          <button onClick={onClose} className="text-muted hover:text-primary">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {/* Editable Fields */}
          <div className="space-y-4">
            <div>
              <label className="block text-muted font-mono text-[11px] mb-1">TICKET TITLE</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 bg-elevated border border-border rounded-lg text-sm text-primary font-semibold focus:border-accent focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-muted font-mono text-[11px] mb-1">STATUS</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="w-full px-3 py-2 bg-elevated border border-border rounded-lg text-xs text-primary font-mono focus:border-accent focus:outline-none"
                >
                  <option value="OPEN">OPEN</option>
                  <option value="IN_PROGRESS">IN_PROGRESS</option>
                  <option value="TRIAGED">TRIAGED</option>
                  <option value="RESOLVED">RESOLVED</option>
                  <option value="ESCALATED">ESCALATED</option>
                </select>
              </div>

              <div>
                <label className="block text-muted font-mono text-[11px] mb-1">SEVERITY</label>
                <select
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value as any)}
                  className="w-full px-3 py-2 bg-elevated border border-border rounded-lg text-xs text-primary font-mono focus:border-accent focus:outline-none"
                >
                  <option value="LOW">LOW</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="HIGH">HIGH</option>
                  <option value="CRITICAL">CRITICAL</option>
                </select>
              </div>

              <div>
                <label className="block text-muted font-mono text-[11px] mb-1">ASSIGNEE</label>
                <input
                  type="text"
                  value={assignee}
                  onChange={(e) => setAssignee(e.target.value)}
                  className="w-full px-3 py-2 bg-elevated border border-border rounded-lg text-xs text-primary focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-muted font-mono text-[11px] mb-1">DESCRIPTION</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 bg-elevated border border-border rounded-lg text-xs text-secondary focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          {/* AI Summary Banner */}
          {record.ai_summary && (
            <div className="p-3.5 bg-accent/10 border border-accent/30 rounded-xl space-y-1">
              <div className="flex items-center gap-2 text-primary font-mono text-[11px] font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                LATEST AI TRIAGE SUMMARY
              </div>
              <p className="text-secondary text-xs leading-relaxed font-sans">{record.ai_summary}</p>
            </div>
          )}

          {/* Embedded Agent Trace Timeline */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-mono font-bold text-primary uppercase tracking-wider flex items-center gap-2">
              <Bot className="w-4 h-4 text-accent" />
              EMBEDDED AGENT ACTION TIMELINE
            </h4>

            <div className="space-y-2 border-l-2 border-border pl-4">
              {mockTraceTimeline.map((item, idx) => (
                <div key={idx} className="relative space-y-1">
                  <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-accent border border-surface" />
                  <div className="flex items-center justify-between text-muted font-mono text-[11px]">
                    <span className="font-semibold text-primary">{item.action}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {item.time}</span>
                  </div>
                  <p className="text-secondary text-[11px]">{item.detail}</p>
                  <span className="text-[10px] font-mono text-accent font-semibold">BY: {item.user}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-border bg-elevated/40 flex items-center justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave} icon={<Save className="w-4 h-4" />}>
            Save Record Changes
          </Button>
        </div>
      </div>
    </div>
  );
};
