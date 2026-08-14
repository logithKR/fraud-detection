import React, { useState } from 'react';
import { useAuthStore } from './store/authStore';
import { AppShell } from './components/layout/AppShell';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { ToastContainer } from './components/common/ToastContainer';
import { LoginPage } from './pages/LoginPage';
import { ComponentLibraryPage } from './pages/ComponentLibraryPage';
import { ItemsPage } from './example-crud/ItemsPage';
import { NavItem } from './types';
import { ShieldAlert, Layers } from 'lucide-react';

export const App: React.FC = () => {
  const { token } = useAuthStore();
  const [currentTab, setCurrentTab] = useState('items');

  if (!token) {
    return (
      <>
        <LoginPage />
        <ToastContainer />
      </>
    );
  }

  const navItems: NavItem[] = [
    { id: 'items', label: 'Transactions & AML Triage', icon: ShieldAlert },
    { id: 'library', label: 'Fraud UI Component Catalog', icon: Layers },
  ];

  const titles: Record<string, string> = {
    items: 'Real-Time Payments Fraud Detection Dashboard',
    library: 'Fraud Detection Design System & UI Component Showcase',
  };

  const subtitles: Record<string, string> = {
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
        {currentTab === 'items' && <ItemsPage />}
        {currentTab === 'library' && <ComponentLibraryPage />}
      </AppShell>

      <ToastContainer />
    </>
  );
};

