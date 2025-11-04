import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';

interface LayoutNavItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

interface LayoutProps {
  children: React.ReactNode;
  sidebarItems?: LayoutNavItem[];
  bottomNavItems?: { label: string; href: string; icon: React.ReactNode }[];
  headerTitle?: string;
  onLogout?: () => void;
  userName?: string;
  showSidebar?: boolean;
  showBottomNav?: boolean;
}

const Layout: React.FC<LayoutProps> = ({
  children,
  sidebarItems = [],
  bottomNavItems = [],
  headerTitle,
  onLogout,
  userName,
  showSidebar = true,
  showBottomNav = true,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-neutral-50">
      {/* Sidebar */}
      {showSidebar && (
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          items={sidebarItems}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header
          title={headerTitle}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          onLogout={onLogout}
          userName={userName}
        />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto pb-20 md:pb-6">
          {children}
        </main>

        {/* Bottom navigation (mobile only) */}
        {showBottomNav && bottomNavItems.length > 0 && (
          <BottomNav items={bottomNavItems} />
        )}
      </div>
    </div>
  );
};

export default Layout;
