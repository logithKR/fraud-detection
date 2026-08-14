import React from 'react';
import { Button } from '../components/common/Button';
import { AlertCircle, Home } from 'lucide-react';

interface NotFoundPageProps {
  onGoHome: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onGoHome }) => {
  return (
    <div className="min-h-screen bg-page flex flex-col items-center justify-center p-4 text-center space-y-4">
      <div className="p-4 bg-error-bg border border-error-border rounded-2xl text-error">
        <AlertCircle className="w-12 h-12" />
      </div>
      <h1 className="text-4xl font-bold font-mono text-primary">404</h1>
      <h2 className="text-lg font-semibold text-secondary">Page Not Found</h2>
      <p className="text-xs text-muted max-w-sm">
        The route or record state you requested does not exist or has been removed from the agent registry.
      </p>
      <Button variant="primary" onClick={onGoHome} icon={<Home className="w-4 h-4" />}>
        Return to Dashboard
      </Button>
    </div>
  );
};
