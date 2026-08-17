import React, { useState, useEffect } from 'react';
import { PageContainer } from '../components/layout/PageContainer';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { InlineAlert } from '../components/common/InlineAlert';
import { ProgressBar } from '../components/common/ProgressBar';
import { Tooltip } from '../components/common/Tooltip';
import { ActionCard } from '../components/agent/ActionCard';
import { TraceStep } from '../types';
import { useToastStore } from '../store/toastStore';
import {
  ShieldAlert,
  ShieldCheck,
  Zap,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Activity,
  Users,
  GitBranch,
  Search,
  CheckCircle2,
  Clock,
  DollarSign,
  Layers,
  Smartphone,
  Globe,
  Radio,
  Server,
  Lock,
  Ban,
  Eye,
  RefreshCw,
  BellRing,
  Bot,
  Terminal,
  Wrench,
  HelpCircle,
} from 'lucide-react';

interface SimulatedVictim {
  id: string;
  name: string;
  location: string;
  amount: string;
  beneficiary: string;
  muleAccount: string;
  time: string;
  matchScore: number;
  status: 'PENDING_WARNING' | 'WARNED' | 'INTERCEPTED' | 'HELD';
  deviation: string;
}

export const CampaignDashboardPage: React.FC = () => {
  const addToast = useToastStore((state) => state.addToast);
  const [selectedCampaign, setSelectedCampaign] = useState('024');
  const [activeDataCategory, setActiveDataCategory] = useState<'customer' | 'txn' | 'beneficiary' | 'device' | 'behavior' | 'moneyflow'>('moneyflow');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationStep, setSimulationStep] = useState(0);

  const [isAgentRunning, setIsAgentRunning] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeAgentIndex, setActiveAgentIndex] = useState<number | null>(null);
  const [agentSteps, setAgentSteps] = useState<TraceStep[]>([]);
  const [activeActionCard, setActiveActionCard] = useState<{
    tool: string;
    status: string;
    summary: string;
    ticket_code: string;
    amount?: string;
  } | null>(null);

  const [activeVictims, setActiveVictims] = useState<SimulatedVictim[]>([
    {
      id: 'TXN-90145',
      name: 'Customer CUS1089 (Rajesh V.)',
      location: 'Bangalore',
      amount: '₹49,000',
      beneficiary: 'BEN002 (MULE002)',
      muleAccount: 'ACC-MULE-002',
      time: '10:45 AM (Just Now)',
      matchScore: 96,
      status: 'PENDING_WARNING',
      deviation: '+340% above avg',
    },
    {
      id: 'TXN-90146',
      name: 'Customer CUS1104 (Priya M.)',
      location: 'Chennai',
      amount: '₹51,500',
      beneficiary: 'BEN001 (MULE001)',
      muleAccount: 'ACC-MULE-001',
      time: '10:48 AM (2 min ago)',
      matchScore: 94,
      status: 'WARNED',
      deviation: '+410% above avg',
    },
    {
      id: 'TXN-90147',
      name: 'Customer CUS1142 (Anand K.)',
      location: 'Hyderabad',
      amount: '₹48,200',
      beneficiary: 'BEN002 (MULE002)',
      muleAccount: 'ACC-MULE-002',
      time: '10:52 AM (Queued)',
      matchScore: 91,
      status: 'HELD',
      deviation: '+290% above avg',
    },
  ]);

  useEffect(() => {
    const channel = new BroadcastChannel('fraudguard-alerts');

    const handleNewTxn = (data: any) => {
      if (data && (data.type === 'FRAUD_INTERCEPTED' || data.txnId)) {
        setActiveVictims((prev) => {
          if (prev.some((v) => v.id === data.txnId)) return prev;
          const newVictim: SimulatedVictim = {
            id: data.txnId || `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
            name: data.from || 'Customer CUS1089 (Rajesh V.)',
            location: data.location || 'Bangalore',
            amount: `₹${(data.amount || 49000).toLocaleString('en-IN')}`,
            deviation: data.deviation || '+340% above avg',
            beneficiary: data.beneficiary || 'BEN002 (MULE002)',
            muleAccount: data.muleAccount || 'ACC-MULE-002',
            matchScore: data.confidence || 96,
            status: 'PENDING_WARNING',
            time: data.time || `${new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })} (Just Now)`,
          };
          return [newVictim, ...prev];
        });
        addToast('error', `🚨 LIVE SCAN INTERCEPT: ${data.txnId} from ${data.from || 'Rajesh V.'} (₹${(data.amount || 49000).toLocaleString('en-IN')}) added to queue!`);
      }
    };

    channel.onmessage = (ev) => handleNewTxn(ev.data);

    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'fraudguard_live_txn' && e.newValue) {
        try {
          const payload = JSON.parse(e.newValue);
          handleNewTxn(payload);
        } catch (err) {}
      }
    };
    window.addEventListener('storage', handleStorage);

    return () => {
      channel.close();
      window.removeEventListener('storage', handleStorage);
    };
  }, [addToast]);

  const handleTriggerAction = (victimId: string, action: 'warn' | 'hold' | 'freeze') => {
    setActiveVictims((prev) =>
      prev.map((v) => {
        if (v.id === victimId) {
          if (action === 'warn') return { ...v, status: 'WARNED' };
          if (action === 'hold') return { ...v, status: 'HELD' };
          if (action === 'freeze') return { ...v, status: 'INTERCEPTED' };
        }
        return v;
      })
    );
    if (action === 'warn') addToast('success', `Pre-Transaction Push & SMS Warning sent to ${victimId}`);
    if (action === 'hold') addToast('warning', `2-Hour Escrow Hold enforced on ${victimId}`);
    if (action === 'freeze') addToast('error', `Mule Routing Node frozen for ${victimId}`);
  };


  const runAgentWorkflow = async () => {
    if (isAgentRunning) return;
    setIsDrawerOpen(true);
    setIsAgentRunning(true);
    addToast('info', 'Autonomous Sentinel Agent Workflow initiated across pending victim queue.');

    for (let i = 0; i < activeVictims.length; i++) {
      const victim = activeVictims[i];
      setActiveAgentIndex(i);
      setAgentSteps([]);
      setActiveActionCard(null);

      // Step 1: Perception
      await new Promise(r => setTimeout(r, 650));
      setAgentSteps([
        {
          step: 1,
          name: 'ISO 20022 Telemetry Ingestion',
          type: 'perception',
          details: `Extracted real-time payment payload for ${victim.id}: ${victim.name} -> ${victim.amount} to ${victim.beneficiary}.`,
          duration_ms: 14,
        }
      ]);

      // Step 2: Graph Tool
      await new Promise(r => setTimeout(r, 750));
      setAgentSteps(prev => [
        ...prev,
        {
          step: 2,
          name: 'NetworkX Graph Traversal',
          type: 'tool_call',
          details: `Traversed node hops to ${victim.beneficiary} (Velocity: 42s). Coordinated fan-in cluster detected.`,
          duration_ms: 38,
        }
      ]);

      // Step 3: Cosine Model
      await new Promise(r => setTimeout(r, 650));
      setAgentSteps(prev => [
        ...prev,
        {
          step: 3,
          name: 'Campaign #024 Cosine Match',
          type: 'tool_call',
          details: `Cosine distance vector similarity computed: ${victim.matchScore}% [CONFIRMED THREAT VECTOR].`,
          duration_ms: 22,
        }
      ]);

      // Step 4: Reflection & Intercept
      await new Promise(r => setTimeout(r, 600));
      setAgentSteps(prev => [
        ...prev,
        {
          step: 4,
          name: 'Pre-Debit Interstitial Warning',
          type: 'reflection',
          details: `Rule #SENTINEL-INTERCEPT executed. Pre-clearance hold enforced; warning interstitial dispatched.`,
          duration_ms: 18,
        }
      ]);

      setActiveActionCard({
        tool: 'NPCI_PRE_DEBIT_INTERCEPT',
        status: 'EXECUTED',
        summary: `Warning interstitial dispatched to ${victim.name}. Escrow hold active before fund debit.`,
        ticket_code: victim.id,
        amount: victim.amount,
      });

      // Update victim status
      setActiveVictims(prev => prev.map((v, idx) => idx === i ? { ...v, status: 'WARNED' } : v));
      addToast('success', `SENTINEL: ${victim.id} intercepted! ${victim.name} protected.`);

      await new Promise(r => setTimeout(r, 800));
    }

    setIsAgentRunning(false);
    setActiveAgentIndex(null);
    addToast('success', '✓ All victim transactions intercepted in pre-clearance escrow!');
  };

  const runSimulation = () => {
    setIsSimulating(true);
    setSimulationStep(1);
    addToast('info', 'Incoming Transaction Telemetry Ingested: ₹50,400 from Bangalore');

    setTimeout(() => {
      setSimulationStep(2);
      addToast('info', 'Feature Normalization & Graph Node Mapping against Historical Clusters...');
    }, 1200);

    setTimeout(() => {
      setSimulationStep(3);
      addToast('warning', 'Match Found! Campaign #024 Fingerprint (97.4% Similarity Score)');
    }, 2400);

    setTimeout(() => {
      setSimulationStep(4);
      const newVictim: SimulatedVictim = {
        id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
        name: 'Customer CUS1198 (Sneha R.)',
        location: 'Bangalore',
        amount: '₹50,400',
        beneficiary: 'BEN001 (MULE001)',
        muleAccount: 'ACC-MULE-001',
        time: 'Just Now (Real-Time)',
        matchScore: 98,
        status: 'PENDING_WARNING',
        deviation: '+365% above avg',
      };
      setActiveVictims((prev) => [newVictim, ...prev]);
      setIsSimulating(false);
      addToast('success', '🚨 PREDICTIVE EARLY WARNING GENERATED: Victim Intercepted Before Fund Loss!');
    }, 3800);
  };

  return (
    <PageContainer>
      <div className={`transition-all duration-300 ease-in-out space-y-6 ${isDrawerOpen ? "lg:mr-[490px]" : "mr-0"}`}>

      {/* Top Banner with System Objective */}
      <div className="bg-gradient-to-r from-accent/15 via-elevated to-surface border border-accent/30 rounded-2xl p-5 shadow-sm space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-accent text-white uppercase tracking-wider flex items-center gap-1.5">
                <Radio className="w-3 h-3 animate-pulse" /> LIVE CAMPAIGN RADAR
              </span>
              <span className="text-xs font-mono text-muted">CAMPAIGN-LEVEL MULTI-VICTIM INTELLIGENCE</span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-primary flex items-center gap-2">
              AI-Based Fraud Campaign Pattern Detection & Early Warning System
            </h1>
            <p className="text-xs text-secondary max-w-4xl leading-relaxed">
              <strong>Core Objective:</strong> When one fraud case is detected, learn its pattern, compare it with other victims and transactions, identify the underlying coordinated fraud campaign, and use the discovered fingerprint to <em>detect and warn potential future victims before they lose money</em>.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="primary"
              onClick={runSimulation}
              isLoading={isSimulating}
              icon={<Zap className="w-4 h-4" />}
            >
              {isSimulating ? 'Evaluating Campaign Graph...' : 'Simulate Attack & Intercept'}
            </Button>
          </div>
        </div>

        {/* Real-time simulation progress bar if active */}
        {isSimulating && (
          <div className="p-3 bg-surface border border-accent/40 rounded-xl space-y-2 text-xs font-mono animate-fade-in">
            <div className="flex items-center justify-between text-accent font-semibold">
              <span className="flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-accent" />
                {simulationStep === 1 && '1/4: Ingesting Transaction Stream & Normalizing Features...'}
                {simulationStep === 2 && '2/4: Querying Graph Engine & Historical Mule Node Hops...'}
                {simulationStep === 3 && '3/4: Matching Campaign #024 Fingerprint (Cosine Similarity: 0.974)...'}
                {simulationStep === 4 && '4/4: Triggering Predictive Early Warning Notification...'}
              </span>
              <span>Step {simulationStep} of 4</span>
            </div>
            <ProgressBar value={simulationStep * 25} />
          </div>
        )}
      </div>

      {/* KPI Metrics Ribbon (Adaptive Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card className="p-4 space-y-2 border-l-4 border-l-accent min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono text-muted uppercase font-semibold truncate">Active Campaigns</span>
            <div className="p-1.5 rounded-md bg-accent/10 text-accent shrink-0">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-1.5">
            <span className="text-xl sm:text-2xl font-bold font-mono text-primary">3 Coordinated</span>
            <span className="text-[10px] font-mono text-warning bg-warning-bg px-2 py-0.5 rounded font-semibold border border-warning-border shrink-0">
              High Severity
            </span>
          </div>
          <p className="text-[11px] text-muted font-sans leading-snug">Identified across 42 interrelated victim nodes</p>
        </Card>

        <Card className="p-4 space-y-2 border-l-4 border-l-success min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono text-muted uppercase font-semibold truncate">Pre-Loss Interceptions</span>
            <div className="p-1.5 rounded-md bg-success-bg text-success shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-1.5">
            <span className="text-xl sm:text-2xl font-bold font-mono text-primary">24 Victims</span>
            <span className="text-[10px] font-mono text-success bg-success-bg px-2 py-0.5 rounded font-semibold border border-success-border shrink-0">
              +100% Protected
            </span>
          </div>
          <p className="text-[11px] text-muted font-sans leading-snug">Warned before fund authorization executed</p>
        </Card>

        <Card className="p-4 space-y-2 border-l-4 border-l-accent min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono text-muted uppercase font-semibold truncate">Total Loss Prevented</span>
            <div className="p-1.5 rounded-md bg-accent/10 text-accent shrink-0">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-1.5">
            <span className="text-xl sm:text-2xl font-bold font-mono text-primary">₹1.42 Crore</span>
            <span className="text-[10px] font-mono text-success font-semibold shrink-0">
              $172,000 USD
            </span>
          </div>
          <p className="text-[11px] text-muted font-sans leading-snug">Average scam payload: ₹47,820 per attempt</p>
        </Card>

        <Card className="p-4 space-y-2 border-l-4 border-l-purple-500 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono text-muted uppercase font-semibold truncate">Detection-To-Warning</span>
            <div className="p-1.5 rounded-md bg-purple-500/10 text-purple-600 shrink-0">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-1.5">
            <span className="text-xl sm:text-2xl font-bold font-mono text-primary">14.2 sec</span>
            <span className="text-[10px] font-mono text-accent bg-accent/10 px-2 py-0.5 rounded font-semibold border border-accent/20 shrink-0">
              Sub-Minute
            </span>
          </div>
          <p className="text-[11px] text-muted font-sans leading-snug">From initial incident report to network fingerprint</p>
        </Card>
      </div>

      {/* Two Levels of Detection: Level 1 vs Level 2 */}
      <Card className="p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border pb-3 gap-2">
          <div>
            <h2 className="text-base font-bold text-primary flex items-center gap-2">
              <GitBranch className="w-5 h-5 text-accent" />
              Paradigm Shift: Level 1 Transaction Detection ➔ Level 2 Campaign Pattern Detection
            </h2>
            <p className="text-xs text-secondary">
              Moving from isolated single-transaction scoring to collective fraud campaign graph intelligence
            </p>
          </div>
          <Badge variant="info" size="md">CORE INNOVATION</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Level 1 Card */}
          <div className="bg-elevated/40 border border-border rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-secondary uppercase flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-secondary"></span> Level 1 — Individual Transaction
              </span>
              <Badge variant="neutral">TRADITIONAL</Badge>
            </div>
            <p className="text-secondary leading-relaxed">
              Evaluates one isolated transaction at a time: amount deviation, account age, new beneficiary, device IP hash.
            </p>
            <div className="p-3 bg-surface border border-border rounded-lg space-y-1.5 font-mono text-[11px]">
              <div className="flex justify-between text-muted">
                <span>Victim A ➔ BEN001</span>
                <span className="text-primary font-bold">₹50,000</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Anomaly Score:</span>
                <span className="text-warning font-semibold">0.68 (Suspicious, but lacks network context)</span>
              </div>
              <div className="text-[10px] text-muted italic">Result: Might pass unnoticed or prompt a weak warning.</div>
            </div>
          </div>

          {/* Level 2 Card */}
          <div className="bg-accent-subtle/40 border border-accent/40 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-accent uppercase flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-accent animate-ping"></span> Level 2 — Campaign Pattern Detection
              </span>
              <Badge variant="success">OUR PROPOSED SOLUTION</Badge>
            </div>
            <p className="text-secondary leading-relaxed">
              Connects multiple victims, shared mule networks, sub-60s downstream hops, timing windows, and generates a reusable Campaign Fingerprint.
            </p>
            <div className="p-3 bg-surface border border-accent/30 rounded-lg space-y-1.5 font-mono text-[11px]">
              <div className="flex justify-between text-muted">
                <span>Correlated Incidents:</span>
                <span className="text-accent font-bold">5 Victims ➔ 2 Mules ➔ 1 Foreign Account</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Campaign Match:</span>
                <span className="text-success font-bold">96% (Coordinated Scam Campaign #024)</span>
              </div>
              <div className="text-[10px] text-success font-semibold">Result: Warns next victim before they transfer money!</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Campaign Fingerprint Profile #024 */}
      <Card className="p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border pb-3 gap-2">
          <div>
            <h3 className="text-base font-bold text-primary font-mono flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-accent" />
              Discovered Campaign Fingerprint #024
            </h3>
            <span className="text-xs text-secondary font-mono">Fake Investment Scam Cluster • Multi-Victim Coordinated Campaign Pattern</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="error" size="md">CRITICAL RISK</Badge>
            <Badge variant="success" size="md">SIMILARITY: 94.8%</Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs font-mono">
          {/* Left: Identified Attack Window & Signatures */}
          <div className="space-y-2.5">
            <span className="text-[11px] font-mono text-muted uppercase font-semibold block">Identified Attack Signatures</span>
            <div className="p-3 bg-elevated/50 rounded-lg border border-border/60 flex justify-between items-center">
              <span className="text-secondary">Amount Window:</span>
              <span className="text-primary font-bold">₹40,000 – ₹60,000 (Avg: ₹47,820)</span>
            </div>
            <div className="p-3 bg-elevated/50 rounded-lg border border-border/60 flex justify-between items-center">
              <span className="text-secondary">Attack Timing Window:</span>
              <span className="text-primary font-bold">10:00 AM – 1:00 PM (IST)</span>
            </div>
            <div className="p-3 bg-elevated/50 rounded-lg border border-border/60 flex justify-between items-center">
              <span className="text-secondary">Mule Beneficiaries:</span>
              <span className="text-accent font-bold">BEN001, BEN002</span>
            </div>
            <div className="p-3 bg-elevated/50 rounded-lg border border-border/60 flex justify-between items-center">
              <span className="text-secondary">Device / IP Cluster:</span>
              <span className="text-primary font-bold">DEV8832 • 182.74.x.x (VPN Provider)</span>
            </div>
          </div>

          {/* Right: Multi-Dimensional Match Radar */}
          <div className="space-y-2.5">
            <span className="text-[11px] font-mono text-muted uppercase font-semibold block">Multi-Dimensional Feature Match Radar</span>
            <div className="p-3 bg-elevated/50 rounded-lg border border-border/60 space-y-2">
              <div>
                <div className="flex justify-between mb-0.5"><span className="text-secondary">Money-Flow Topology Match</span><span className="text-success font-bold">96%</span></div>
                <ProgressBar value={96} />
              </div>
              <div>
                <div className="flex justify-between mb-0.5"><span className="text-secondary">Beneficiary Fan-In Overlap</span><span className="text-success font-bold">98%</span></div>
                <ProgressBar value={98} />
              </div>
              <div>
                <div className="flex justify-between mb-0.5"><span className="text-secondary">Amount Deviation Z-Score</span><span className="text-accent font-bold">91%</span></div>
                <ProgressBar value={91} />
              </div>
              <div>
                <div className="flex justify-between mb-0.5"><span className="text-secondary">Attack Temporal Window</span><span className="text-accent font-bold">84%</span></div>
                <ProgressBar value={84} />
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Live Predictive Early Warning Queue (Full Width) */}
      <Card className="p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border pb-3 gap-3">
          <div className="space-y-0.5">
            <h3 className="text-base font-bold text-primary flex items-center gap-2">
              <BellRing className="w-5 h-5 text-accent animate-bounce" />
              Live Predictive Early Warning & Victim Interception Queue
            </h3>
            <p className="text-xs text-secondary">
              Transactions showing high similarity to Campaign #024 intercepted in real-time <em>before</em> debit clearance
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-mono text-muted">
              {activeVictims.length} Targets Active
            </span>
            <Button
              variant="primary"
              size="sm"
              onClick={runAgentWorkflow}
              isLoading={isAgentRunning}
              icon={<Bot className="w-4 h-4" />}
            >
              {isAgentRunning ? 'Agent Running...' : 'Run Sentinel Agent'}
            </Button>
          </div>
        </div>

        {/* Full-Width Table of Potential Victims */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-elevated font-mono uppercase text-[10px] text-secondary tracking-wider border-b border-border">
              <tr>
                <th className="px-4 py-3">TXN Reference</th>
                <th className="px-4 py-3">Target Customer & City</th>
                <th className="px-4 py-3">Transfer Amount</th>
                <th className="px-4 py-3">Target Beneficiary</th>
                <th className="px-4 py-3">Campaign Similarity</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Early Warning Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50 text-primary">
              {activeVictims.map((victim, vIdx) => (
                <tr
                  key={victim.id}
                  className={`transition-colors ${
                    activeAgentIndex === vIdx
                      ? 'bg-accent-subtle/50 ring-2 ring-accent ring-inset'
                      : 'hover:bg-elevated/40'
                  }`}
                >
                  <td className="px-4 py-3 font-mono text-accent font-semibold whitespace-nowrap">
                    {victim.id}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-primary flex items-center flex-wrap gap-1.5">
                      <span>{victim.name}</span>
                      {activeAgentIndex === vIdx && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-accent/10 text-accent border border-accent/20 animate-pulse">
                          <RefreshCw className="w-2.5 h-2.5 animate-spin text-accent" /> EVALUATING
                        </span>
                      )}
                      {victim.status === 'WARNED' && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-success-bg text-success border border-success-border animate-fade-in">
                          <ShieldCheck className="w-3 h-3 text-success" /> WARNED &amp; PROTECTED
                        </span>
                      )}
                    </p>
                    <p className="text-[11px] text-secondary font-mono">{victim.location} • {victim.time}</p>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="font-bold font-mono text-primary">{victim.amount}</span>
                    <span className="block text-[10px] font-mono text-warning">{victim.deviation}</span>
                  </td>
                  <td className="px-4 py-3 font-mono text-secondary whitespace-nowrap">
                    <span className="text-primary font-medium">{victim.beneficiary}</span>
                    <span className="block text-[10px] text-muted">{victim.muleAccount}</span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="font-bold font-mono text-accent">{victim.matchScore}%</span>
                      <div className="w-16">
                        <ProgressBar value={victim.matchScore} />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <Badge
                      variant={
                        victim.status === 'WARNED'
                          ? 'info'
                          : victim.status === 'INTERCEPTED'
                          ? 'success'
                          : victim.status === 'HELD'
                          ? 'warning'
                          : 'error'
                      }
                    >
                      {victim.status === 'PENDING_WARNING' ? '🚨 TARGET IDENTIFIED' : victim.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleTriggerAction(victim.id, 'warn')}
                        disabled={victim.status === 'WARNED'}
                        icon={<Smartphone className="w-3.5 h-3.5" />}
                      >
                        Warn Victim
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleTriggerAction(victim.id, 'hold')}
                        disabled={victim.status === 'HELD'}
                        icon={<Lock className="w-3.5 h-3.5" />}
                      >
                        Escrow Hold
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleTriggerAction(victim.id, 'freeze')}
                        disabled={victim.status === 'INTERCEPTED'}
                        icon={<Ban className="w-3.5 h-3.5" />}
                      >
                        Intercept
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Six Data Categories Matrix (Section 5 from Proposal) */}
      <Card className="p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border pb-3 gap-2">
          <div>
            <h3 className="text-base font-bold text-primary flex items-center gap-2">
              <Layers className="w-5 h-5 text-accent" />
              Comprehensive 6-Pillar Feature Ingestion Matrix
            </h3>
            <p className="text-xs text-secondary">
              Explore the 6 multi-dimensional feature categories powering the campaign clustering engine
            </p>
          </div>
          <div className="flex flex-wrap gap-1">
            {[
              { id: 'moneyflow', label: '1. Money-Flow (Hops)' },
              { id: 'beneficiary', label: '2. Beneficiary (Many:1)' },
              { id: 'behavior', label: '3. Behavioral Deviation' },
              { id: 'device', label: '4. Device / IP Network' },
              { id: 'customer', label: '5. Customer Baseline' },
              { id: 'txn', label: '6. Transaction Stream' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveDataCategory(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                  activeDataCategory === tab.id
                    ? 'bg-accent text-white font-semibold'
                    : 'bg-elevated text-secondary hover:text-primary hover:bg-elevated/80'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Category Detail View */}
        <div className="bg-elevated/30 border border-border rounded-xl p-4 space-y-3 text-xs font-sans">
          {activeDataCategory === 'moneyflow' && (
            <div className="space-y-2 font-mono">
              <h4 className="font-bold text-accent text-sm">5.6 Money-Flow & Subsequent Hop Tracing Data</h4>
              <p className="text-secondary text-xs">
                Instead of only looking at <code>Victim ➔ Receiver</code>, the graph engine traces subsequent downstream hops:
                <code> Victim ➔ Mule Account ➔ Second Account ➔ Foreign Destination</code>.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-[11px]">
                <div className="p-3 bg-surface border border-border rounded-lg space-y-1">
                  <span className="text-muted block text-[10px]">HOP 1 (VICTIM ➔ MULE)</span>
                  <span className="text-primary font-bold">ACC1023 ➔ MULE001</span>
                  <span className="text-accent block">Amount: ₹50,000</span>
                </div>
                <div className="p-3 bg-surface border border-border rounded-lg space-y-1">
                  <span className="text-muted block text-[10px]">HOP 2 (LAYERING DELAY)</span>
                  <span className="text-primary font-bold">MULE001 ➔ MULE002</span>
                  <span className="text-warning block">Delay: 45 seconds (Rapid)</span>
                </div>
                <div className="p-3 bg-surface border border-border rounded-lg space-y-1">
                  <span className="text-muted block text-[10px]">HOP 3 (FINAL EXFILTRATION)</span>
                  <span className="text-primary font-bold">MULE002 ➔ FOREIGN001</span>
                  <span className="text-error block">SWIFT Foreign Settlement</span>
                </div>
              </div>
            </div>
          )}

          {activeDataCategory === 'beneficiary' && (
            <div className="space-y-2 font-mono">
              <h4 className="font-bold text-accent text-sm">5.3 Beneficiary Velocity & Fan-In Analysis</h4>
              <p className="text-secondary text-xs">
                Detects many-to-one victim funneling into freshly created beneficiary accounts (age &lt; 14 days) receiving spikes in 24h volume.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-[11px]">
                <div className="p-2.5 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">BENEFICIARY ID</span>
                  <span className="text-primary font-bold">BEN7788 (MULE001)</span>
                </div>
                <div className="p-2.5 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">UNIQUE SENDERS (24H)</span>
                  <span className="text-error font-bold">17 Victims</span>
                </div>
                <div className="p-2.5 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">TOTAL RECEIVED (24H)</span>
                  <span className="text-primary font-bold">₹8,40,000</span>
                </div>
                <div className="p-2.5 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">BENEFICIARY AGE</span>
                  <span className="text-warning font-bold">12 Days (High Risk)</span>
                </div>
              </div>
            </div>
          )}

          {activeDataCategory === 'behavior' && (
            <div className="space-y-2 font-mono">
              <h4 className="font-bold text-accent text-sm">5.5 Behavioral Deviation & Derived Signals</h4>
              <p className="text-secondary text-xs">
                Compares the customer's 30-day baseline against current transaction parameters to detect sudden high-value anomalous outbound spikes.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-[11px]">
                <div className="p-3 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">CUSTOMER 30D AVG</span>
                  <span className="text-primary font-bold">₹3,200 (Max: ₹12,000)</span>
                </div>
                <div className="p-3 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">CURRENT OUTBOUND TXN</span>
                  <span className="text-error font-bold">₹50,000 at 02:15 AM</span>
                </div>
                <div className="p-3 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">AMOUNT DEVIATION</span>
                  <span className="text-warning font-bold">+325% Anomalous Spike</span>
                </div>
              </div>
            </div>
          )}

          {activeDataCategory === 'device' && (
            <div className="space-y-2 font-mono">
              <h4 className="font-bold text-accent text-sm">5.4 Device Fingerprints & Network Clusters</h4>
              <p className="text-secondary text-xs">
                Evaluates shared hardware hashes (<code>DEV8832</code>) and IP subnets across multiple unrelated accounts as a supporting signal.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-[11px]">
                <div className="p-2.5 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">DEVICE HASH</span>
                  <span className="text-primary font-bold">DEV8832</span>
                </div>
                <div className="p-2.5 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">ACCOUNTS ON DEVICE</span>
                  <span className="text-warning font-bold">4 Linked Accounts</span>
                </div>
                <div className="p-2.5 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">IP SUBNET HASH</span>
                  <span className="text-primary font-bold">IP82A91 (Bangalore)</span>
                </div>
                <div className="p-2.5 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">SIGNAL WEIGHT</span>
                  <span className="text-accent font-bold">Supporting Context</span>
                </div>
              </div>
            </div>
          )}

          {activeDataCategory === 'customer' && (
            <div className="space-y-2 font-mono">
              <h4 className="font-bold text-accent text-sm">5.1 Customer Baseline & Account Context</h4>
              <p className="text-secondary text-xs">
                Maintains customer historical profile: account age, regional baseline, normal operating hours, and previous fraud count.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-[11px]">
                <div className="p-2.5 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">ACCOUNT AGE</span>
                  <span className="text-primary font-bold">840 Days (Mature)</span>
                </div>
                <div className="p-2.5 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">USUAL HOURS</span>
                  <span className="text-primary font-bold">09:00 – 21:00 IST</span>
                </div>
                <div className="p-2.5 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">DAILY BASELINE</span>
                  <span className="text-primary font-bold">4 Txns / Day</span>
                </div>
                <div className="p-2.5 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">PREVIOUS FRAUD</span>
                  <span className="text-success font-bold">0 Historical Incidents</span>
                </div>
              </div>
            </div>
          )}

          {activeDataCategory === 'txn' && (
            <div className="space-y-2 font-mono">
              <h4 className="font-bold text-accent text-sm">5.2 Core Transaction Telemetry</h4>
              <p className="text-secondary text-xs">
                Real-time ISO 20022 and UPI telemetry stream: timestamp, payment channel, currency, and settlement status.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-[11px]">
                <div className="p-2.5 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">PAYMENT TYPE</span>
                  <span className="text-primary font-bold">UPI_TRANSFER</span>
                </div>
                <div className="p-2.5 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">CHANNEL</span>
                  <span className="text-primary font-bold">MOBILE (iOS App)</span>
                </div>
                <div className="p-2.5 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">CURRENCY</span>
                  <span className="text-primary font-bold">INR (₹)</span>
                </div>
                <div className="p-2.5 bg-surface border border-border rounded-lg">
                  <span className="text-muted block text-[10px]">GATEWAY STATUS</span>
                  <span className="text-accent font-bold">PRE-CLEARANCE ESCROW</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      </div>

      {/* ============================================================ */}
      {/* WHITE THEME AUTONOMOUS SENTINEL AGENT SLIDE-OVER SIDEBAR     */}
      {/* ============================================================ */}


      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-[480px] bg-surface border-l border-border shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col font-sans ${
          isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header (White Theme) */}
        <div className="p-4 border-b border-border flex items-center justify-between bg-elevated/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shadow-xs">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-primary font-mono text-sm flex items-center gap-2">
                Sentinel Agent Workflow
                <span className={`w-2 h-2 rounded-full ${isAgentRunning ? 'bg-success animate-pulse' : 'bg-muted'}`} />
              </h3>
              <p className="text-secondary text-[11px]">Autonomous DAG Perception &amp; Interception</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={isAgentRunning ? 'info' : 'success'} size="sm">
              {isAgentRunning
                ? `TARGET ${(activeAgentIndex ?? 0) + 1} OF ${activeVictims.length}`
                : 'ALL PROTECTED'}
            </Badge>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setIsDrawerOpen(false)}
              icon={<Ban className="w-3.5 h-3.5 rotate-45" />}
            >
              Close
            </Button>
          </div>
        </div>

        {/* Active Ticket Banner */}
        {activeAgentIndex !== null && activeVictims[activeAgentIndex] && (
          <div className="px-4 py-2.5 bg-accent-subtle/40 border-b border-accent/20 flex items-center justify-between font-mono text-xs animate-fade-in">
            <div className="flex items-center gap-1.5 text-accent font-semibold">
              <Terminal className="w-3.5 h-3.5" />
              <span>TICKET_REF: {activeVictims[activeAgentIndex].id} ({activeVictims[activeAgentIndex].name.split(' ')[0]})</span>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-error-bg text-error border border-error-border">
              MATCH: {activeVictims[activeAgentIndex].matchScore}% CRITICAL
            </span>
          </div>
        )}

        {/* Drawer Scrollable Body (White Theme) */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {/* Step Traces */}
          <div className="space-y-3 font-mono">
            {agentSteps.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-56 gap-2 text-center text-muted">
                <GitBranch className="w-8 h-8 text-muted/50" />
                <p className="font-mono text-xs font-bold text-primary">Sentinel DAG Pipeline Ready</p>
                <p className="text-xs text-secondary max-w-xs leading-relaxed">
                  Ingests ISO 20022 real-time payload, walks NetworkX graph hops, scores cosine similarity, and dispatches pre-debit warning.
                </p>
              </div>
            ) : (
              agentSteps.map((step, idx) => (
                <div key={idx} className="relative pl-6 pb-3 border-l-2 border-border last:pb-0 font-mono animate-fade-in">
                  <div className="absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-surface border-2 border-accent flex items-center justify-center shadow-xs">
                    {step.type === 'perception' && <Eye className="w-3 h-3 text-accent" />}
                    {step.type === 'tool_call' && <Wrench className="w-3 h-3 text-warning" />}
                    {step.type === 'reflection' && <ShieldAlert className="w-3 h-3 text-success" />}
                  </div>
                  <div className="bg-elevated/40 hover:bg-surface border border-border rounded-xl p-3 space-y-1 shadow-xs transition-all">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-primary uppercase flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
                        Step {step.step}: {step.name}
                      </span>
                      <span className="text-muted text-[10px] font-mono">{step.duration_ms}ms</span>
                    </div>
                    <p className="text-secondary font-sans text-xs leading-relaxed">{step.details}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* ActionCard Rendering (White Theme) */}
          {activeActionCard && (
            <div className="pt-2 animate-fade-in">
              <ActionCard
                tool={activeActionCard.tool}
                status={activeActionCard.status}
                summary={activeActionCard.summary}
                ticket_code={activeActionCard.ticket_code}
              />
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-3.5 border-t border-border bg-elevated/40 flex items-center justify-between text-xs font-mono text-secondary">
          <span className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-accent" />
            <span>Inference Latency: <strong className="text-success font-bold">&lt;84ms</strong></span>
          </span>
          <button
            onClick={() => setIsDrawerOpen(false)}
            className="px-2.5 py-1 rounded-md bg-surface hover:bg-elevated text-secondary hover:text-primary text-[10px] font-mono font-semibold border border-border transition-colors"
          >
            Close Sidebar ✕
          </button>
        </div>
      </aside>

    </PageContainer>
  );
};
