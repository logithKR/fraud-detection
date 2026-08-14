import React, { useState } from 'react';
import { Button } from '../components/common/Button';
import { InlineAlert } from '../components/common/InlineAlert';
import { useAuthStore } from '../store/authStore';
import { fetchApi } from '../services/api';
import { Zap, Lock, User as UserIcon, Sparkles } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { setAuth } = useAuthStore();

  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!username || !password) return;

    try {
      setIsLoading(true);
      setErrorMsg(null);
      const res = await fetchApi<{ access_token: string; username: string; role: any }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });
      setAuth(res.access_token, { id: 1, username: res.username, role: res.role });
    } catch (err: any) {
      setErrorMsg(err.message || 'Invalid username or password');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickFill = (u: string, p: string) => {
    setUsername(u);
    setPassword(p);
  };

  return (
    <div className="min-h-screen bg-page flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute w-96 h-96 bg-accent/10 rounded-full blur-3xl -top-20 -left-20 pointer-events-none" />
      <div className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -bottom-20 -right-20 pointer-events-none" />

      <div className="max-w-md w-full space-y-6 z-10">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mx-auto">
            <Zap className="w-6 h-6 fill-accent" />
          </div>
          <h1 className="text-2xl font-bold text-primary tracking-tight">NEXUS AI PLATFORM</h1>
          <p className="text-xs text-secondary font-mono">Autonomous IT Agent Scaffold & Trace Engine</p>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-6 shadow-2xl space-y-5">
          {errorMsg && (
            <InlineAlert type="error" title="Authentication Failed">
              {errorMsg}
            </InlineAlert>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-secondary mb-1.5">USERNAME</label>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={username}
                  autoComplete="username"
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. admin"
                  className="w-full pl-9 pr-4 py-2.5 bg-elevated border border-border rounded-xl text-xs text-primary placeholder-muted focus:outline-none focus:border-accent font-mono transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-secondary mb-1.5">PASSWORD</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  autoComplete="current-password"
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-4 py-2.5 bg-elevated border border-border rounded-xl text-xs text-primary placeholder-muted focus:outline-none focus:border-accent font-mono transition-colors"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full py-2.5 mt-2"
              isLoading={isLoading}
            >
              Sign In to Platform
            </Button>
          </form>

          <div className="pt-3 border-t border-border space-y-2">
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-secondary">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span>QUICK SEEDED DEMO ACCOUNTS:</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickFill('admin', 'admin123')}
                className="p-2 bg-elevated hover:bg-accent/10 border border-border rounded-lg text-left transition-colors group"
              >
                <div className="text-[11px] font-bold text-primary group-hover:text-accent">Admin</div>
                <div className="text-[9px] font-mono text-muted truncate">admin123</div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickFill('agent_user', 'agent123')}
                className="p-2 bg-elevated hover:bg-accent/10 border border-border rounded-lg text-left transition-colors group"
              >
                <div className="text-[11px] font-bold text-primary group-hover:text-accent">Agent User</div>
                <div className="text-[9px] font-mono text-muted truncate">agent123</div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickFill('viewer', 'viewer123')}
                className="p-2 bg-elevated hover:bg-accent/10 border border-border rounded-lg text-left transition-colors group"
              >
                <div className="text-[11px] font-bold text-primary group-hover:text-accent">Viewer</div>
                <div className="text-[9px] font-mono text-muted truncate">viewer123</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
