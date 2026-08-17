import React, { useState } from 'react';
import { useAuthStore } from './store/authStore';
import { AppShell } from './components/layout/AppShell';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { ToastContainer } from './components/common/ToastContainer';
import { LoginPage } from './pages/LoginPage';
import { CampaignDashboardPage } from './pages/CampaignDashboardPage';
import { ComponentLibraryPage } from './pages/ComponentLibraryPage';
import { ItemsPage } from './example-crud/ItemsPage';
import { NavItem } from './types';
import { ShieldAlert, Layers, Radio, Smartphone } from 'lucide-react';

export const App: React.FC = () => {
  const { token } = useAuthStore();
  const [currentTab, setCurrentTab] = useState('campaigns');

  if (!token) {
    return (
      <>
        <LoginPage />
        <ToastContainer />
      </>
    );
  }

  const navItems: NavItem[] = [
    { id: 'campaigns', label: 'AI Campaign Radar & Warnings', icon: Radio },
    { id: 'simulator', label: '3-Phone Live UPI Simulator', icon: Smartphone },
    { id: 'items', label: 'Transactions & AML Triage', icon: ShieldAlert },
    { id: 'library', label: 'Fraud UI Component Catalog', icon: Layers },
  ];

  const titles: Record<string, string> = {
    campaigns: 'AI-Based Fraud Campaign Pattern Detection & Early Warning System',
    simulator: '3-Phone Live UPI Payment & Security Interstitial Simulator',
    items: 'Real-Time Payment Transactions & Alerts',
    library: 'Fraud Detection Design System & UI Component Showcase',
  };

  const subtitles: Record<string, string> = {
    campaigns: 'Multi-victim campaign fingerprinting, money-flow hop tracing & predictive pre-loss victim alerts',
    simulator: 'Interactive 3-phone side-by-side simulation: Payee Entry -> Amount Input -> Live Pre-Debit Security Interstitial',

    items: 'Live transaction monitoring, ML anomaly scoring, automated rule triage, and compliance audit trail',
    library: 'Comprehensive enterprise UI component kit tailored for fintech payment gateways, AML screening, and risk operations',
  };

  return (
    <>
      <AppShell
        sidebar={
          <Sidebar
            navItems={navItems}
            currentTab={currentTab}
            onNavigate={setCurrentTab}
            brandName="FRAUDGUARD AI"
            brandSub="Payments Sentinel"
          />
        }
        header={<Header title={titles[currentTab]} subtitle={subtitles[currentTab]} />}
      >
        {currentTab === 'campaigns' && <CampaignDashboardPage />}
        {currentTab === 'simulator' && (
          <div className="w-full h-[calc(100vh-80px)] rounded-2xl overflow-hidden border border-border shadow-sm bg-surface">
            <iframe
              src="/mobile_simulator.html"
              title="3-Phone Live UPI Simulator"
              className="w-full h-full border-0"
            />
          </div>
        )}
        {currentTab === 'items' && <ItemsPage />}
        {currentTab === 'library' && <ComponentLibraryPage />}
      </AppShell>

      <ToastContainer />
    </>
  );
};


