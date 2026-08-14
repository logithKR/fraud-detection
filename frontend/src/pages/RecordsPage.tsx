import React, { useState, useEffect } from 'react';
import { PageContainer } from '../components/layout/PageContainer';
import { RecordTable } from '../components/records/RecordTable';
import { RecordFilterBar } from '../components/records/RecordFilterBar';
import { RecordDetailModal } from '../components/records/RecordDetailModal';
import { BulkActionBar } from '../components/records/BulkActionBar';
import { Pagination } from '../components/common/Pagination';
import { fetchApi } from '../services/api';
import { useToastStore } from '../store/toastStore';
import { RecordItem } from '../types';

export const RecordsPage: React.FC = () => {
  const [records, setRecords] = useState<RecordItem[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [severityFilter, setSeverityFilter] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isBulkTriaging, setIsBulkTriaging] = useState(false);

  const [activeRecord, setActiveRecord] = useState<RecordItem | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const { addToast } = useToastStore();

  const loadRecords = async () => {
    try {
      setIsLoading(true);
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '10',
      });
      if (search) params.append('search', search);
      if (statusFilter !== 'ALL') params.append('status', statusFilter);
      if (severityFilter !== 'ALL') params.append('severity', severityFilter);

      const res = await fetchApi<{ total: number; page: number; total_pages: number; items: RecordItem[] }>(
        `/records?${params.toString()}`
      );
      setRecords(res.items);
      setTotalPages(res.total_pages);
    } catch (err: any) {
      addToast('error', err.message || 'Failed to load records');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadRecords();
  }, [currentPage, search, statusFilter, severityFilter]);

  const handleSelectRow = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedIds.length === records.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(records.map((r) => r.id));
    }
  };

  const handleResetFilters = () => {
    setSearch('');
    setStatusFilter('ALL');
    setSeverityFilter('ALL');
    setCurrentPage(1);
  };

  const handleBulkTriage = async () => {
    try {
      setIsBulkTriaging(true);
      const selectedCodes = records
        .filter((r) => selectedIds.includes(r.id))
        .map((r) => r.ticket_code);

      const res = await fetchApi<{ message: string }>('/records/bulk-triage', {
        method: 'POST',
        body: JSON.stringify(selectedCodes),
      });

      addToast('success', res.message);
      setSelectedIds([]);
      loadRecords();
    } catch (err: any) {
      addToast('error', err.message || 'Bulk triage failed');
    } finally {
      setIsBulkTriaging(false);
    }
  };

  const handleViewRecord = (record: RecordItem) => {
    setActiveRecord(record);
    setIsDetailOpen(true);
  };

  const handleSaveRecord = async (updatedFields: Partial<RecordItem>) => {
    if (!activeRecord) return;
    try {
      await fetchApi(`/records/${activeRecord.id}`, {
        method: 'PUT',
        body: JSON.stringify(updatedFields),
      });
      addToast('success', `Record ${activeRecord.ticket_code} updated successfully`);
      loadRecords();
    } catch (err: any) {
      addToast('error', err.message || 'Failed to save record changes');
    }
  };

  return (
    <PageContainer>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-primary">IT Incident Records Database</h1>
          <p className="text-xs text-muted">View, search, filter, and inspect AI triage history on operational tickets</p>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <RecordFilterBar
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        severityFilter={severityFilter}
        onSeverityChange={setSeverityFilter}
        onReset={handleResetFilters}
      />

      {/* Main Records Table */}
      <RecordTable
        records={records}
        selectedIds={selectedIds}
        onSelectRow={handleSelectRow}
        onSelectAll={handleSelectAll}
        onViewRecord={handleViewRecord}
        isLoading={isLoading}
      />

      {/* Pagination Component */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        disabled={isLoading}
      />

      {/* Floating Bulk Action Bar */}
      <BulkActionBar
        selectedCount={selectedIds.length}
        onBulkTriage={handleBulkTriage}
        onClearSelection={() => setSelectedIds([])}
        isLoading={isBulkTriaging}
      />

      {/* Detail Modal with Embedded Agent Trace Timeline */}
      <RecordDetailModal
        record={activeRecord}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        onSave={handleSaveRecord}
      />
    </PageContainer>
  );
};
