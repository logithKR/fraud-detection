import React, { useState } from 'react';
import { PageContainer } from '../components/layout/PageContainer';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { StatusIndicator } from '../components/common/StatusIndicator';
import { ProgressBar } from '../components/common/ProgressBar';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';
import { EmptyState } from '../components/common/EmptyState';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { InlineAlert } from '../components/common/InlineAlert';
import { Pagination } from '../components/common/Pagination';
import { ActionCard } from '../components/agent/ActionCard';
import { ConfidenceBadge } from '../components/agent/ConfidenceBadge';
import { StreamingStatusIndicator } from '../components/agent/StreamingStatusIndicator';
import { TraceViewer } from '../components/agent/TraceViewer';
import { SuggestedPrompts } from '../components/agent/SuggestedPrompts';
import { RecordFilterBar } from '../components/records/RecordFilterBar';
import { RecordTable } from '../components/records/RecordTable';
import { useToastStore } from '../store/toastStore';
import {
  Boxes,
  Zap,
  Trash2,
  Bell,
  Bot,
  Layers,
  Terminal,
  ShieldCheck,
} from 'lucide-react';
import { TraceStep, RecordItem } from '../types';

export const ComponentLibraryPage: React.FC = () => {
  const { addToast } = useToastStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTraceOpen, setIsTraceOpen] = useState(false);
  const [page, setPage] = useState(1);

  const [filterSearch, setFilterSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [filterSeverity, setFilterSeverity] = useState('ALL');
  const [selectedRowIds, setSelectedRowIds] = useState<number[]>([101]);

  const sampleSteps: TraceStep[] = [
    {
      step: 1,
      type: 'perception',
      name: 'Perception & Intent Analysis',
      description: "Parsing prompt: 'Triage INC-101 and calculate SLA breach risk score'",
      status: 'success',
      timestamp: '10:14:02',
    },
    {
      step: 2,
      type: 'plan',
      name: 'Strategy Formulation',
      description: 'Planned execution path: get_incident_details -> calculate_sla_impact -> update_incident_status',
      status: 'success',
      timestamp: '10:14:03',
    },
    {
      step: 3,
      type: 'tool_call',
      name: 'Tool Result: get_incident_details',
      description: "Fetched record INC-101: 'Production Database Connection Pool Exhaustion'",
      status: 'success',
      timestamp: '10:14:04',
      data: { tool: 'get_incident_details', ticket_code: 'INC-101' },
    },
    {
      step: 4,
      type: 'observation',
      name: 'Tool Result: calculate_sla_impact',
      description: 'SLA Target: 1h | Risk Score: 95% (Immediate Tier-3 Escalation)',
      status: 'success',
      timestamp: '10:14:05',
    },
    {
      step: 5,
      type: 'reflection',
      name: 'Confidence Reflection Pass',
      description: 'Confidence Score: HIGH. Verified facts against SQLite DB state.',
      status: 'success',
      timestamp: '10:14:06',
    },
  ];

  const sampleRecords: RecordItem[] = [
    {
      id: 101,
      ticket_code: 'INC-101',
      title: 'Production Database Connection Pool Exhaustion',
      description: 'Primary PostgreSQL cluster in US-East failing incoming connections.',
      status: 'OPEN',
      severity: 'CRITICAL',
      assignee: 'DevOps On-Call',
      ai_summary: 'Pending AI Triage: High risk of cascading outage.',
      ai_category: 'Infrastructure',
      created_at: '2026-08-13T10:00:00Z',
      updated_at: '2026-08-13T10:05:00Z',
    },
    {
      id: 102,
      ticket_code: 'INC-102',
      title: 'Payment Gateway Webhook Timeout',
      description: 'Stripe webhook callbacks failing with 504 Gateway Timeout.',
      status: 'IN_PROGRESS',
      severity: 'HIGH',
      assignee: 'Sarah Jenkins',
      ai_summary: 'AI Triage: Verified payment webhook queue backlog.',
      ai_category: 'Integrations',
      created_at: '2026-08-13T09:30:00Z',
      updated_at: '2026-08-13T09:40:00Z',
    },
    {
      id: 103,
      ticket_code: 'INC-103',
      title: 'SSO Authentication Token Expiry Bug',
      description: 'Users logged out prematurely after 15 minutes due to clock skew.',
      status: 'TRIAGED',
      severity: 'MEDIUM',
      assignee: 'Alex Rivera',
      ai_summary: 'AI Triage: Verified Okta token TTL configuration mismatch.',
      ai_category: 'Authentication',
      created_at: '2026-08-13T08:15:00Z',
      updated_at: '2026-08-13T08:30:00Z',
    },
  ];

  return (
    <div className="flex h-full min-h-screen bg-page">
      <div className="flex-1 overflow-y-auto">
        <PageContainer className="space-y-10">
          {/* Section Header */}
          <div className="border-b border-border pb-6 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-accent font-mono text-xs font-semibold mb-1">
                <Boxes className="w-4 h-4" />
                WHITE-THEME DESIGN SYSTEM & UI COMPONENT SHOWCASE
              </div>
              <h1 className="text-2xl font-bold text-primary tracking-tight">Complete UI Library Showcase</h1>
              <p className="text-xs text-secondary">
                Interactive preview of all reusable components, semantic tokens, and trace viewer elements.
              </p>
            </div>

            <Button
              variant="primary"
              onClick={() => setIsTraceOpen(!isTraceOpen)}
              icon={<Layers className="w-4 h-4" />}
            >
              {isTraceOpen ? 'Hide Trace Drawer' : 'Toggle Trace Drawer'}
            </Button>
          </div>

          {/* 1. Buttons & Button States */}
          <section className="space-y-4">
            <h2 className="text-sm font-mono font-bold text-primary uppercase tracking-wider flex items-center gap-2">
              <Zap className="w-4 h-4 text-accent" />
              1. Buttons & Button States
            </h2>

            <Card className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono text-muted block">VARIANTS:</span>
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary">Primary Action</Button>
                  <Button variant="secondary">Secondary Action</Button>
                  <Button variant="ghost">Ghost Button</Button>
                  <Button variant="destructive" icon={<Trash2 className="w-4 h-4" />}>
                    Destructive Action
                  </Button>
                  <Button variant="icon" title="Settings Icon">
                    <Zap className="w-4 h-4 text-accent" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-muted block">SIZES:</span>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm">Small (sm)</Button>
                  <Button size="md">Medium (md)</Button>
                  <Button size="lg">Large (lg)</Button>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-muted block">LOADING & DISABLED STATES:</span>
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary" isLoading={true}>
                    Processing Request
                  </Button>
                  <Button variant="secondary" isLoading={true}>
                    Updating State
                  </Button>
                  <Button variant="primary" disabled={true}>
                    Disabled State
                  </Button>
                  <Button variant="destructive" disabled={true}>
                    Disabled Destructive
                  </Button>
                </div>
              </div>
            </Card>
          </section>

          {/* 2. Badges & Indicators */}
          <section className="space-y-4">
            <h2 className="text-sm font-mono font-bold text-primary uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-success" />
              2. Badges, Indicators & Confidence Tokens
            </h2>

            <Card className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-3">
                <span className="text-xs font-mono text-muted block">SEMANTIC BADGES:</span>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="neutral">NEUTRAL</Badge>
                  <Badge variant="info">INFO / TRIAGED</Badge>
                  <Badge variant="success">SUCCESS / RESOLVED</Badge>
                  <Badge variant="warning">WARNING / IN_PROGRESS</Badge>
                  <Badge variant="error">ERROR / ESCALATED</Badge>
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-xs font-mono text-muted block">STATUS DOT INDICATORS:</span>
                <div className="flex flex-col gap-2">
                  <StatusIndicator status="online" label="System Reactive Loop Online" />
                  <StatusIndicator status="processing" label="Executing Agent Step" />
                  <StatusIndicator status="idle" label="Standby Mode" />
                  <StatusIndicator status="error" label="Connection Failed" />
                  <StatusIndicator status="offline" label="Service Offline" />
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-xs font-mono text-muted block">AGENT CONFIDENCE SCORES:</span>
                <div className="flex flex-col items-start gap-2">
                  <ConfidenceBadge score="HIGH" />
                  <ConfidenceBadge score="MEDIUM" />
                  <ConfidenceBadge score="LOW" />
                </div>
              </div>
            </Card>
          </section>

          {/* 3. Feedback Systems */}
          <section className="space-y-4">
            <h2 className="text-sm font-mono font-bold text-primary uppercase tracking-wider flex items-center gap-2">
              <Bell className="w-4 h-4 text-warning" />
              3. Feedback Systems, Toast Alerts & Modals
            </h2>

            <Card className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono text-muted block">STACKABLE TOAST NOTIFICATION TRIGGERS:</span>
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="secondary" onClick={() => addToast('success', 'Incident INC-101 triaged successfully!')}>
                    Trigger Success Toast
                  </Button>
                  <Button variant="secondary" onClick={() => addToast('error', 'Failed to connect to gateway service')}>
                    Trigger Error Toast
                  </Button>
                  <Button variant="secondary" onClick={() => addToast('warning', 'SLA breach threshold approaching (85%)')}>
                    Trigger Warning Toast
                  </Button>
                  <Button variant="secondary" onClick={() => addToast('info', 'Mock mode active for local demonstration')}>
                    Trigger Info Toast
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-muted block">DESTRUCTIVE CONFIRM MODAL:</span>
                <Button variant="destructive" onClick={() => setIsModalOpen(true)}>
                  Open Confirm Modal Dialog
                </Button>
              </div>

              <div className="space-y-3">
                <span className="text-xs font-mono text-muted block">PERSISTENT INLINE ALERT BANNERS:</span>
                <div className="space-y-2">
                  <InlineAlert type="info" title="System Context">
                    MOCK_MODE is enabled by default in backend configuration.
                  </InlineAlert>
                  <InlineAlert type="success" title="Triage Verified">
                    All 4 tool call observations executed with zero exceptions.
                  </InlineAlert>
                  <InlineAlert type="warning" title="Queue Backlog Warning">
                    12 webhook events pending retry processing.
                  </InlineAlert>
                  <InlineAlert type="error" title="SLA Breach Alert">
                    High severity ticket INC-105 exceeded 1-hour resolution window.
                  </InlineAlert>
                </div>
              </div>
            </Card>
          </section>

          {/* 4. Progress Bars, Skeletons & Empty States */}
          <section className="space-y-4">
            <h2 className="text-sm font-mono font-bold text-primary uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-500" />
              4. Progress Bars, Skeletons & Empty States
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="space-y-4">
                <span className="text-xs font-mono text-muted block">PROGRESS BARS:</span>
                <ProgressBar value={75} label="Determinate Execution Progress" showPercent={true} />
                <ProgressBar isIndeterminate={true} label="Indeterminate SSE Stream Loading" />

                <span className="text-xs font-mono text-muted block pt-2">LOADING SHIMMER SKELETONS:</span>
                <LoadingSkeleton rows={3} className="h-8" />
              </Card>

              <Card className="flex flex-col justify-center">
                <span className="text-xs font-mono text-muted block mb-2">REUSABLE EMPTY STATE COMPONENT:</span>
                <EmptyState
                  title="No Agent Logs Found"
                  description="Start a new triage session or execute an automated prompt to populate activity history."
                  actionLabel="Create Session"
                  onAction={() => addToast('info', 'New session action triggered')}
                />
              </Card>
            </div>
          </section>

          {/* 5. AI Agent Components */}
          <section className="space-y-4">
            <h2 className="text-sm font-mono font-bold text-primary uppercase tracking-wider flex items-center gap-2">
              <Bot className="w-4 h-4 text-accent" />
              5. AI Agent Specific UI Components
            </h2>

            <Card className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono text-muted block">SYSTEM LOG ACTION CARDS (MONOSPACE TOOL LOGS):</span>
                <ActionCard
                  tool="calculate_sla_impact"
                  status="success"
                  summary="SLA Target: 1h | Risk Score: 95% (Immediate Tier-3 Escalation Required)"
                  ticket_code="INC-101"
                />
                <ActionCard
                  tool="update_incident_status"
                  status="running"
                  summary="Mutating ticket status in SQLite DB..."
                  ticket_code="INC-101"
                />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-muted block">STREAMING STEP STATUS INDICATOR:</span>
                <StreamingStatusIndicator statusText="Step 3: Invoking get_incident_details(ticket_code='INC-101')" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-muted block">SUGGESTED PROMPT PILL CARDS:</span>
                <SuggestedPrompts onSelectPrompt={(p) => addToast('info', `Selected: "${p}"`)} />
              </div>
            </Card>
          </section>

          {/* 6. Data Controls & Table */}
          <section className="space-y-4 pb-12">
            <h2 className="text-sm font-mono font-bold text-primary uppercase tracking-wider flex items-center gap-2">
              <Terminal className="w-4 h-4 text-accent" />
              6. Data Controls & Incident Table Primitive
            </h2>

            <div className="space-y-4">
              <RecordFilterBar
                search={filterSearch}
                onSearchChange={setFilterSearch}
                statusFilter={filterStatus}
                onStatusChange={setFilterStatus}
                severityFilter={filterSeverity}
                onSeverityChange={setFilterSeverity}
                onReset={() => {
                  setFilterSearch('');
                  setFilterStatus('ALL');
                  setFilterSeverity('ALL');
                }}
              />

              <RecordTable
                records={sampleRecords}
                selectedIds={selectedRowIds}
                onSelectRow={(id) =>
                  setSelectedRowIds((prev) =>
                    prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
                  )
                }
                onSelectAll={() =>
                  setSelectedRowIds((prev) =>
                    prev.length === sampleRecords.length ? [] : sampleRecords.map((r) => r.id)
                  )
                }
                onViewRecord={(r) => addToast('info', `Viewing record: ${r.ticket_code}`)}
              />

              <Pagination
                currentPage={page}
                totalPages={4}
                onPageChange={(p) => setPage(p)}
              />
            </div>
          </section>
        </PageContainer>
      </div>

      <ConfirmModal
        isOpen={isModalOpen}
        title="Escalate Incident Ticket"
        message="Are you sure you want to escalate INC-105 to the Tier-3 Infrastructure Team? This will send an alert notification to on-call engineers."
        confirmLabel="Confirm Escalation"
        isDestructive={true}
        onConfirm={() => {
          setIsModalOpen(false);
          addToast('success', 'Incident escalated to Tier-3 Infrastructure Lead');
        }}
        onClose={() => setIsModalOpen(false)}
      />

      <TraceViewer
        steps={sampleSteps}
        isOpen={isTraceOpen}
        onClose={() => setIsTraceOpen(false)}
      />
    </div>
  );
};
