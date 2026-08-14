import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/common/Button';
import { InlineAlert } from '../components/common/InlineAlert';
import { Shield, ShieldAlert, Lock, User as UserIcon } from 'lucide-react';
import { fetchApi } from '../services/api';
import { User } from '../types';

export const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchApi<{ access_token: string; user: User }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });
      setAuth(data.access_token, data.user);
    } catch (err: any) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-page flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-surface border border-border rounded-2xl p-8 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center text-accent mx-auto">
            <ShieldAlert className="w-6 h-6 text-accent" />
          </div>
          <h1 className="text-xl font-bold text-primary tracking-tight">FraudGuard Sentinel Portal</h1>
          <p className="text-xs text-secondary">
            Enter your credentials to access the Real-Time Payments Fraud Detection Dashboard
          </p>
        </div>

        {error && (
          <InlineAlert type="error" title="Authentication Error">
            {error}
          </InlineAlert>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-mono font-medium text-secondary">OFFICER USERNAME</label>
            <div className="relative">
              <UserIcon className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-elevated border border-border rounded-lg text-sm text-primary placeholder-muted focus:outline-none focus:border-accent font-sans transition-colors"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-mono font-medium text-secondary">SECURITY PASSWORD</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-elevated border border-border rounded-lg text-sm text-primary placeholder-muted focus:outline-none focus:border-accent font-sans transition-colors"
                required
              />
            </div>
          </div>

          <Button type="submit" variant="primary" className="w-full py-2.5" isLoading={isLoading}>
            Sign In to Fraud Sentinel Console
          </Button>
        </form>

        <div className="pt-4 border-t border-border space-y-2">
          <span className="text-[11px] font-mono text-muted uppercase block text-center">DEFAULT RISK ANALYST ROLES:</span>
          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
            <button
              onClick={() => { setUsername('admin'); setPassword('admin123'); }}
              className="p-2 bg-elevated border border-border rounded text-left hover:border-accent transition-colors"
            >
              <span className="font-bold text-accent block">admin / admin123</span>
              <span className="text-muted text-[10px]">Fraud Lead & SecOps</span>
            </button>
            <button
              onClick={() => { setUsername('user'); setPassword('user123'); }}
              className="p-2 bg-elevated border border-border rounded text-left hover:border-accent transition-colors"
            >
              <span className="font-bold text-primary block">user / user123</span>
              <span className="text-muted text-[10px]">Risk & AML Analyst</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

