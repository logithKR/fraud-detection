import React from 'react';
import { PageContainer } from './components/layout/PageContainer';
import { Card } from './components/common/Card';
import { Button } from './components/common/Button';
import { Badge } from './components/common/Badge';
import { InlineAlert } from './components/common/InlineAlert';
import { ShieldAlert, Layers, ArrowRight, Code } from 'lucide-react';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-page text-primary font-sans antialiased p-8 flex items-center justify-center">
      <PageContainer className="max-w-3xl w-full">
        <Card className="p-8 space-y-6 shadow-xl border border-border">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center text-accent">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-primary">
                  Real-Time Payments Fraud Detection
                </h1>
                <p className="text-xs text-secondary">
                  FraudGuard Sentinel & Live Payment Risk Scoring Engine
                </p>
              </div>
            </div>
            <Badge variant="success" size="md">PAYMENTS FRAUD ACTIVE</Badge>
          </div>

          <InlineAlert type="info" title="FRAUD DETECTION UI KIT PRIMED">
            All 15 component classifications and transaction CRUD modules are live in <code className="font-mono text-accent">/ui-kit</code> (Port 5174). Live ISO 20022/card payment monitoring, risk gauges, and AML triage ready.
          </InlineAlert>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-elevated/50 border border-border rounded-xl space-y-2">
              <span className="text-xs font-mono text-accent font-semibold flex items-center gap-1.5">
                <Code className="w-4 h-4" /> 1. RISK ENGINE BACKEND
              </span>
              <p className="text-xs text-secondary leading-relaxed">
                FastAPI transaction scoring server on port 8001 / 8000. Seeded with velocity flags and OFAC checks from <code className="font-mono text-primary">ui-kit/backend-example</code>.
              </p>
            </div>

            <div className="p-4 bg-elevated/50 border border-border rounded-xl space-y-2">
              <span className="text-xs font-mono text-accent font-semibold flex items-center gap-1.5">
                <Layers className="w-4 h-4" /> 2. FRAUD SENTINEL UI KIT
              </span>
              <p className="text-xs text-secondary leading-relaxed">
                Import risk badges, anomaly tables, MFA dialogs, and trace drawers from <code className="font-mono text-primary">ui-kit/frontend/src</code>.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-border flex items-center justify-between">
            <span className="text-xs font-mono text-muted">PORT 5173 — HACKATHON WORKSPACE</span>
            <Button
              variant="primary"
              onClick={() => window.open('http://localhost:5174', '_blank')}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Launch Fraud UI Kit (5174)
            </Button>
          </div>
        </Card>
      </PageContainer>
    </div>
  );
};

