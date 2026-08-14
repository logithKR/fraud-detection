import React from 'react';
import { LucideIcon } from 'lucide-react';

export type Role = 'admin' | 'user' | 'viewer';

export interface User {
  id: number;
  username: string;
  role: Role;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

export interface TraceStep {
  step: number;
  name: string;
  type: 'perception' | 'plan' | 'tool_call' | 'observation' | 'reflection';
  details: string;
  duration_ms?: number;
}
