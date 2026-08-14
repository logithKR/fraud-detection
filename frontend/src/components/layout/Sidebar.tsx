import React from 'react';
import { LayoutDashboard, Bot, Database, LogOut, Shield, Zap } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export type TabType = 'dashboard' | 'agent' | 'records';

interface SidebarProps {
  currentTab: TabType;
  onNavigate: (tab: TabType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, onNavigate }) => {
  const { user, logout } = useAuthStore();

  const navItems = [
    { id: 'dashboard', label: 'Operations Dashboard', icon: LayoutDashboard },
    { id: 'agent', label: 'AI Agent Studio', icon: Bot },
    { id: 'records', label: 'Incident Records', icon: Database },
  ];

  return (
    <aside className="w-64 bg-sidebar border-r border-border flex flex-col justify-between shrink-0 select-none h-screen transition-colors z-20">
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Brand Header */}
        <div className="h-16 px-5 border-b border-border flex items-center gap-3 bg-surface shrink-0">
          <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center text-accent font-bold">
            <Zap className="w-4 h-4 fill-accent" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-primary flex items-center gap-1.5">
              NEXUS AI
            </h1>
            <span className="text-[10px] font-mono text-muted uppercase tracking-wider block">
              Agent Orchestrator
            </span>
          </div>
        </div>

        {/* Mock Mode Pill */}
        <div className="px-4 pt-4 shrink-0">
          <div className="px-3 py-1.5 rounded bg-warning-bg border border-warning-border text-[11px] text-warning font-mono flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-warning animate-ping" />
              MOCK_MODE
            </span>
            <span className="font-semibold">ACTIVE</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="px-2 py-4 space-y-1 flex-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as TabType)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-r-md text-xs font-medium transition-all ${
                  isActive
                    ? 'border-l-2 border-accent bg-surface text-primary font-semibold'
                    : 'border-l-2 border-transparent text-secondary hover:text-primary hover:bg-surface/50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-accent' : 'text-secondary'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* User Profile & Role Footer */}
      <div className="p-4 border-t border-border bg-surface shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-7 h-7 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center text-xs font-mono font-semibold text-accent">
              {user?.username?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-primary truncate">{user?.username || 'Guest'}</p>
              <span className="inline-flex items-center gap-1 text-[10px] font-mono text-muted">
                <Shield className="w-2.5 h-2.5 text-accent" />
                {user?.role || 'viewer'}
              </span>
            </div>
          </div>
          <button
            onClick={logout}
            title="Log Out"
            className="p-1.5 rounded text-secondary hover:text-error hover:bg-elevated transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
