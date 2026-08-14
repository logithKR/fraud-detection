import React, { useState, useEffect } from 'react';
import { Item } from './ItemTable';
import { Button } from '../components/common/Button';
import { Select } from '../components/common/Select';
import { X, Save, ShieldAlert } from 'lucide-react';

interface ItemDetailModalProps {
  item: Item | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Partial<Item>) => Promise<void>;
}

export const ItemDetailModal: React.FC<ItemDetailModalProps> = ({
  item,
  isOpen,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<'active' | 'archived'>('active');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (item) {
      setTitle(item.title);
      setDescription(item.description);
      setStatus(item.status);
    } else {
      setTitle('');
      setDescription('');
      setStatus('active');
    }
  }, [item, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await onSave({ title, description, status });
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-surface border border-border rounded-xl max-w-lg w-full p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <h3 className="text-base font-bold text-primary flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-accent" />
            {item ? `Inspect / Edit Transaction #TXN-${10400 + item.id}` : 'Inject / Simulate Payment Transaction'}
          </h3>
          <button onClick={onClose} className="text-secondary hover:text-primary">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
          <div className="space-y-1">
            <label className="font-mono text-muted uppercase text-[11px]">Transaction Reference & Merchant</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Wire Transfer $14,250.00 — Flagged IP Velocity"
              className="w-full px-3 py-2 bg-elevated border border-border rounded-lg text-primary placeholder-muted focus:outline-none focus:border-accent"
            />
          </div>

          <div className="space-y-1">
            <label className="font-mono text-muted uppercase text-[11px]">Fraud Signals & Anomaly Telemetry</label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., Impossible travel velocity: IP from Lagos, Nigeria attempting swift clearing on card BIN #424242..."
              className="w-full px-3 py-2 bg-elevated border border-border rounded-lg text-primary placeholder-muted focus:outline-none focus:border-accent"
            />
          </div>

          <div className="space-y-1">
            <label className="font-mono text-muted uppercase text-[11px]">Risk Classification Status</label>
            <div>
              <Select
                options={[
                  { value: 'active', label: 'FLAGGED (HIGH RISK)' },
                  { value: 'archived', label: 'CLEARED (LEGITIMATE)' },
                ]}
                value={status}
                onChange={(val) => setStatus(val as 'active' | 'archived')}
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-4 border-t border-border">
            <Button variant="secondary" type="button" onClick={onClose} disabled={isLoading}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" isLoading={isLoading} icon={<Save className="w-4 h-4" />}>
              Save Transaction
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

