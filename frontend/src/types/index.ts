export type Role = 'admin' | 'agent_user' | 'viewer';

export interface User {
  id: number;
  username: string;
  role: Role;
}

export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'TRIAGED' | 'RESOLVED' | 'ESCALATED';
export type Severity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface RecordItem {
  id: number;
  ticket_code: string;
  title: string;
  description: string;
  status: TicketStatus;
  severity: Severity;
  assignee: string;
  ai_summary?: string;
  ai_category?: string;
  created_at: string;
  updated_at: string;
}

export type StepType = 'perception' | 'plan' | 'tool_call' | 'observation' | 'reflection' | 'final';

export interface TraceStep {
  step: number;
  type: StepType;
  name: string;
  description: string;
  status: 'running' | 'success' | 'error';
  timestamp: string;
  data?: any;
}

export interface AgentRun {
  id: number;
  session_id: string;
  input_prompt: string;
  plan_trace: TraceStep[];
  tool_calls: any[];
  final_output: string;
  confidence: 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'COMPLETED' | 'FAILED' | 'ESCALATED';
  step_count: number;
  execution_time_ms: number;
  created_at: string;
}

export interface ChatMessage {
  id: number;
  session_id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  action_data?: {
    tool: string;
    ticket_code?: string;
    status: string;
    summary: string;
  };
  created_at: string;
}

export interface MetricsData {
  total_agent_runs: number;
  success_rate: number;
  avg_time_saved_mins: number;
  escalation_rate: number;
  incidents_by_status: Record<string, number>;
  incidents_by_severity: Record<string, number>;
  daily_runs_chart: {
    day: string;
    runs: number;
    triaged: number;
    escalated: number;
  }[];
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
}
