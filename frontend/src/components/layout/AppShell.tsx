import React, { useState, useEffect } from 'react';

interface AppShellProps {
  sidebar: React.ReactNode;
  header: React.ReactNode;
  children: React.ReactNode;
  drawer?: React.ReactNode;
  isDrawerOpen?: boolean;
}

export const AppShell: React.FC<AppShellProps> = ({
  sidebar,
  header,
  children,
  drawer,
  isDrawerOpen = false,
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) setIsSidebarOpen(false);
      else setIsSidebarOpen(true);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const sidebarWidth = isMobile ? (isSidebarOpen ? '16rem' : '0rem') : '16rem';
  const drawerWidth = isDrawerOpen ? '24rem' : '0rem';

  return (
    <div
      className="grid h-screen w-screen bg-page text-primary font-sans antialiased overflow-hidden transition-[grid-template-columns] duration-300 ease-out"
      style={{
        gridTemplateColumns: `${sidebarWidth} 1fr ${drawerWidth}`,
      }}
    >
      {/* Left Sidebar Track */}
      <aside className="border-r border-border bg-sidebar overflow-hidden h-full z-20">
        {sidebar}
      </aside>

      {/* Center Main Content Track (Header + Page Content) */}
      <div className="flex flex-col h-full min-w-0 overflow-hidden">
        {header}
        <main className="flex-1 overflow-y-auto min-w-0">
          {children}
        </main>
      </div>

      {/* Right Drawer Track (Trace Viewer) */}
      <aside
        className="border-l border-border bg-surface overflow-hidden h-full z-20 transition-opacity duration-300"
        style={{ opacity: isDrawerOpen ? 1 : 0 }}
      >
        {isDrawerOpen && drawer}
      </aside>
    </div>
  );
};
