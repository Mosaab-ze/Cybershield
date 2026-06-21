import { LayoutDashboard, Globe2, BellRing, Bot, Menu } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/cn';

const tabs = [
  { to: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { to: '/url-analyzer', label: 'Analyze', icon: Globe2 },
  { to: '/dashboard', label: 'Alerts', icon: BellRing },
  { to: '/assistant', label: 'AI', icon: Bot },
  { to: '/settings', label: 'More', icon: Menu },
];

export function MobileNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-cyber-950/95 backdrop-blur-xl xl:hidden">
      <div className="flex items-center justify-around px-2 py-2">
        {tabs.map((tab) => (
          <NavLink
            key={tab.label}
            to={tab.to}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-[10px] transition',
                isActive ? 'text-cyber-blue' : 'text-slate-400',
              )
            }
          >
            <tab.icon className="h-5 w-5" />
            {tab.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
