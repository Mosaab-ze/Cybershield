import { Bell, Search, SunMoon } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { notifications } from '@/data/mockData';
import { Badge } from '@/components/ui/Badge';

export function TopBar() {
  const { user } = useAuth();
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-cyber-950/70 backdrop-blur-xl">
      <div className="flex items-center gap-4 px-4 py-4 lg:px-6">
        <div className="relative hidden flex-1 max-w-xl items-center xl:flex">
          <Search className="pointer-events-none absolute left-4 h-4 w-4 text-slate-500" />
          <input className="cyber-input pl-10" placeholder="Search alerts, reports, IOCs, or analysts..." />
        </div>

        <div className="ml-auto flex items-center gap-3">
          <button className="cyber-button-secondary h-11 w-11 px-0"><SunMoon className="h-4.5 w-4.5" /></button>
          <button className="cyber-button-secondary relative h-11 w-11 px-0">
            <Bell className="h-4.5 w-4.5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-cyber-danger" />
          </button>
          <div className="hidden items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2 sm:flex">
            <div>
              <p className="text-sm font-medium text-white">{user?.name ?? 'Security Analyst'}</p>
              <p className="text-xs text-slate-400">{user?.role ?? 'SOC Operator'}</p>
            </div>
            <Badge className="border-cyber-500/20 bg-cyber-500/10 text-cyber-300">JWT</Badge>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 px-4 py-3 text-xs text-slate-400 lg:px-6">
        <span className="mr-3 text-cyber-300">Live</span> {notifications.filter((n) => n.unread).length} unread alerts • API 99.98% • AI service healthy
      </div>
    </header>
  );
}
