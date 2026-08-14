# Main Production Application — Hackathon Workspace Placeholder (`frontend/src/App.tsx`)

```tsx
import React from 'react';
import { PageContainer } from './components/layout/PageContainer';
import { Card } from './components/common/Card';
import { Button } from './components/common/Button';
import { Badge } from './components/common/Badge';
import { InlineAlert } from './components/common/InlineAlert';
import { Zap, Layers, ArrowRight, Code } from 'lucide-react';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-page text-primary font-sans antialiased p-8 flex items-center justify-center">
      <PageContainer className="max-w-3xl w-full">
        <Card className="p-8 space-y-6 shadow-xl border border-border">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center text-accent">
                <Zap className="w-5 h-5 fill-accent" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-primary">
                  Hackathon Ready Workspace
                </h1>
                <p className="text-xs text-secondary">
                  Clean canvas initialized for tomorrow's problem statement
                </p>
              </div>
            </div>
            <Badge variant="success" size="md">READY FOR HACKATHON</Badge>
          </div>

          <InlineAlert type="info" title="UI KIT INTEGRATION ACTIVE">
            All 15 component classifications and starter modules are live in <code className="font-mono text-accent">/ui-kit</code> (Port 5174). Import any UI control directly when the theme is announced.
          </InlineAlert>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-elevated/50 border border-border rounded-xl space-y-2">
              <span className="text-xs font-mono text-accent font-semibold flex items-center gap-1.5">
                <Code className="w-4 h-4" /> 1. BACKEND STARTER
              </span>
              <p className="text-xs text-secondary leading-relaxed">
                FastAPI server running on port 8000. Copy routes from <code className="font-mono text-primary">ui-kit/backend-example</code>.
              </p>
            </div>

            <div className="p-4 bg-elevated/50 border border-border rounded-xl space-y-2">
              <span className="text-xs font-mono text-accent font-semibold flex items-center gap-1.5">
                <Layers className="w-4 h-4" /> 2. FRONTEND UI KIT
              </span>
              <p className="text-xs text-secondary leading-relaxed">
                Import buttons, forms, tables, badges, modals & tabs from <code className="font-mono text-primary">ui-kit/frontend/src</code>.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-border flex items-center justify-between">
            <span className="text-xs font-mono text-muted">PORT 5173 — HACKATHON APP CANVAS</span>
            <Button
              variant="primary"
              onClick={() => window.open('http://localhost:5174', '_blank')}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Open UI Kit Catalog (5174)
            </Button>
          </div>
        </Card>
      </PageContainer>
    </div>
  );
};
```
