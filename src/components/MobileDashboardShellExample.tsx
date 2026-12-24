import React, { useState } from 'react';
import { PullToRefresh } from './ui/pull-to-refresh';

export function MobileDashboardShellExample() {
  const [lastSynced, setLastSynced] = useState('Just now');
  const [todayCheckins, setTodayCheckins] = useState(154);

  const handleBranchSync = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1100));
    setTodayCheckins((prev) => prev + 1);
    setLastSynced(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  };

  return (
    <div className="h-screen overflow-hidden bg-[#F8FAFC] text-[#0F141A]">
      <PullToRefresh onRefresh={handleBranchSync} threshold={72} maxPull={110}>
        {/* Top Mobile Header */}
        <header className="sticky top-0 z-10 border-b border-[#E2E8F0] bg-white/95 px-4 py-3 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-base font-extrabold text-[#0F141A]">Indiranagar Flagship</h1>
              <p className="text-[11px] text-[#64748B]">Synced {lastSynced}</p>
            </div>
            <span className="rounded-full bg-[#DC2626]/10 px-2.5 py-1 text-[11px] font-bold text-[#DC2626]">
              Live Branch
            </span>
          </div>
        </header>

        {/* Mobile Dashboard Cards */}
        <main className="space-y-3 p-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
              <span className="text-[11px] font-medium text-[#64748B]">Today’s Check-ins</span>
              <p className="mt-1 text-2xl font-extrabold text-[#0F141A] tabular-nums">
                {todayCheckins}
              </p>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
              <span className="text-[11px] font-medium text-[#64748B]">Pending Dues</span>
              <p className="mt-1 text-2xl font-extrabold text-[#DC2626] tabular-nums">₹24,500</p>
            </div>
          </div>
        </main>
      </PullToRefresh>
    </div>
  );
}
