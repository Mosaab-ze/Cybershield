import type { ReactNode } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { RightPanel } from './RightPanel';
import { MobileNav } from './MobileNav';

export function AppShell({ children, rightRail }: { children?: ReactNode; rightRail?: ReactNode }) {
  const { pathname } = useLocation();
  const showRightPanel = pathname === '/' || pathname === '/dashboard';

  return (
    <div className="min-h-screen bg-cyber-grid text-slate-100">
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col pb-16 xl:pb-0">
          <TopBar />
          <main className="flex min-w-0 flex-1 gap-6 p-4 lg:p-6">
            <section className="min-w-0 flex-1">{children ?? <Outlet />}</section>
            {showRightPanel ? (
              <aside className="hidden w-[360px] shrink-0 2xl:block">{rightRail ?? <RightPanel />}</aside>
            ) : rightRail ? (
              <aside className="hidden w-[360px] shrink-0 xl:block">{rightRail}</aside>
            ) : null}
          </main>
        </div>
      </div>
      <MobileNav />
    </div>
  );
}
