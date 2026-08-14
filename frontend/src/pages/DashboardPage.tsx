import React, { useState, useEffect } from 'react';
import { PageContainer } from '../components/layout/PageContainer';
import { MetricsCard } from '../components/dashboard/MetricsCard';
import { ActivityChart } from '../components/dashboard/ActivityChart';
import { RecentActivityTable } from '../components/dashboard/RecentActivityTable';
import { InlineAlert } from '../components/common/InlineAlert';
import { Button } from '../components/common/Button';
import { Bot, CheckCircle2, Clock, AlertTriangle, Plus } from 'lucide-react';
import { fetchApi } from '../services/api';
import { MetricsData, AgentRun } from '../types';
import { useSessionStore } from '../store/sessionStore';

interface DashboardPageProps {
  onNavigateToAgent: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigateToAgent }) => {
  const [metrics, setMetrics] = useState<MetricsData | null>(null);
  const [runs, setRuns] = useState<AgentRun[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const { setStreamingSteps, setTracePanelOpen } = useSessionStore();

  useEffect(() => {
    async function loadDashboardData() {
      try {
        setIsLoading(true);
        setLoadError(null);
        const [mRes, rRes] = await Promise.all([
          fetchApi<MetricsData>('/metrics'),
          fetchApi<{ items: AgentRun[] }>('/agent/runs?limit=10'),
        ]);
        setMetrics(mRes);
        setRuns(rRes.items);
      } catch (err: any) {
        console.error('Failed to load dashboard metrics', err);
        setLoadError('Unable to connect to backend API on port 8000. Start backend server to view live data.');
      } finally {
        setIsLoading(false);
      }
    }
    loadDashboardData();
  }, []);

  const handleViewTrace = (run: AgentRun) => {
    setStreamingSteps(run.plan_trace || []);
    setTracePanelOpen(true);
  };

  return (
    <PageContainer>
      {/* System Info Banner */}
      <InlineAlert type="info" title="PRODUCTION-GRADE AGENT PLATFORM SCAFFOLD">
        Reactive agent loop connected to SQLite app state via Server-Sent Events (SSE). Mock mode active for deterministic offline execution.
      </InlineAlert>

      {/* Connection Error Banner */}
      {loadError && (
        <InlineAlert type="warning" title="Backend Connection Alert">
          {loadError}
        </InlineAlert>
      )}

      {/* Action Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-primary">Operations Overview</h1>
          <p className="text-xs text-muted">Live agent metrics and incident triage metrics</p>
        </div>
        <Button
          variant="primary"
          onClick={onNavigateToAgent}
          icon={<Plus className="w-4 h-4" />}
        >
          Start New Agent Session
        </Button>
      </div>

      {/* Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricsCard
          label="TOTAL AGENT RUNS"
          value={metrics ? metrics.total_agent_runs : (isLoading ? '...' : '—')}
          change={metrics ? "+14.2%" : undefined}
          isPositive={true}
          icon={<Bot className="w-5 h-5 text-accent" />}
        />
        <MetricsCard
          label="SUCCESS RATE"
          value={metrics ? `${metrics.success_rate}%` : (isLoading ? '...' : '—')}
          change={metrics ? "+2.1%" : undefined}
          isPositive={true}
          icon={<CheckCircle2 className="w-5 h-5 text-success" />}
        />
        <MetricsCard
          label="AVG TIME SAVED"
          value={metrics ? `${metrics.avg_time_saved_mins}m` : (isLoading ? '...' : '—')}
          change={metrics ? "+3.4m" : undefined}
          isPositive={true}
          icon={<Clock className="w-5 h-5 text-accent" />}
        />
        <MetricsCard
          label="ESCALATION RATE"
          value={metrics ? `${metrics.escalation_rate}%` : (isLoading ? '...' : '—')}
          change={metrics ? "-1.5%" : undefined}
          isPositive={true}
          icon={<AlertTriangle className="w-5 h-5 text-warning" />}
        />
      </div>

      {/* Activity Recharts Graph */}
      {metrics?.daily_runs_chart && (
        <ActivityChart data={metrics.daily_runs_chart} />
      )}

      {/* Recent Agent Runs Table */}
      <RecentActivityTable
        runs={runs}
        onViewTrace={handleViewTrace}
        isLoading={isLoading}
      />
    </PageContainer>
  );
};
