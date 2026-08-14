import React from 'react';
import { PageContainer } from '../components/layout/PageContainer';
import { Button } from '../components/common/Button';
import { AlertOctagon, Home } from 'lucide-react';

interface NotFoundPageProps {
  onNavigateHome: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigateHome }) => {
  return (
    <PageContainer>
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="max-w-md text-center space-y-4 bg-surface border border-border p-8 rounded-2xl shadow-lg">
          <div className="w-12 h-12 rounded-2xl bg-error-bg border border-error-border flex items-center justify-center text-error mx-auto">
            <AlertOctagon className="w-6 h-6" />
          </div>
          <h1 className="text-4xl font-bold font-mono text-primary">404</h1>
          <h2 className="text-lg font-semibold text-primary">Page Not Found</h2>
          <p className="text-xs text-secondary leading-relaxed">
            The view route or resource entity you requested does not exist or has been relocated.
          </p>
          <Button variant="primary" icon={<Home className="w-4 h-4" />} onClick={onNavigateHome}>
            Return to Dashboard
          </Button>
        </div>
      </div>
    </PageContainer>
  );
};
