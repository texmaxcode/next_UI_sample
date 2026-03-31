'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import DashboardHeader from '@/components/DashboardHeader';

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-midnight-950 transition-colors duration-300">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-[600px] h-[600px] bg-ember-500/10 dark:bg-ember-500/5 rounded-full blur-3xl -top-64 -right-64" />
        <div className="absolute w-[400px] h-[400px] bg-midnight-300/20 dark:bg-midnight-600/10 rounded-full blur-3xl bottom-0 left-1/4" />
      </div>

      <div className="relative flex">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main content */}
        <div className="flex-1 min-h-screen lg:pl-0">
          <DashboardHeader onMenuClick={() => setSidebarOpen(true)} />
          <main className="p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

