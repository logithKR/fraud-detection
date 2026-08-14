import React, { useState } from 'react';
import { PageContainer } from '../components/layout/PageContainer';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { StatusIndicator } from '../components/common/StatusIndicator';
import { ProgressBar } from '../components/common/ProgressBar';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';
import { InlineAlert } from '../components/common/InlineAlert';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { Select } from '../components/common/Select';
import { ActionCard } from '../components/agent/ActionCard';
import { ConfidenceBadge } from '../components/agent/ConfidenceBadge';
import { TraceViewer } from '../components/agent/TraceViewer';
import { MetricsCard } from '../components/dashboard/MetricsCard';
import { TextInput } from '../components/forms/TextInput';
import { Checkbox } from '../components/forms/Checkbox';
import { ToggleSwitch } from '../components/forms/ToggleSwitch';
import { RadioGroup } from '../components/forms/RadioGroup';
import { FileDropzone } from '../components/forms/FileDropzone';
import { Tabs } from '../components/navigation/Tabs';
import { Breadcrumbs } from '../components/navigation/Breadcrumbs';
import { Accordion } from '../components/common/Accordion';
import { Tooltip } from '../components/common/Tooltip';
import { DropdownMenu } from '../components/dropdowns/DropdownMenu';
import { Avatar } from '../components/avatars/Avatar';
import { Divider } from '../components/layout/Divider';
import { Pagination } from '../components/common/Pagination';
import { EmptyState } from '../components/common/EmptyState';
import { useToastStore } from '../store/toastStore';
import {
  ShieldAlert,
  ShieldCheck,
  Zap,
  GitBranch,
  Search,
  Activity,
  Edit,
  Copy,
  Info,
  Lock,
  Ban,
  DollarSign,
  AlertTriangle,
  Layers,
} from 'lucide-react';
import { TraceStep } from '../types';

export const ComponentLibraryPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalLoading, setModalLoading] = useState(false);
  const [selectVal, setSelectVal] = useState('flagged');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [textInputVal, setTextInputVal] = useState('TXN-8942-US (Wire Transfer $14,250.00)');
  const [checkboxVal, setCheckboxVal] = useState(true);
  const [toggleVal, setToggleVal] = useState(true);
  const [radioVal, setRadioVal] = useState('opt1');
  const [activeTabVal, setActiveTabVal] = useState('tab1');
  const [currentPage, setCurrentPage] = useState(1);
  const addToast = useToastStore((state) => state.addToast);

  const mockSteps: TraceStep[] = [
    {
      step: 1,
      name: 'Payload Ingestion & Feature Extraction',
      type: 'perception',
      details: 'Extracted client IP 185.220.101.5, device hash #dev_994, card BIN #424242, and billing postal code.',
      duration_ms: 12,
    },
    {
      step: 2,
      name: 'AML Sanction & Graph Network Query',
      type: 'tool_call',
      details: 'Queried Redis feature store for past chargebacks and OFAC SDN sanction lists linked to device #dev_994.',
      duration_ms: 38,
    },
    {
      step: 3,
      name: 'Ensemble ML Anomaly Scoring',
      type: 'tool_call',
      details: 'LightGBM + Isolation Forest computed anomaly risk probability score: 0.942 / 1.000 (Critical Risk).',
      duration_ms: 24,
    },
    {
      step: 4,
      name: 'Automated Rule Trigger & Step-Up Auth',
      type: 'reflection',
      details: 'Rule #R-802 triggered: Dispatched 3D-Secure biometric MFA challenge and held swift settlement.',
      duration_ms: 15,
    },
  ];

  const selectOptions = [
    { value: 'flagged', label: 'FLAGGED (HIGH RISK)' },
    { value: 'cleared', label: 'CLEARED (LEGITIMATE)' },
    { value: 'mfa_pending', label: 'MFA PENDING' },
  ];

  const demoTabs = [
    { id: 'tab1', label: 'All Transactions', count: 2410 },
    { id: 'tab2', label: 'Flagged High-Risk', count: 38 },
    { id: 'tab3', label: 'Auto-Blocked', count: 14 },
    { id: 'tab4', label: 'Cleared', count: 2358 },
  ];

  const accordionItems = [
    {
      id: 'acc1',
      title: 'How does the real-time payment risk engine calculate anomaly scores?',
      content:
        'Every incoming transaction event is evaluated through sub-20ms inference pipelines combining IP velocity, device fingerprints, behavioral graph heuristics, and ensemble ML models.',
    },
    {
      id: 'acc2',
      title: 'How do fraud analysts trigger step-up auth and account freezes?',
      content:
        'Investigators can execute one-click MFA challenges, hard-block routing BINs, or escalate flagged transactions to manual compliance review via the real-time action drawer.',
    },
    {
      id: 'acc3',
      title: 'How is the UI kit integrated with backend payment webhooks & ISO 20022 streams?',
      content:
        'Connect your payment gateway webhooks (Stripe, Adyen, FedNow, ISO 20022) to the FastAPI ingestion routes and subscribe in the frontend via WebSocket or polling.',
    },
  ];

  const contextMenuItems = [
    {
      id: 'inspect',
      label: 'Investigate Telemetry',
      icon: <Search className="w-3.5 h-3.5" />,
      onClick: () => addToast('info', 'Investigating transaction signals'),
    },
    {
      id: 'copy_txn',
      label: 'Copy TXN Reference',
      icon: <Copy className="w-3.5 h-3.5" />,
      onClick: () => addToast('success', 'TXN Reference copied to clipboard'),
    },
    {
      id: 'block',
      label: 'Hard-Block Card / BIN',
      icon: <Ban className="w-3.5 h-3.5" />,
      isDestructive: true,
      onClick: () => setIsModalOpen(true),
    },
  ];

  return (
    <PageContainer>
      <div className="border-b border-border pb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
            <Layers className="w-6 h-6 text-accent" />
            Fraud Detection UI Kit — Enterprise Component Library
          </h1>
          <p className="text-xs text-secondary mt-1">
            Complete production-grade UI design system for real-time payment monitoring, AML transaction screening, risk rule engines, and fraud investigator workflows.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => setIsDrawerOpen(!isDrawerOpen)}
          icon={<GitBranch className="w-4 h-4 text-accent" />}
        >
          {isDrawerOpen ? 'Close Trace Drawer' : 'Preview Risk Engine Trace'}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Navigation Tabs & Breadcrumbs */}
        <Card className="space-y-4 md:col-span-2">
          <h3 className="text-sm font-bold text-primary font-mono border-b border-border pb-2 flex items-center justify-between">
            <span>Transaction Stream Tabs & Breadcrumbs</span>
            <Breadcrumbs items={[{ label: 'Risk Operations' }, { label: 'UI Component Catalog' }]} />
          </h3>
          <Tabs tabs={demoTabs} activeTab={activeTabVal} onChange={setActiveTabVal} variant="pills" />
        </Card>

        {/* Buttons & Context Menus */}
        <Card className="space-y-4">
          <h3 className="text-sm font-bold text-primary font-mono border-b border-border pb-2 flex items-center justify-between">
            <span>Action Buttons & Fraud Context Menus</span>
            <DropdownMenu items={contextMenuItems} />
          </h3>
          <div className="flex flex-wrap gap-2">
            <Button variant="primary">Authorize Payment</Button>
            <Button variant="secondary">Trigger Step-Up MFA</Button>
            <Button variant="ghost">Escalate to Compliance</Button>
            <Button variant="destructive" icon={<Ban className="w-3.5 h-3.5" />}>Hard-Block BIN</Button>
            <Tooltip content="Sub-20ms inference latency across distributed edge nodes">
              <Button variant="secondary" icon={<Info className="w-4 h-4 text-accent" />}>Engine Latency</Button>
            </Tooltip>
          </div>
        </Card>

        {/* Badges & Tags */}
        <Card className="space-y-4">
          <h3 className="text-sm font-bold text-primary font-mono border-b border-border pb-2">
            Risk Badges & Anomaly Status Indicators
          </h3>
          <div className="flex flex-wrap gap-2 items-center">
            <Badge variant="neutral">LOW RISK (0.12)</Badge>
            <Badge variant="info">3D-SECURE PASS</Badge>
            <Badge variant="success">AUTO-CLEARED</Badge>
            <Badge variant="warning">SUSPICIOUS VELOCITY</Badge>
            <Badge variant="error">CRITICAL FRAUD (0.94)</Badge>
            <ConfidenceBadge score="HIGH" />
          </div>
        </Card>

        {/* Action Card & Tracing Previews */}
        <Card className="space-y-4 md:col-span-2">
          <h3 className="text-sm font-bold text-primary font-mono border-b border-border pb-2">
            Real-Time Automated Agent Action Cards
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ActionCard
              tool="AML_SANCTION_SCREENING: OFAC_SDN_CHECK"
              status="COMPLETED"
              summary="Direct OFAC & PEP sanction screening passed. Secondary alias flagged for enhanced due diligence review."
              ticket_code="TXN-8942-US"
            />
            <ActionCard
              tool="VELOCITY_ENGINE: CARD_TESTING_DETECTOR"
              status="EXECUTED"
              summary="Detected 14 rapid micro-authorization attempts within 120s across 4 BIN ranges. Automated step-up auth enforced."
              ticket_code="TXN-9102-EU"
            />
          </div>
        </Card>

        {/* Accordions */}
        <Card className="space-y-4 md:col-span-2">
          <h3 className="text-sm font-bold text-primary font-mono border-b border-border pb-2">
            Payment Risk Architecture & Investigator FAQs
          </h3>
          <Accordion items={accordionItems} defaultOpenId="acc1" />
        </Card>

        {/* Form Controls, Inputs & File Upload */}
        <Card className="space-y-4 md:col-span-2">
          <h3 className="text-sm font-bold text-primary font-mono border-b border-border pb-2">
            Risk Parameters, Filter Controls & Batch Upload
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <TextInput
                label="TRANSACTION REFERENCE / CARDHOLDER"
                value={textInputVal}
                onChange={(e) => setTextInputVal(e.target.value)}
                icon={<Search className="w-4 h-4 text-muted" />}
              />
              <div className="flex items-center gap-6 pt-1">
                <Checkbox checked={checkboxVal} onChange={setCheckboxVal} label="Live Webhook Stream" />
                <ToggleSwitch checked={toggleVal} onChange={setToggleVal} label="Auto-Block Anomaly (>0.90)" />
              </div>
              <RadioGroup
                label="ENFORCEMENT STRATEGY"
                value={radioVal}
                onChange={setRadioVal}
                options={[
                  {
                    value: 'opt1',
                    label: 'Automated ML Triage & Blocking',
                    description: 'Zero-latency automated rule execution on ISO 20022 payloads.',
                  },
                  {
                    value: 'opt2',
                    label: 'Human-in-the-Loop Review',
                    description: 'Hold suspicious high-value transfers for compliance officer sign-off.',
                  },
                ]}
              />
            </div>
            <FileDropzone onFileSelect={(files) => addToast('success', `${files.length} transaction batch file(s) imported for offline scoring.`)} />
          </div>
        </Card>

        {/* Custom Select & Metrics */}
        <Card className="space-y-4">
          <h3 className="text-sm font-bold text-primary font-mono border-b border-border pb-2">
            Risk Filters & Live Telemetry Metrics
          </h3>
          <Select label="FILTER BY RISK STATUS" options={selectOptions} value={selectVal} onChange={setSelectVal} />
          <MetricsCard
            label="PREVENTED FRAUD VOLUME"
            value="$1.42M"
            change="+14.2% prevented"
            isPositive
            icon={<ShieldCheck className="w-4 h-4 text-success" />}
          />
        </Card>

        {/* Progress & Skeletons */}
        <Card className="space-y-4">
          <h3 className="text-sm font-bold text-primary font-mono border-b border-border pb-2">
            Risk Engine Capacity & Loading Skeletons
          </h3>
          <ProgressBar label="Risk Engine Rule Saturation" value={78} showPercent />
          <ProgressBar label="Real-Time WebSocket Transaction Stream" isIndeterminate />
          <LoadingSkeleton rows={2} className="h-6 w-full" />
        </Card>
      </div>

      {/* Embedded Drawer Preview */}
      {isDrawerOpen && (
        <div className="fixed top-0 right-0 w-96 h-screen border-l border-border bg-surface shadow-2xl z-40">
          <TraceViewer steps={mockSteps} isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
        </div>
      )}

      <ConfirmModal
        isOpen={isModalOpen}
        title="Hard-Block Cardholder & BIN"
        message="Are you sure you want to blacklist this cardholder entity and reject all subsequent real-time payments?"
        isDestructive
        isLoading={modalLoading}
        onConfirm={() => {
          setModalLoading(true);
          setTimeout(() => {
            setModalLoading(false);
            setIsModalOpen(false);
            addToast('success', 'Cardholder entity successfully blacklisted across all payment gateways.');
          }, 1000);
        }}
        onClose={() => setIsModalOpen(false)}
      />
    </PageContainer>
  );
};

