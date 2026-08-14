import React, { useState, useEffect } from 'react';
import { PageContainer } from '../components/layout/PageContainer';
import { Button } from '../components/common/Button';
import { InlineAlert } from '../components/common/InlineAlert';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { useToastStore } from '../store/toastStore';
import { ItemTable, Item } from './ItemTable';
import { ItemFilterBar } from './ItemFilterBar';
import { ItemDetailModal } from './ItemDetailModal';
import { fetchApi } from '../services/api';
import { Plus, ShieldAlert, Activity, RefreshCw } from 'lucide-react';

export const ItemsPage: React.FC = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [activeModalItem, setActiveModalItem] = useState<Item | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [deleteTargetId, setDeleteTargetId] = useState<number | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const addToast = useToastStore((state) => state.addToast);

  const loadItems = async () => {
    try {
      setIsLoading(true);
      setError(null);
      let query = '/items?';
      if (search) query += `q=${encodeURIComponent(search)}&`;
      if (statusFilter !== 'ALL') query += `status=${statusFilter}&`;

      const res = await fetchApi<{ items: Item[] }>(query);
      setItems(res.items);
    } catch (err: any) {
      console.error(err);
      setError('Unable to load transaction records from payment risk API.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, [search, statusFilter]);

  const handleSelectRow = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedIds.length === items.length) setSelectedIds([]);
    else setSelectedIds(items.map((i) => i.id));
  };

  const handleSaveItem = async (data: Partial<Item>) => {
    if (activeModalItem) {
      await fetchApi(`/items/${activeModalItem.id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
      addToast('success', `Transaction #${activeModalItem.id} updated.`);
    } else {
      await fetchApi('/items', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      addToast('success', 'New test transaction injected successfully.');
    }
    loadItems();
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTargetId) return;
    try {
      await fetchApi(`/items/${deleteTargetId}`, { method: 'DELETE' });
      addToast('success', `Transaction #${deleteTargetId} deleted.`);
      setIsDeleteModalOpen(false);
      setDeleteTargetId(null);
      loadItems();
    } catch (err) {
      addToast('error', 'Failed to delete transaction record.');
    }
  };

  return (
    <PageContainer>
      {/* Banner */}
      <InlineAlert type="info" title="REAL-TIME FRAUD DETECTION & AML MONITORING STREAM">
        Live payments risk evaluation engine connected to SQLite FastAPI backend. Filter, review, step-up MFA, block, or clear flagged transactions.
      </InlineAlert>

      {error && (
        <InlineAlert type="warning" title="Connection Alert">
          {error}
        </InlineAlert>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-primary flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-accent" />
            Real-Time Payment Transactions & Alerts
          </h1>
          <p className="text-xs text-muted">
            Live stream of incoming ISO 20022/card payments, risk velocity metrics, and automated triage decisions
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={loadItems}
            icon={<RefreshCw className="w-3.5 h-3.5" />}
          >
            Refresh Feed
          </Button>
          <Button
            variant="primary"
            onClick={() => { setActiveModalItem(null); setIsModalOpen(true); }}
            icon={<Plus className="w-4 h-4" />}
          >
            Inject Test Transaction
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <ItemFilterBar
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        onReset={() => { setSearch(''); setStatusFilter('ALL'); }}
      />

      {/* Table */}
      <ItemTable
        items={items}
        selectedIds={selectedIds}
        onSelectRow={handleSelectRow}
        onSelectAll={handleSelectAll}
        onViewItem={(item) => { setActiveModalItem(item); setIsModalOpen(true); }}
        onDeleteItem={(id) => { setDeleteTargetId(id); setIsDeleteModalOpen(true); }}
        isLoading={isLoading}
      />

      {/* Create / Edit Modal */}
      <ItemDetailModal
        item={activeModalItem}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveItem}
      />

      {/* Delete Modal */}
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        title="Delete Transaction Record"
        message={`Are you sure you want to delete transaction #${deleteTargetId}? This removes it from the active risk ledger.`}
        isDestructive
        onConfirm={handleDeleteConfirm}
        onClose={() => setIsDeleteModalOpen(false)}
      />
    </PageContainer>
  );
};

